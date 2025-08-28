// User types
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'moderator' | 'member';
  community: string;
  avatar?: string;
  isActive: boolean;
}

// Community types
export interface Community {
  _id: string;
  name: string;
  description: string;
  location: {
    city: string;
    state: string;
    country: string;
    coordinates?: {
      latitude: number;
      longitude: number;
    };
  };
  population: number;
  establishedDate: Date;
  visionStatement: string;
  economicGoals: string[];
  focusAreas: string[];
  logo?: string;
  banner?: string;
  settings: {
    isPublic: boolean;
    requireApproval: boolean;
    allowGuestView: boolean;
  };
  memberCount?: number;
}

// Stakeholder types
export type StakeholderType = 'individual' | 'initiative' | 'institution';
export type ImpactLevel = 'low' | 'medium' | 'high' | 'transformative';

export interface Stakeholder {
  _id: string;
  community: string;
  type: StakeholderType;
  name: string;
  description: string;
  category: string;
  contact: {
    email?: string;
    phone?: string;
    website?: string;
    address?: string;
    socialMedia?: {
      linkedin?: string;
      twitter?: string;
      facebook?: string;
    };
  };
  impact: {
    level: ImpactLevel;
    description: string;
    metrics: {
      name: string;
      value: string | number;
      unit?: string;
    }[];
    areas: string[];
  };
  resources: {
    financial?: number;
    human?: number;
    physical?: string[];
    intellectual?: string[];
  };
  partnerships: string[];
  achievements: Achievement[];
  challenges: string[];
  opportunities: string[];
  tags: string[];
  logo?: string;
  images?: string[];
  isVerified: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Achievement {
  title: string;
  description: string;
  date: Date;
  impactScore: number;
}

// Strategic Plan types
export type PlanStatus = 'draft' | 'in_review' | 'approved' | 'active' | 'completed' | 'archived';
export type MilestoneStatus = 'pending' | 'in_progress' | 'completed' | 'delayed' | 'cancelled';

export interface StrategicPlan {
  _id: string;
  community: Community;
  title: string;
  description: string;
  vision: string;
  timeframe: {
    startDate: Date;
    endDate: Date;
  };
  status: PlanStatus;
  objectives: Objective[];
  milestones: Milestone[];
  stakeholders: PlanStakeholder[];
  resources: {
    budget: {
      total: number;
      allocated: number;
      currency: string;
    };
    funding: Funding[];
    requirements: string[];
  };
  risks: Risk[];
  kpis: KPI[];
  collaborators: Collaborator[];
  comments: Comment[];
  version: number;
  createdBy: User;
  lastModifiedBy?: User;
  createdAt: Date;
  updatedAt: Date;
}

export interface Objective {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  category: string;
  targetMetrics: {
    name: string;
    baseline: number;
    target: number;
    unit: string;
  }[];
}

export interface Milestone {
  _id?: string;
  title: string;
  description: string;
  targetDate: Date;
  completedDate?: Date;
  status: MilestoneStatus;
  assignedTo: string[];
  deliverables: string[];
  metrics: {
    name: string;
    target: number;
    current: number;
    unit: string;
  }[];
  dependencies: string[];
  progress: number;
}

export interface PlanStakeholder {
  stakeholder: Stakeholder;
  role: string;
  responsibilities: string[];
  commitment: 'lead' | 'support' | 'consult' | 'inform';
}

export interface Funding {
  source: string;
  amount: number;
  status: 'secured' | 'pending' | 'potential';
}

export interface Risk {
  description: string;
  probability: 'low' | 'medium' | 'high';
  impact: 'low' | 'medium' | 'high';
  mitigation: string;
}

export interface KPI {
  name: string;
  description: string;
  formula?: string;
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  target: number;
  unit: string;
}

export interface Collaborator {
  user: User;
  role: 'owner' | 'editor' | 'viewer';
  addedDate: Date;
}

export interface Comment {
  user: User;
  text: string;
  date: Date;
}

// Auth types
export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  communityId: string;
}