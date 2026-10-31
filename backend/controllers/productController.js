import { Product } from '../models/Product.js';

// @desc    Get all products with filters, search and sorting
// @route   GET /api/products
export const getProducts = async (req, res, next) => {
  try {
    const { category, search, bestseller, sort, inStock, limit } = req.query;
    const filter = { isActive: true };

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (bestseller === 'true') {
      filter.isBestseller = true;
    }

    if (inStock === 'true') {
      filter.stock = { $gt: 0 };
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { name: regex },
        { frenchName: regex },
        { description: regex },
        { ingredients: regex },
      ];
    }

    let query = Product.find(filter);

    // Sorting
    if (sort === 'price-asc') {
      query = query.sort({ price: 1 });
    } else if (sort === 'price-desc') {
      query = query.sort({ price: -1 });
    } else if (sort === 'alphabetical') {
      query = query.sort({ name: 1 });
    } else {
      // Default: bestsellers first, then newest
      query = query.sort({ isBestseller: -1, createdAt: -1 });
    }

    if (limit) {
      query = query.limit(Number(limit));
    }

    const products = await query.exec();

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single product by ID or slug
// @route   GET /api/products/:id
export const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let product;

    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      product = await Product.findById(id);
    }

    if (!product) {
      product = await Product.findOne({ slug: id });
    }

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      });
    }

    res.status(200).json({
      success: true,
      product,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create new product (Admin only)
// @route   POST /api/products
export const createProduct = async (req, res, next) => {
  try {
    const {
      name,
      frenchName,
      category,
      price,
      description,
      longDescription,
      image,
      badge,
      isBestseller,
      fermentationTime,
      ingredients,
      allergens,
      tastingNotes,
      calories,
      weight,
      stock,
      lowStockThreshold,
    } = req.body;

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    const existingSlug = await Product.findOne({ slug });
    const finalSlug = existingSlug ? `${slug}-${Date.now().toString().slice(-4)}` : slug;

    const product = await Product.create({
      name,
      frenchName: frenchName || '',
      slug: finalSlug,
      category,
      price: Number(price),
      description,
      longDescription: longDescription || '',
      image,
      badge: badge || '',
      isBestseller: Boolean(isBestseller),
      fermentationTime: fermentationTime || '48 Hours',
      ingredients: Array.isArray(ingredients) ? ingredients : (ingredients || '').split(',').map((s) => s.trim()).filter(Boolean),
      allergens: Array.isArray(allergens) ? allergens : (allergens || '').split(',').map((s) => s.trim()).filter(Boolean),
      tastingNotes: Array.isArray(tastingNotes) ? tastingNotes : (tastingNotes || '').split(',').map((s) => s.trim()).filter(Boolean),
      calories: calories ? Number(calories) : 0,
      weight: weight || '',
      stock: stock !== undefined ? Number(stock) : 25,
      lowStockThreshold: lowStockThreshold !== undefined ? Number(lowStockThreshold) : 5,
      isActive: true,
    });

    res.status(201).json({
      success: true,
      message: 'Product created successfully.',
      product,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update product (Admin only)
// @route   PUT /api/products/:id
export const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    let product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    // Process arrays if sent as comma-separated string
    const updates = { ...req.body };
    if (typeof updates.ingredients === 'string') {
      updates.ingredients = updates.ingredients.split(',').map((s) => s.trim()).filter(Boolean);
    }
    if (typeof updates.allergens === 'string') {
      updates.allergens = updates.allergens.split(',').map((s) => s.trim()).filter(Boolean);
    }
    if (typeof updates.tastingNotes === 'string') {
      updates.tastingNotes = updates.tastingNotes.split(',').map((s) => s.trim()).filter(Boolean);
    }

    product = await Product.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Product updated successfully.',
      product,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete product (Admin only)
// @route   DELETE /api/products/:id
export const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    await Product.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get low stock products (Admin only)
// @route   GET /api/products/admin/low-stock
export const getLowStockProducts = async (req, res, next) => {
  try {
    const products = await Product.find({
      $expr: { $lte: ['$stock', '$lowStockThreshold'] },
      isActive: true,
    }).sort({ stock: 1 });

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (err) {
    next(err);
  }
};
