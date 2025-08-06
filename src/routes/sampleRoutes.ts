import { Router } from 'express';
import * as sampleController from '../controllers/sampleController';
import { validateSample } from '../middleware/validateSample';

const router = Router();

router.post('/samples', validateSample, sampleController.addSample);
router.patch('/samples/:id/collect', sampleController.markSampleCollected);
router.get('/agents/:agentId/samples', sampleController.getSamplesForAgent);

export default router;