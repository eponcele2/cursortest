import mongoose, { Document, Schema } from 'mongoose';

export type PlanStatus = 'draft' | 'in_review' | 'approved' | 'active' | 'completed' | 'archived';
export type MilestoneStatus = 'pending' | 'in_progress' | 'completed' | 'delayed' | 'cancelled';

export interface IMilestone {
  title: string;
  description: string;
  targetDate: Date;
  completedDate?: Date;
  status: MilestoneStatus;
  assignedTo: mongoose.Types.ObjectId[];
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

export interface IStrategicPlan extends Document {
  community: mongoose.Types.ObjectId;
  title: string;
  description: string;
  vision: string;
  timeframe: {
    startDate: Date;
    endDate: Date;
  };
  status: PlanStatus;
  objectives: {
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
  }[];
  milestones: IMilestone[];
  stakeholders: {
    stakeholder: mongoose.Types.ObjectId;
    role: string;
    responsibilities: string[];
    commitment: 'lead' | 'support' | 'consult' | 'inform';
  }[];
  resources: {
    budget: {
      total: number;
      allocated: number;
      currency: string;
    };
    funding: {
      source: string;
      amount: number;
      status: 'secured' | 'pending' | 'potential';
    }[];
    requirements: string[];
  };
  risks: {
    description: string;
    probability: 'low' | 'medium' | 'high';
    impact: 'low' | 'medium' | 'high';
    mitigation: string;
  }[];
  kpis: {
    name: string;
    description: string;
    formula?: string;
    frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly';
    target: number;
    unit: string;
  }[];
  collaborators: {
    user: mongoose.Types.ObjectId;
    role: 'owner' | 'editor' | 'viewer';
    addedDate: Date;
  }[];
  comments: {
    user: mongoose.Types.ObjectId;
    text: string;
    date: Date;
  }[];
  attachments: {
    name: string;
    url: string;
    type: string;
    size: number;
    uploadedBy: mongoose.Types.ObjectId;
    uploadedDate: Date;
  }[];
  approvals: {
    user: mongoose.Types.ObjectId;
    status: 'approved' | 'rejected' | 'pending';
    comments?: string;
    date: Date;
  }[];
  version: number;
  previousVersions: mongoose.Types.ObjectId[];
  createdBy: mongoose.Types.ObjectId;
  lastModifiedBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const strategicPlanSchema = new Schema<IStrategicPlan>({
  community: {
    type: Schema.Types.ObjectId,
    ref: 'Community',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  vision: {
    type: String,
    required: [true, 'Vision is required'],
    maxlength: [1000, 'Vision cannot exceed 1000 characters']
  },
  timeframe: {
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    }
  },
  status: {
    type: String,
    enum: ['draft', 'in_review', 'approved', 'active', 'completed', 'archived'],
    default: 'draft'
  },
  objectives: [{
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      required: true
    },
    category: {
      type: String,
      required: true
    },
    targetMetrics: [{
      name: String,
      baseline: Number,
      target: Number,
      unit: String
    }]
  }],
  milestones: [{
    title: {
      type: String,
      required: true
    },
    description: String,
    targetDate: {
      type: Date,
      required: true
    },
    completedDate: Date,
    status: {
      type: String,
      enum: ['pending', 'in_progress', 'completed', 'delayed', 'cancelled'],
      default: 'pending'
    },
    assignedTo: [{
      type: Schema.Types.ObjectId,
      ref: 'Stakeholder'
    }],
    deliverables: [String],
    metrics: [{
      name: String,
      target: Number,
      current: Number,
      unit: String
    }],
    dependencies: [String],
    progress: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    }
  }],
  stakeholders: [{
    stakeholder: {
      type: Schema.Types.ObjectId,
      ref: 'Stakeholder',
      required: true
    },
    role: {
      type: String,
      required: true
    },
    responsibilities: [String],
    commitment: {
      type: String,
      enum: ['lead', 'support', 'consult', 'inform'],
      required: true
    }
  }],
  resources: {
    budget: {
      total: Number,
      allocated: Number,
      currency: {
        type: String,
        default: 'USD'
      }
    },
    funding: [{
      source: String,
      amount: Number,
      status: {
        type: String,
        enum: ['secured', 'pending', 'potential']
      }
    }],
    requirements: [String]
  },
  risks: [{
    description: String,
    probability: {
      type: String,
      enum: ['low', 'medium', 'high']
    },
    impact: {
      type: String,
      enum: ['low', 'medium', 'high']
    },
    mitigation: String
  }],
  kpis: [{
    name: {
      type: String,
      required: true
    },
    description: String,
    formula: String,
    frequency: {
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'quarterly', 'yearly'],
      required: true
    },
    target: Number,
    unit: String
  }],
  collaborators: [{
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    role: {
      type: String,
      enum: ['owner', 'editor', 'viewer'],
      required: true
    },
    addedDate: {
      type: Date,
      default: Date.now
    }
  }],
  comments: [{
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    text: {
      type: String,
      required: true
    },
    date: {
      type: Date,
      default: Date.now
    }
  }],
  attachments: [{
    name: String,
    url: String,
    type: String,
    size: Number,
    uploadedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User'
    },
    uploadedDate: {
      type: Date,
      default: Date.now
    }
  }],
  approvals: [{
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    status: {
      type: String,
      enum: ['approved', 'rejected', 'pending'],
      required: true
    },
    comments: String,
    date: {
      type: Date,
      default: Date.now
    }
  }],
  version: {
    type: Number,
    default: 1
  },
  previousVersions: [{
    type: Schema.Types.ObjectId,
    ref: 'StrategicPlan'
  }],
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  lastModifiedBy: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Indexes
strategicPlanSchema.index({ community: 1, status: 1 });
strategicPlanSchema.index({ 'timeframe.endDate': 1 });
strategicPlanSchema.index({ title: 'text', description: 'text' });

export default mongoose.model<IStrategicPlan>('StrategicPlan', strategicPlanSchema);