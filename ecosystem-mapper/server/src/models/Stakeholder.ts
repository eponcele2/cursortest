import mongoose, { Document, Schema } from 'mongoose';

export type StakeholderType = 'individual' | 'initiative' | 'institution';
export type ImpactLevel = 'low' | 'medium' | 'high' | 'transformative';

export interface IStakeholder extends Document {
  community: mongoose.Types.ObjectId;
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
  partnerships: mongoose.Types.ObjectId[];
  achievements: {
    title: string;
    description: string;
    date: Date;
    impactScore: number;
  }[];
  challenges: string[];
  opportunities: string[];
  tags: string[];
  logo?: string;
  images?: string[];
  addedBy: mongoose.Types.ObjectId;
  verifiedBy?: mongoose.Types.ObjectId;
  isVerified: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const stakeholderSchema = new Schema<IStakeholder>({
  community: {
    type: Schema.Types.ObjectId,
    ref: 'Community',
    required: true
  },
  type: {
    type: String,
    enum: ['individual', 'initiative', 'institution'],
    required: true
  },
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [200, 'Name cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  category: {
    type: String,
    required: true
  },
  contact: {
    email: {
      type: String,
      lowercase: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Invalid email']
    },
    phone: String,
    website: String,
    address: String,
    socialMedia: {
      linkedin: String,
      twitter: String,
      facebook: String
    }
  },
  impact: {
    level: {
      type: String,
      enum: ['low', 'medium', 'high', 'transformative'],
      required: true
    },
    description: {
      type: String,
      required: true,
      maxlength: [1000, 'Impact description cannot exceed 1000 characters']
    },
    metrics: [{
      name: {
        type: String,
        required: true
      },
      value: {
        type: Schema.Types.Mixed,
        required: true
      },
      unit: String
    }],
    areas: [{
      type: String,
      required: true
    }]
  },
  resources: {
    financial: Number,
    human: Number,
    physical: [String],
    intellectual: [String]
  },
  partnerships: [{
    type: Schema.Types.ObjectId,
    ref: 'Stakeholder'
  }],
  achievements: [{
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    date: {
      type: Date,
      required: true
    },
    impactScore: {
      type: Number,
      min: 1,
      max: 10,
      required: true
    }
  }],
  challenges: [String],
  opportunities: [String],
  tags: [{
    type: String,
    lowercase: true,
    trim: true
  }],
  logo: String,
  images: [String],
  addedBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  verifiedBy: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Indexes
stakeholderSchema.index({ community: 1, type: 1 });
stakeholderSchema.index({ name: 'text', description: 'text' });
stakeholderSchema.index({ 'impact.level': 1 });
stakeholderSchema.index({ tags: 1 });

export default mongoose.model<IStakeholder>('Stakeholder', stakeholderSchema);