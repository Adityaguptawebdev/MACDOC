import { Request, Response, NextFunction } from 'express';

export function validateSample(req: Request, res: Response, next: NextFunction) {
  const { patientName, hospital, scheduledTime, agentId } = req.body;
  if (!patientName || !hospital || !scheduledTime || !agentId) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  next();
}