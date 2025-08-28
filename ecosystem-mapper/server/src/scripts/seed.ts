import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Community from '../models/Community';
import User from '../models/User';
import Stakeholder from '../models/Stakeholder';
import StrategicPlan from '../models/StrategicPlan';

dotenv.config();

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI!);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Community.deleteMany({});
    await User.deleteMany({});
    await Stakeholder.deleteMany({});
    await StrategicPlan.deleteMany({});
    console.log('Cleared existing data');

    // Create sample community
    const community = await Community.create({
      name: 'Silicon Valley Economic Alliance',
      description: 'A collaborative initiative to build a sustainable and inclusive economic ecosystem in Silicon Valley by 2050.',
      location: {
        city: 'San Jose',
        state: 'California',
        country: 'USA',
        coordinates: {
          latitude: 37.3382,
          longitude: -121.8863
        }
      },
      population: 1000000,
      visionStatement: 'To create the most innovative and inclusive economic ecosystem that serves as a model for sustainable development worldwide.',
      economicGoals: [
        'Achieve carbon neutrality by 2040',
        'Create 100,000 green jobs by 2035',
        'Ensure 90% of residents have access to quality education and training',
        'Build 50,000 affordable housing units by 2030'
      ],
      focusAreas: ['Technology', 'Renewable Energy', 'Education', 'Healthcare'],
      settings: {
        isPublic: true,
        requireApproval: false,
        allowGuestView: true
      }
    });

    // Create sample users
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin',
      community: community._id
    });

    const memberUser = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'member',
      community: community._id
    });

    // Update community with admin and members
    community.admins = [adminUser._id];
    community.members = [adminUser._id, memberUser._id];
    await community.save();

    // Create sample stakeholders
    const stakeholders = await Stakeholder.create([
      {
        community: community._id,
        type: 'institution',
        name: 'Stanford University',
        description: 'Leading research university driving innovation and entrepreneurship in Silicon Valley.',
        category: 'Education',
        impact: {
          level: 'transformative',
          description: 'Produces thousands of skilled graduates annually and conducts groundbreaking research that spawns new industries.',
          metrics: [
            { name: 'Annual Graduates', value: 17000, unit: 'students' },
            { name: 'Research Funding', value: 1800000000, unit: 'USD' },
            { name: 'Startups Founded by Alumni', value: 40000, unit: 'companies' }
          ],
          areas: ['Education', 'Research', 'Innovation', 'Entrepreneurship']
        },
        resources: {
          financial: 30000000000,
          human: 16000,
          physical: ['Campus facilities', 'Research labs', 'Libraries'],
          intellectual: ['Patents', 'Research papers', 'Educational programs']
        },
        achievements: [
          {
            title: 'Nobel Prize Winners',
            description: '84 Nobel laureates affiliated with Stanford',
            date: new Date('2023-01-01'),
            impactScore: 10
          }
        ],
        challenges: ['Rising costs of education', 'Housing affordability for students and staff'],
        opportunities: ['Expand online education', 'Increase industry partnerships'],
        tags: ['university', 'research', 'innovation'],
        addedBy: adminUser._id,
        isVerified: true,
        verifiedBy: adminUser._id
      },
      {
        community: community._id,
        type: 'initiative',
        name: 'Clean Tech Innovation Hub',
        description: 'Accelerator program supporting clean technology startups in the region.',
        category: 'Environment',
        impact: {
          level: 'high',
          description: 'Accelerated 50+ clean tech startups, creating over 1000 green jobs and reducing regional carbon emissions.',
          metrics: [
            { name: 'Startups Accelerated', value: 52, unit: 'companies' },
            { name: 'Jobs Created', value: 1200, unit: 'positions' },
            { name: 'CO2 Reduction', value: 50000, unit: 'tons/year' }
          ],
          areas: ['Environment', 'Technology', 'Employment']
        },
        resources: {
          financial: 10000000,
          human: 25,
          physical: ['Incubator space', 'Lab facilities'],
          intellectual: ['Mentorship network', 'Industry connections']
        },
        achievements: [
          {
            title: 'Green Innovation Award',
            description: 'Recognized as top clean tech accelerator in California',
            date: new Date('2023-06-15'),
            impactScore: 8
          }
        ],
        challenges: ['Securing ongoing funding', 'Scaling successful startups'],
        opportunities: ['Partner with major corporations', 'Expand to new clean tech sectors'],
        tags: ['cleantech', 'accelerator', 'sustainability'],
        addedBy: adminUser._id,
        isVerified: true,
        verifiedBy: adminUser._id
      },
      {
        community: community._id,
        type: 'individual',
        name: 'Dr. Sarah Chen',
        description: 'Renowned AI researcher and entrepreneur, founder of multiple successful tech companies.',
        category: 'Technology',
        impact: {
          level: 'high',
          description: 'Founded 3 AI companies that collectively employ over 500 people and pioneer ethical AI development.',
          metrics: [
            { name: 'Companies Founded', value: 3, unit: 'organizations' },
            { name: 'Employment Created', value: 500, unit: 'jobs' },
            { name: 'Patents Filed', value: 45, unit: 'patents' }
          ],
          areas: ['Technology', 'Innovation', 'Employment']
        },
        contact: {
          email: 'sarah.chen@example.com',
          website: 'www.drsarahchen.com',
          socialMedia: {
            linkedin: 'linkedin.com/in/drsarahchen',
            twitter: '@drsarahchen'
          }
        },
        achievements: [
          {
            title: 'Tech Innovator of the Year',
            description: 'Recognized for contributions to ethical AI development',
            date: new Date('2023-03-20'),
            impactScore: 9
          }
        ],
        tags: ['ai', 'entrepreneur', 'innovator'],
        addedBy: memberUser._id,
        isVerified: false
      }
    ]);

    // Create sample strategic plan
    const strategicPlan = await StrategicPlan.create({
      community: community._id,
      title: '2050 Sustainable Economic Development Plan',
      description: 'Comprehensive roadmap for building a sustainable, inclusive, and innovative economic ecosystem in Silicon Valley by 2050.',
      vision: 'Silicon Valley as a global model for sustainable economic development, where innovation thrives alongside environmental stewardship and social equity.',
      timeframe: {
        startDate: new Date('2024-01-01'),
        endDate: new Date('2050-12-31')
      },
      status: 'active',
      objectives: [
        {
          title: 'Achieve Carbon Neutrality',
          description: 'Transition to 100% renewable energy and implement comprehensive carbon reduction strategies.',
          priority: 'critical',
          category: 'Environment',
          targetMetrics: [
            { name: 'Carbon Emissions', baseline: 10000000, target: 0, unit: 'tons CO2/year' },
            { name: 'Renewable Energy Usage', baseline: 30, target: 100, unit: 'percent' }
          ]
        },
        {
          title: 'Create Inclusive Economic Opportunities',
          description: 'Ensure all residents have access to quality jobs and economic advancement.',
          priority: 'high',
          category: 'Social Equity',
          targetMetrics: [
            { name: 'Unemployment Rate', baseline: 5, target: 2, unit: 'percent' },
            { name: 'Income Inequality Index', baseline: 0.45, target: 0.35, unit: 'gini coefficient' }
          ]
        }
      ],
      milestones: [
        {
          title: 'Launch Green Jobs Training Program',
          description: 'Establish comprehensive training programs for renewable energy and sustainability careers.',
          targetDate: new Date('2025-06-01'),
          status: 'pending',
          assignedTo: [stakeholders[1]._id],
          deliverables: ['Training curriculum', 'Partnership agreements', 'Funding secured'],
          progress: 25
        },
        {
          title: 'Complete Solar Infrastructure Phase 1',
          description: 'Install solar panels on 50% of public buildings.',
          targetDate: new Date('2027-12-31'),
          status: 'pending',
          assignedTo: [stakeholders[0]._id],
          deliverables: ['Solar installations', 'Energy storage systems', 'Grid integration'],
          progress: 10
        }
      ],
      stakeholders: [
        {
          stakeholder: stakeholders[0]._id,
          role: 'Education and Research Lead',
          responsibilities: ['Develop educational programs', 'Conduct research on sustainable technologies'],
          commitment: 'lead'
        },
        {
          stakeholder: stakeholders[1]._id,
          role: 'Clean Tech Implementation Partner',
          responsibilities: ['Accelerate clean tech startups', 'Facilitate technology adoption'],
          commitment: 'support'
        }
      ],
      resources: {
        budget: {
          total: 5000000000,
          allocated: 500000000,
          currency: 'USD'
        },
        funding: [
          { source: 'Federal Grants', amount: 1000000000, status: 'secured' },
          { source: 'State Budget', amount: 2000000000, status: 'pending' },
          { source: 'Private Investment', amount: 2000000000, status: 'potential' }
        ],
        requirements: ['Technical expertise', 'Community engagement', 'Political support']
      },
      kpis: [
        {
          name: 'Green Job Creation',
          description: 'Number of new jobs created in renewable energy and sustainability sectors',
          frequency: 'quarterly',
          target: 100000,
          unit: 'jobs'
        },
        {
          name: 'Carbon Emission Reduction',
          description: 'Annual reduction in carbon emissions',
          formula: '(Baseline Emissions - Current Emissions) / Baseline Emissions * 100',
          frequency: 'yearly',
          target: 100,
          unit: 'percent'
        }
      ],
      collaborators: [
        { user: adminUser._id, role: 'owner', addedDate: new Date() }
      ],
      createdBy: adminUser._id,
      version: 1
    });

    console.log('Seed data created successfully!');
    console.log('\nTest credentials:');
    console.log('Admin: admin@example.com / password123');
    console.log('Member: john@example.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();