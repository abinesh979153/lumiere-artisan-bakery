import { Address } from '../models/Address.js';

// @desc    Get user's addresses
// @route   GET /api/addresses
export const getAddresses = async (req, res, next) => {
  try {
    const addresses = await Address.find({ user: req.user.id }).sort({ isDefault: -1, createdAt: -1 });
    res.status(200).json({
      success: true,
      count: addresses.length,
      addresses,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Add new address
// @route   POST /api/addresses
export const addAddress = async (req, res, next) => {
  try {
    const { fullName, phone, street, apartment, city, state, postalCode, country, isDefault } = req.body;

    if (isDefault) {
      await Address.updateMany({ user: req.user.id }, { isDefault: false });
    }

    const existingCount = await Address.countDocuments({ user: req.user.id });
    const shouldBeDefault = isDefault || existingCount === 0;

    const address = await Address.create({
      user: req.user.id,
      fullName: fullName.trim(),
      phone: phone.trim(),
      street: street.trim(),
      apartment: apartment ? apartment.trim() : '',
      city: city.trim(),
      state: state ? state.trim() : '',
      postalCode: postalCode.trim(),
      country: country || 'France',
      isDefault: shouldBeDefault,
    });

    res.status(201).json({
      success: true,
      message: 'Address added to your address book.',
      address,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update address
// @route   PUT /api/addresses/:id
export const updateAddress = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isDefault } = req.body;

    let address = await Address.findOne({ _id: id, user: req.user.id });
    if (!address) {
      return res.status(404).json({ success: false, message: 'Address not found.' });
    }

    if (isDefault) {
      await Address.updateMany({ user: req.user.id }, { isDefault: false });
    }

    address = await Address.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Address updated.',
      address,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete address
// @route   DELETE /api/addresses/:id
export const deleteAddress = async (req, res, next) => {
  try {
    const { id } = req.params;
    const address = await Address.findOneAndDelete({ _id: id, user: req.user.id });

    if (!address) {
      return res.status(404).json({ success: false, message: 'Address not found.' });
    }

    res.status(200).json({
      success: true,
      message: 'Address removed from your address book.',
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Set default address
// @route   PUT /api/addresses/:id/default
export const setDefaultAddress = async (req, res, next) => {
  try {
    const { id } = req.params;

    const address = await Address.findOne({ _id: id, user: req.user.id });
    if (!address) {
      return res.status(404).json({ success: false, message: 'Address not found.' });
    }

    await Address.updateMany({ user: req.user.id }, { isDefault: false });
    address.isDefault = true;
    await address.save();

    res.status(200).json({
      success: true,
      message: 'Default address updated.',
      address,
    });
  } catch (err) {
    next(err);
  }
};
