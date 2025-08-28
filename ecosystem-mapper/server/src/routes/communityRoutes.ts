import express from 'express';
import {
  getCommunities,
  getCommunity,
  createCommunity,
  updateCommunity,
  deleteCommunity,
  joinCommunity,
  leaveCommunity
} from '../controllers/communityController';
import { authenticate, authorize } from '../middleware/auth';

const router = express.Router();

router.route('/')
  .get(getCommunities)
  .post(authenticate, createCommunity);

router.route('/:id')
  .get(getCommunity)
  .put(authenticate, updateCommunity)
  .delete(authenticate, deleteCommunity);

router.post('/:id/join', authenticate, joinCommunity);
router.post('/:id/leave', authenticate, leaveCommunity);

export default router;