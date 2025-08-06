import Sample, { ISample } from '../models/Sample';
import { Types } from 'mongoose';

export const addSample = async (data: Partial<ISample>) => {
  const sample = new Sample(data);
  return await sample.save();
};

export const markSampleCollected = async (sampleId: string) => {
  return await Sample.findByIdAndUpdate(
    sampleId,
    { status: 'collected', collectedTime: new Date() },
    { new: true }
  );
};

export const getSamplesForAgent = async (agentId: string) => {
  return await Sample.find({ agentId: new Types.ObjectId(agentId) });
};