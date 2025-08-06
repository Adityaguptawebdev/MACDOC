import { Request, Response } from 'express';
import * as sampleService from '../services/sampleService';

export const addSample = async (req: Request, res: Response) => {
  try {
    const sample = await sampleService.addSample(req.body);
    res.status(201).json(sample);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const markSampleCollected = async (req: Request, res: Response) => {
  try {
    const sample = await sampleService.markSampleCollected(req.params.id);
    if (!sample) return res.status(404).json({ error: 'Sample not found' });
    res.json(sample);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getSamplesForAgent = async (req: Request, res: Response) => {
  try {
    const samples = await sampleService.getSamplesForAgent(req.params.agentId);
    res.json(samples);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};