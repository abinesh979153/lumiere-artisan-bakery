const paymentUnavailable = (_req, res) => {
  return res.status(503).json({
    success: false,
    message: 'Online payment is temporarily unavailable. No payment has been processed.',
  });
};

export const getPublicKey = paymentUnavailable;
export const createRazorpayOrder = paymentUnavailable;
export const verifyPayment = paymentUnavailable;
export const handlePaymentFailure = paymentUnavailable;
