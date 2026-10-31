import { Cart } from '../models/Cart.js';
import { Product } from '../models/Product.js';

// Helper to format and calculate cart totals with current DB pricing
const formatCartResponse = (cart) => {
  let subtotal = 0;
  let totalItems = 0;

  const validItems = (cart.items || []).filter((item) => item.product != null);

  const items = validItems.map((item) => {
    const currentPrice = item.product.price;
    const itemTotal = currentPrice * item.quantity;
    subtotal += itemTotal;
    totalItems += item.quantity;

    return {
      _id: item._id,
      product: {
        id: item.product._id,
        name: item.product.name,
        frenchName: item.product.frenchName,
        category: item.product.category,
        price: item.product.price,
        image: item.product.image,
        stock: item.product.stock,
      },
      quantity: item.quantity,
      specialInstructions: item.specialInstructions || '',
      price: currentPrice,
      itemTotal,
      isOutOfStock: item.product.stock < item.quantity,
    };
  });

  const FREE_SHIPPING_THRESHOLD = 45.00;
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || items.length === 0;
  const deliveryFee = isFreeShipping ? 0 : 4.50;
  const total = subtotal + deliveryFee;

  return {
    items,
    totalItems,
    subtotal: Number(subtotal.toFixed(2)),
    deliveryFee: Number(deliveryFee.toFixed(2)),
    total: Number(total.toFixed(2)),
    isFreeShipping,
    amountUntilFreeShipping: Math.max(0, Number((FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2))),
  };
};

// @desc    Get current user's cart
// @route   GET /api/cart
export const getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id }).populate('items.product');

    if (!cart) {
      cart = await Cart.create({ user: req.user.id, items: [] });
    }

    res.status(200).json({
      success: true,
      cart: formatCartResponse(cart),
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Add item to cart
// @route   POST /api/cart
export const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1, specialInstructions = '' } = req.body;

    const product = await Product.findById(productId);
    if (!product || !product.isActive) {
      return res.status(404).json({ success: false, message: 'Product not found or currently unavailable.' });
    }

    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      cart = new Cart({ user: req.user.id, items: [] });
    }

    const existingIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId
    );

    if (existingIndex > -1) {
      cart.items[existingIndex].quantity += Number(quantity);
      if (specialInstructions) {
        cart.items[existingIndex].specialInstructions = specialInstructions;
      }
      cart.items[existingIndex].priceSnapshot = product.price;
    } else {
      cart.items.push({
        product: product._id,
        quantity: Number(quantity),
        specialInstructions,
        priceSnapshot: product.price,
      });
    }

    await cart.save();
    await cart.populate('items.product');

    res.status(200).json({
      success: true,
      message: `Added "${product.name}" to cart.`,
      cart: formatCartResponse(cart),
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/:itemId
export const updateCartItem = async (req, res, next) => {
  try {
    const { itemId } = req.params;
    const { quantity, specialInstructions } = req.body;

    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found.' });
    }

    const itemIndex = cart.items.findIndex((item) => item._id.toString() === itemId);
    if (itemIndex === -1) {
      return res.status(404).json({ success: false, message: 'Item not found in cart.' });
    }

    if (quantity <= 0) {
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = Number(quantity);
      if (specialInstructions !== undefined) {
        cart.items[itemIndex].specialInstructions = specialInstructions;
      }
    }

    await cart.save();
    await cart.populate('items.product');

    res.status(200).json({
      success: true,
      cart: formatCartResponse(cart),
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:itemId
export const removeFromCart = async (req, res, next) => {
  try {
    const { itemId } = req.params;

    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.status(404).json({ success: false, message: 'Cart not found.' });
    }

    cart.items = cart.items.filter((item) => item._id.toString() !== itemId);

    await cart.save();
    await cart.populate('items.product');

    res.status(200).json({
      success: true,
      message: 'Item removed from bag.',
      cart: formatCartResponse(cart),
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Clear entire cart
// @route   DELETE /api/cart
export const clearCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (cart) {
      cart.items = [];
      await cart.save();
    }

    res.status(200).json({
      success: true,
      message: 'Bag cleared.',
      cart: {
        items: [],
        totalItems: 0,
        subtotal: 0,
        deliveryFee: 0,
        total: 0,
        isFreeShipping: true,
        amountUntilFreeShipping: 45,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Sync guest cart from local storage into DB
// @route   POST /api/cart/sync
export const syncCart = async (req, res, next) => {
  try {
    const { items = [] } = req.body;
    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = new Cart({ user: req.user.id, items: [] });
    }

    for (const incoming of items) {
      const prodId = incoming.productId || incoming.product?.id || incoming.product?._id;
      if (!prodId) continue;

      const product = await Product.findById(prodId);
      if (!product || !product.isActive) continue;

      const existingIndex = cart.items.findIndex(
        (i) => i.product.toString() === prodId.toString()
      );

      if (existingIndex > -1) {
        cart.items[existingIndex].quantity += Number(incoming.quantity || 1);
      } else {
        cart.items.push({
          product: product._id,
          quantity: Number(incoming.quantity || 1),
          specialInstructions: incoming.specialInstructions || '',
          priceSnapshot: product.price,
        });
      }
    }

    await cart.save();
    await cart.populate('items.product');

    res.status(200).json({
      success: true,
      message: 'Cart synchronized with your account.',
      cart: formatCartResponse(cart),
    });
  } catch (err) {
    next(err);
  }
};
