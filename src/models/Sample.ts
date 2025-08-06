import mongoose, { Schema, Document, Types } from 'mongoose';

export interface ISample extends Document {
  patientName: string;
  hospital: string;
  status: 'scheduled' | 'collected';
  scheduledTime: Date;
  collectedTime?: Date;
  agentId: Types.ObjectId;
}

const SampleSchema: Schema = new Schema({
  patientName: { type: String, required: true },
  hospital: { type: String, required: true },
  status: { type: String, enum: ['scheduled', 'collected'], default: 'scheduled' },
  scheduledTime: { type: Date, required: true },
  collectedTime: { type: Date },
  agentId: { type: Schema.Types.ObjectId, ref: 'Agent', required: true },
});

export default mongoose.model<ISample>('Sample', SampleSchema);