import mongoose, { Schema, Document } from 'mongoose';

export interface IUserReport extends Document {
  locationId: mongoose.Types.ObjectId;
  reportType: 'incident' | 'tip' | 'general';
  severity: 'low' | 'medium' | 'high';
  description: string;
  time: Date;
  incidentType?: string;
  verified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserReportSchema: Schema = new Schema({
  locationId: { 
    type: Schema.Types.ObjectId, 
    ref: 'Location', 
    required: true 
  },
  reportType: { 
    type: String, 
    enum: ['incident', 'tip', 'general'], 
    default: 'general' 
  },
  severity: { 
    type: String, 
    enum: ['low', 'medium', 'high'], 
    default: 'medium' 
  },
  description: { 
    type: String, 
    required: true 
  },
  time: { 
    type: Date, 
    default: Date.now 
  },
  incidentType: { 
    type: String,
    required: function(this: any) { return this.reportType === 'incident'; }
  },
  verified: { 
    type: Boolean, 
    default: false 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: { 
    type: Date, 
    default: Date.now 
  }
}, {
  timestamps: true
});

export default mongoose.model<IUserReport>('UserReport', UserReportSchema);
