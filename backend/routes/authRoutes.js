import express from 'express';
import {
  register,
  login,
  adminLogin,
  getMe,
  updateProfile,
  toggleWishlist,
  getCustomers,
} from '../controllers/authController.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimiter.js';
import { validateRegister, validateLogin } from '../validators/authValidator.js';

const router = express.Router();

router.post('/register', authLimiter, validateRegister, register);
router.post('/login', authLimiter, validateLogin, login);
router.post('/admin/login', authLimiter, validateLogin, adminLogin);

router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);
router.post('/wishlist/:productId', protect, toggleWishlist);

// Admin-only customer list
router.get('/admin/customers', protect, adminOnly, getCustomers);

export default router;
