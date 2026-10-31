import { User } from '../models/User.js';
import { Admin } from '../models/Admin.js';
import { Order } from '../models/Order.js';
import { generateToken } from '../utils/generateToken.js';

// @desc    Register a new customer
// @route   POST /api/auth/register
export const register = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;

    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'An account with this email already exists. Please log in.',
      });
    }

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password,
      phone: phone || '',
      role: 'customer',
    });

    const token = generateToken(user._id, user.role);

    res.status(201).json({
      success: true,
      message: 'Account created successfully. Welcome to LUMIÈRE.',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        wishlist: user.wishlist,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Customer login
// @route   POST /api/auth/login
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. Please verify your email and password.',
      });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. Please verify your email and password.',
      });
    }

    const token = generateToken(user._id, user.role);

    res.status(200).json({
      success: true,
      message: 'Logged in successfully.',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        wishlist: user.wishlist,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Admin login
// @route   POST /api/auth/admin/login
export const adminLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email: email.toLowerCase() }).select('+password');
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid administrator credentials.',
      });
    }

    const isMatch = await admin.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid administrator credentials.',
      });
    }

    admin.lastLogin = new Date();
    await admin.save();

    const token = generateToken(admin._id, 'admin');

    res.status(200).json({
      success: true,
      message: 'Administrator authentication granted.',
      token,
      user: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: 'admin',
        permissions: admin.permissions,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
export const getMe = async (req, res, next) => {
  try {
    if (req.user.role === 'admin') {
      return res.status(200).json({
        success: true,
        user: req.user,
      });
    }

    const user = await User.findById(req.user.id).populate('wishlist', 'name frenchName price image category');
    res.status(200).json({
      success: true,
      user,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
export const updateProfile = async (req, res, next) => {
  try {
    const { name, phone } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    if (name) user.name = name.trim();
    if (phone !== undefined) user.phone = phone.trim();

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Toggle wishlist item
// @route   POST /api/auth/wishlist/:productId
export const toggleWishlist = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const existsIndex = user.wishlist.indexOf(productId);
    let action = 'added';

    if (existsIndex > -1) {
      user.wishlist.splice(existsIndex, 1);
      action = 'removed';
    } else {
      user.wishlist.push(productId);
    }

    await user.save();

    res.status(200).json({
      success: true,
      action,
      wishlist: user.wishlist,
      message: action === 'added' ? 'Product added to wishlist.' : 'Product removed from wishlist.',
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all customers (Admin only)
// @route   GET /api/auth/admin/customers
export const getCustomers = async (req, res, next) => {
  try {
    const customers = await User.find({ role: 'customer' }).select('-password').sort({ createdAt: -1 });

    // Aggregate orders summary per customer
    const customersWithOrders = await Promise.all(
      customers.map(async (cust) => {
        const orderSummary = await Order.aggregate([
          { $match: { user: cust._id } },
          {
            $group: {
              _id: null,
              totalSpent: { $sum: '$total' },
              orderCount: { $sum: 1 },
            },
          },
        ]);

        return {
          id: cust._id,
          name: cust.name,
          email: cust.email,
          phone: cust.phone || 'N/A',
          createdAt: cust.createdAt,
          orderCount: orderSummary[0]?.orderCount || 0,
          totalSpent: orderSummary[0]?.totalSpent || 0,
        };
      })
    );

    res.status(200).json({
      success: true,
      count: customersWithOrders.length,
      customers: customersWithOrders,
    });
  } catch (err) {
    next(err);
  }
};
