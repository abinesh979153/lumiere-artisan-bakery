import express from 'express';
import { getDashboardAnalytics } from '../controllers/analyticsController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

router.get('/dashboard', protect, adminOnly, getDashboardAnalytics);

export default router;
