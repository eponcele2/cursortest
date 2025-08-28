import express from 'express';
import {
  getStakeholders,
  getStakeholder,
  createStakeholder,
  updateStakeholder,
  deleteStakeholder,
  verifyStakeholder,
  addAchievement,
  getImpactAnalytics
} from '../controllers/stakeholderController';
import { authenticate, authorize } from '../middleware/auth';

const router = express.Router();

router.get('/analytics/impact', getImpactAnalytics);

router.route('/')
  .get(getStakeholders)
  .post(authenticate, createStakeholder);

router.route('/:id')
  .get(getStakeholder)
  .put(authenticate, updateStakeholder)
  .delete(authenticate, authorize('admin', 'moderator'), deleteStakeholder);

router.put('/:id/verify', authenticate, authorize('admin', 'moderator'), verifyStakeholder);
router.post('/:id/achievements', authenticate, addAchievement);

export default router;