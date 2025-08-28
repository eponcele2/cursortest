import express from 'express';
import {
  getStrategicPlans,
  getStrategicPlan,
  createStrategicPlan,
  updateStrategicPlan,
  deleteStrategicPlan,
  addComment,
  updateMilestone,
  addCollaborator
} from '../controllers/strategicPlanController';
import { authenticate } from '../middleware/auth';

const router = express.Router();

router.use(authenticate); // All strategic plan routes require authentication

router.route('/')
  .get(getStrategicPlans)
  .post(createStrategicPlan);

router.route('/:id')
  .get(getStrategicPlan)
  .put(updateStrategicPlan)
  .delete(deleteStrategicPlan);

router.post('/:id/comments', addComment);
router.put('/:id/milestones/:milestoneId', updateMilestone);
router.post('/:id/collaborators', addCollaborator);

export default router;