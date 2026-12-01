import { Router } from 'express';
import {
  getChallenges,
  createChallenge,
  updateChallengeProgress,
  deleteChallenge,
} from '../controllers/challengeController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = Router();

router.use(authMiddleware);
router.get('/', getChallenges);
router.post('/', createChallenge);
router.put('/:id/progress', updateChallengeProgress);
router.delete('/:id', deleteChallenge);

export default router;
