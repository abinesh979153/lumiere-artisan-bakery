import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    frenchName: {
      type: String,
      trim: true,
      default: '',
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Product category is required'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: [0, 'Price must be positive'],
    },
    description: {
      type: String,
      required: [true, 'Short description is required'],
      trim: true,
    },
    longDescription: {
      type: String,
      trim: true,
      default: '',
    },
    image: {
      type: String,
      required: [true, 'Product image URL is required'],
    },
    badge: {
      type: String,
      default: '',
    },
    isBestseller: {
      type: Boolean,
      default: false,
    },
    fermentationTime: {
      type: String,
      default: '48 Hours',
    },
    ingredients: {
      type: [String],
      default: [],
    },
    allergens: {
      type: [String],
      default: [],
    },
    tastingNotes: {
      type: [String],
      default: [],
    },
    calories: {
      type: Number,
      default: 0,
    },
    weight: {
      type: String,
      default: '',
    },
    stock: {
      type: Number,
      required: true,
      default: 20,
      min: [0, 'Stock cannot be negative'],
    },
    lowStockThreshold: {
      type: Number,
      default: 5,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    ratings: {
      average: {
        type: Number,
        default: 5.0,
      },
      count: {
        type: Number,
        default: 1,
      },
    },
  },
  {
    timestamps: true,
  }
);

productSchema.index({ category: 1, isBestseller: 1 });
productSchema.index({ name: 'text', description: 'text', frenchName: 'text' });

export const Product = mongoose.models.Product || mongoose.model('Product', productSchema);
