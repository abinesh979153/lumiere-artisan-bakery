import { Review } from '../models/Review.js';
import { Product } from '../models/Product.js';

// Helper to recalculate product ratings
const updateProductRating = async (productId) => {
  const stats = await Review.aggregate([
    { $match: { product: productId } },
    {
      $group: {
        _id: '$product',
        avgRating: { $avg: '$rating' },
        count: { $sum: 1 },
      },
    },
  ]);

  if (stats.length > 0) {
    await Product.findByIdAndUpdate(productId, {
      'ratings.average': Number(stats[0].avgRating.toFixed(1)),
      'ratings.count': stats[0].count,
    });
  } else {
    await Product.findByIdAndUpdate(productId, {
      'ratings.average': 5.0,
      'ratings.count': 0,
    });
  }
};

// @desc    Get reviews for a product
// @route   GET /api/reviews/product/:productId
export const getProductReviews = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const reviews = await Review.find({ product: productId }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Add or update review for product
// @route   POST /api/reviews
export const addReview = async (req, res, next) => {
  try {
    const { productId, rating, comment } = req.body;

    if (!productId || !rating || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Product, rating (1-5), and review comment are required.',
      });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    // Check if user already reviewed
    let review = await Review.findOne({ product: productId, user: req.user.id });

    if (review) {
      review.rating = Number(rating);
      review.comment = comment.trim();
      await review.save();
    } else {
      review = await Review.create({
        product: productId,
        user: req.user.id,
        userName: req.user.name,
        rating: Number(rating),
        comment: comment.trim(),
        verifiedPurchase: true,
      });
    }

    await updateProductRating(product._id);

    res.status(201).json({
      success: true,
      message: 'Thank you! Your tasting review has been recorded.',
      review,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete review (User or Admin)
// @route   DELETE /api/reviews/:id
export const deleteReview = async (req, res, next) => {
  try {
    const { id } = req.params;
    const review = await Review.findById(id);

    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found.' });
    }

    if (review.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this review.' });
    }

    const productId = review.product;
    await Review.findByIdAndDelete(id);
    await updateProductRating(productId);

    res.status(200).json({
      success: true,
      message: 'Review removed.',
    });
  } catch (err) {
    next(err);
  }
};
