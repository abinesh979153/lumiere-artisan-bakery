import { Order } from '../models/Order.js';
import { Product } from '../models/Product.js';
import { Cart } from '../models/Cart.js';

const FREE_SHIPPING_THRESHOLD = 45.00;
const STANDARD_DELIVERY_FEE = 4.50;

// @desc    Create new order with server-verified prices & inventory check
// @route   POST /api/orders
export const createOrder = async (req, res, next) => {
  try {
    const {
      customerName,
      email,
      phone,
      fulfillmentType = 'pickup',
      pickupTime,
      shippingAddress,
      items,
      paymentMethod = 'razorpay',
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'No items provided in order.' });
    }

    // 1. Server-side product price and stock validation
    let serverSubtotal = 0;
    const verifiedOrderItems = [];
    const productsToUpdate = [];

    for (const item of items) {
      const prodId = item.productId || item.product?.id || item.product?._id;
      if (!prodId) {
        return res.status(400).json({ success: false, message: 'Invalid product item in order request.' });
      }

      const product = await Product.findById(prodId);
      if (!product || !product.isActive) {
        return res.status(404).json({
          success: false,
          message: `Product "${item.name || prodId}" is currently unavailable.`,
        });
      }

      const requestedQty = Number(item.quantity) || 1;
      if (product.stock < requestedQty) {
        return res.status(400).json({
          success: false,
          message: `Insufficient inventory for "${product.name}". Only ${product.stock} available.`,
        });
      }

      const itemTotal = product.price * requestedQty;
      serverSubtotal += itemTotal;

      verifiedOrderItems.push({
        product: product._id,
        name: product.name,
        price: product.price, // STRICT SERVER-VERIFIED PRICE
        quantity: requestedQty,
        image: product.image,
        specialInstructions: item.specialInstructions || '',
      });

      productsToUpdate.push({ product, quantity: requestedQty });
    }

    // 2. Server-side fee calculation
    const isFreeShipping = serverSubtotal >= FREE_SHIPPING_THRESHOLD || fulfillmentType === 'pickup';
    const deliveryFee = isFreeShipping ? 0 : STANDARD_DELIVERY_FEE;
    const serverTotal = Number((serverSubtotal + deliveryFee).toFixed(2));

    // 3. Generate unique order ID
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `LUM-${randomSuffix}`;

    // 4. Create Order document
    const order = await Order.create({
      orderNumber,
      user: req.user?._id || null,
      customerName: customerName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      fulfillmentType,
      pickupTime: fulfillmentType === 'pickup' ? (pickupTime || 'Today at 10:30 AM') : '',
      shippingAddress: fulfillmentType === 'delivery' ? shippingAddress : undefined,
      items: verifiedOrderItems,
      subtotal: Number(serverSubtotal.toFixed(2)),
      deliveryFee,
      total: serverTotal,
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'pending',
      orderStatus: 'Pending',
      statusHistory: [
        {
          status: 'Pending',
          timestamp: new Date(),
          note: 'Order submitted to atelier',
        },
      ],
    });

    // 5. Decrement inventory stock
    for (const item of productsToUpdate) {
      item.product.stock -= item.quantity;
      await item.product.save();
    }

    // 6. Clear user cart if authenticated
    if (req.user?._id) {
      await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });
    }

    res.status(201).json({
      success: true,
      message: 'Order created successfully.',
      order,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get customer's orders
// @route   GET /api/orders/my-orders
export const getUserOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({
      $or: [{ user: req.user.id }, { email: req.user.email }],
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
export const getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let order;

    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      order = await Order.findById(id);
    }

    if (!order) {
      order = await Order.findOne({ orderNumber: id });
    }

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    // Check authorization: must be admin or order owner
    if (req.user && req.user.role !== 'admin' && order.user && order.user.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to view this order.' });
    }

    res.status(200).json({
      success: true,
      order,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Track order by orderNumber + email (Public tracking)
// @route   POST /api/orders/track
export const trackOrderByNumber = async (req, res, next) => {
  try {
    const { orderNumber, email } = req.body;

    if (!orderNumber || !email) {
      return res.status(400).json({
        success: false,
        message: 'Order number and email address are required to track an order.',
      });
    }

    const order = await Order.findOne({
      orderNumber: orderNumber.trim().toUpperCase(),
      email: email.trim().toLowerCase(),
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'No matching order found for this order number and email combination.',
      });
    }

    res.status(200).json({
      success: true,
      order,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all orders (Admin only)
// @route   GET /api/orders
export const getAllOrders = async (req, res, next) => {
  try {
    const { status, search, limit } = req.query;
    const filter = {};

    if (status && status !== 'All') {
      filter.orderStatus = status;
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { orderNumber: regex },
        { customerName: regex },
        { email: regex },
        { phone: regex },
      ];
    }

    let query = Order.find(filter).sort({ createdAt: -1 });

    if (limit) {
      query = query.limit(Number(limit));
    }

    const orders = await query.exec();

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update order status (Admin only)
// @route   PUT /api/orders/:id/status
export const updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, note } = req.body;

    const validStatuses = ['Pending', 'Confirmed', 'Preparing', 'Out for delivery', 'Delivered', 'Cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid order status. Allowed: ${validStatuses.join(', ')}`,
      });
    }

    const order = await Order.findById(id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    order.orderStatus = status;
    order.statusHistory.push({
      status,
      timestamp: new Date(),
      note: note || `Order updated to ${status}`,
    });

    // If cancelled, restore stock
    if (status === 'Cancelled' && order.orderStatus !== 'Cancelled') {
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity },
        });
      }
    }

    await order.save();

    res.status(200).json({
      success: true,
      message: `Order status updated to ${status}.`,
      order,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Cancel order (Customer can cancel if still Pending)
// @route   PUT /api/orders/:id/cancel
export const cancelOrder = async (req, res, next) => {
  try {
    const { id } = req.params;
    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    if (order.user && order.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to cancel this order.' });
    }

    if (order.orderStatus !== 'Pending') {
      return res.status(400).json({
        success: false,
        message: 'Order cannot be cancelled as it is already being prepared or dispatched.',
      });
    }

    order.orderStatus = 'Cancelled';
    order.statusHistory.push({
      status: 'Cancelled',
      timestamp: new Date(),
      note: 'Cancelled by customer',
    });

    // Restore stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: item.quantity },
      });
    }

    await order.save();

    res.status(200).json({
      success: true,
      message: 'Order has been cancelled.',
      order,
    });
  } catch (err) {
    next(err);
  }
};
