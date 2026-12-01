import { Router } from 'express';
import { chatWithCoach, scanReceipt } from '../controllers/aiController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = Router();

router.use(authMiddleware);
router.post('/chat', chatWithCoach);
router.post('/scan', scanReceipt);

export default router;
