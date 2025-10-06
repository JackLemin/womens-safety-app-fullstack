import mongoose, { Schema, Document } from 'mongoose';

export interface ICountry extends Document {
  name: string;
  region: string;
  pepperSprayLegal: string;
  stunGunLegal: string;
  defensiveKnifeLegal: string;
  personalAlarmLegal: string;
  emergencyNumber: string;
  policeResponseTimeMin: number;
  tourismSafetyIndex: number;
  safeTaxiService: 'low' | 'medium' | 'high';
  safePublicTransportRating: number;
  womenLegalProtectionIndex: number;
  localSafetyApps: string;
  embassyInfo: Map<string, string>;
  womensHelplines: string[];
  safetyTips: string[];
  createdAt: Date;
  updatedAt: Date;
}

const CountrySchema: Schema = new Schema({
  name: { type: String, required: true, unique: true },
  region: { type: String, required: true },
  pepperSprayLegal: { type: String, default: 'restricted' },
  stunGunLegal: { type: String, default: 'no' },
  defensiveKnifeLegal: { type: String, default: 'restricted' },
  personalAlarmLegal: { type: String, default: 'yes' },
  emergencyNumber: { type: String, required: true },
  policeResponseTimeMin: { type: Number, default: 15 },
  tourismSafetyIndex: { type: Number, default: 5.0 }, // 0-10 scale
  safeTaxiService: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  safePublicTransportRating: { type: Number, default: 5.0 }, // 0-10 scale
  womenLegalProtectionIndex: { type: Number, default: 5.0 }, // 0-10 scale
  localSafetyApps: { type: String, default: '' },
  embassyInfo: {
    type: Map,
    of: String,
    default: {}
  },
  womensHelplines: [String],
  safetyTips: [String],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

export default mongoose.model<ICountry>('Country', CountrySchema);
