import { Router } from 'express';
import {
  getAnalyticsOverview,
  getFinancialHealthScore,
} from '../controllers/analyticsController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = Router();

router.use(authMiddleware);
router.get('/overview', getAnalyticsOverview);
router.get('/health-score', getFinancialHealthScore);

export default router;
