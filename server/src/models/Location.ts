import mongoose, { Schema, Document } from 'mongoose';

export interface ILocation extends Document {
  name: string;
  country: string;
  region: string;
  latitude: number;
  longitude: number;
  assault: number;
  rape: number;
  harassment: number;
  populationDensity: number;
  literacyRate: number;
  genderRatio: number;
  policeDensity: number;
  cctvCoverage: number;
  lighting: 'good' | 'avg' | 'poor';
  timeOfDayRisk: 'low' | 'med' | 'high';
  festivalRisk: 'low' | 'med' | 'high';
  urbanRural: 'urban' | 'suburban' | 'rural';
  userReports: number;
  emergencyNumber: string;
  safetyIndex: number;
  createdAt: Date;
  updatedAt: Date;
}

const LocationSchema: Schema = new Schema({
  name: { type: String, required: true, index: true },
  country: { type: String, required: true, index: true },
  region: { type: String, required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  assault: { type: Number, required: true, default: 0 },
  rape: { type: Number, required: true, default: 0 },
  harassment: { type: Number, required: true, default: 0 },
  populationDensity: { type: Number, required: true, default: 0 },
  literacyRate: { type: Number, required: true, default: 0 },
  genderRatio: { type: Number, required: true, default: 0 },
  policeDensity: { type: Number, required: true, default: 0 },
  cctvCoverage: { type: Number, required: true, default: 0 },
  lighting: { type: String, enum: ['good', 'avg', 'poor'], default: 'avg' },
  timeOfDayRisk: { type: String, enum: ['low', 'med', 'high'], default: 'med' },
  festivalRisk: { type: String, enum: ['low', 'med', 'high'], default: 'low' },
  urbanRural: { type: String, enum: ['urban', 'suburban', 'rural'], default: 'urban' },
  userReports: { type: Number, default: 0 },
  emergencyNumber: { type: String, default: '911' },
  safetyIndex: { type: Number, default: 0 }, // Calculated field (0-10 scale, 10 being most dangerous)
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

export default mongoose.model<ILocation>('Location', LocationSchema);
