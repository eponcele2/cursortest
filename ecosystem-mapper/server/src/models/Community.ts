import mongoose, { Document, Schema } from 'mongoose';

export interface ICommunity extends Document {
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
  admins: mongoose.Types.ObjectId[];
  members: mongoose.Types.ObjectId[];
  logo?: string;
  banner?: string;
  settings: {
    isPublic: boolean;
    requireApproval: boolean;
    allowGuestView: boolean;
  };
  createdAt: Date;
  updatedAt: Date;
}

const communitySchema = new Schema<ICommunity>({
  name: {
    type: String,
    required: [true, 'Community name is required'],
    unique: true,
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  location: {
    city: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    country: {
      type: String,
      required: true
    },
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  population: {
    type: Number,
    required: true,
    min: 0
  },
  establishedDate: {
    type: Date,
    default: Date.now
  },
  visionStatement: {
    type: String,
    required: [true, 'Vision statement is required'],
    maxlength: [500, 'Vision statement cannot exceed 500 characters']
  },
  economicGoals: [{
    type: String,
    trim: true
  }],
  focusAreas: [{
    type: String,
    enum: [
      'Technology',
      'Agriculture',
      'Manufacturing',
      'Tourism',
      'Education',
      'Healthcare',
      'Renewable Energy',
      'Finance',
      'Retail',
      'Arts & Culture',
      'Transportation',
      'Real Estate',
      'Other'
    ]
  }],
  admins: [{
    type: Schema.Types.ObjectId,
    ref: 'User'
  }],
  members: [{
    type: Schema.Types.ObjectId,
    ref: 'User'
  }],
  logo: String,
  banner: String,
  settings: {
    isPublic: {
      type: Boolean,
      default: true
    },
    requireApproval: {
      type: Boolean,
      default: false
    },
    allowGuestView: {
      type: Boolean,
      default: true
    }
  }
}, {
  timestamps: true
});

// Indexes for better query performance
communitySchema.index({ 'location.city': 1, 'location.state': 1 });
communitySchema.index({ name: 'text', description: 'text' });

export default mongoose.model<ICommunity>('Community', communitySchema);