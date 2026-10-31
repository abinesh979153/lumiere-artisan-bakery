import express from 'express';
import {
  getPublicKey,
  createRazorpayOrder,
  verifyPayment,
  handlePaymentFailure,
} from '../controllers/paymentController.js';
import { optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/key', getPublicKey);
router.post('/create-order', optionalAuth, createRazorpayOrder);
router.post('/verify', optionalAuth, verifyPayment);
router.post('/failure', optionalAuth, handlePaymentFailure);

export default router;
