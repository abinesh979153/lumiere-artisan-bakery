import express from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getLowStockProducts,
} from '../controllers/productController.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { validateProduct } from '../validators/productValidator.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/admin/low-stock', protect, adminOnly, getLowStockProducts);
router.get('/:id', getProductById);

// Admin-only management
router.post('/', protect, adminOnly, validateProduct, createProduct);
router.put('/:id', protect, adminOnly, updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);

export default router;
