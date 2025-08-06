import mongoose, { Schema, Document } from 'mongoose';

export interface IAgent extends Document {
  name: string;
  contact: string;
}

const AgentSchema: Schema = new Schema({
  name: { type: String, required: true },
  contact: { type: String, required: true },
});

export default mongoose.model<IAgent>('Agent', AgentSchema);