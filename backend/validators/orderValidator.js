export const validateCreateOrder = (req, res, next) => {
  const { customerName, email, phone, fulfillmentType, items } = req.body;

  if (!customerName || customerName.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Recipient name is required.' });
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ success: false, message: 'A valid customer email is required.' });
  }

  if (!phone || phone.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Customer phone number is required.' });
  }

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ success: false, message: 'Order must contain at least one bakery item.' });
  }

  if (fulfillmentType === 'delivery') {
    const { shippingAddress } = req.body;
    if (!shippingAddress || !shippingAddress.street || !shippingAddress.city) {
      return res.status(400).json({
        success: false,
        message: 'Street address and city are required for courier delivery.',
      });
    }
  }

  next();
};
