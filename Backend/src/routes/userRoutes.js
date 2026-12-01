import { Router } from 'express';
import { getProfile, updateProfile, completeOnboarding } from '../controllers/userController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = Router();

router.use(authMiddleware);
router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.put('/onboarding', completeOnboarding);

export default router;
