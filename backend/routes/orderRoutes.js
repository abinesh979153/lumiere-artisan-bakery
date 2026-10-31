import express from 'express';
import {
  createOrder,
  getUserOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  cancelOrder,
  trackOrderByNumber,
} from '../controllers/orderController.js';
import { protect, adminOnly, optionalAuth } from '../middleware/auth.js';
import { validateCreateOrder } from '../validators/orderValidator.js';

const router = express.Router();

router.post('/', optionalAuth, validateCreateOrder, createOrder);
router.post('/track', trackOrderByNumber);
router.get('/my-orders', protect, getUserOrders);

// Admin-only order list
router.get('/', protect, adminOnly, getAllOrders);

router.get('/:id', optionalAuth, getOrderById);
router.put('/:id/status', protect, adminOnly, updateOrderStatus);
router.put('/:id/cancel', protect, cancelOrder);

export default router;
