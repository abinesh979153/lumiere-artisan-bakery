import Razorpay from 'razorpay';
import crypto from 'crypto';

const key_id = process.env.RAZORPAY_KEY_ID;
const key_secret = process.env.RAZORPAY_KEY_SECRET;

if (!key_id || !key_secret) {
  throw new Error('Razorpay credentials are missing. Configure them in the environment.');
}

export const razorpayInstance = new Razorpay({
  key_id,
  key_secret,
});

/**
 * Verify Razorpay payment signature
 * Razorpay generates signature as: HMAC-SHA256(order_id + "|" + payment_id, secret)
 */
export const verifyRazorpaySignature = (orderId, paymentId, signature) => {
  if (!orderId || !paymentId || !signature) return false;
  
  try {
    const generatedSignature = crypto
      .createHmac('sha256', key_secret)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    return generatedSignature === signature;
  } catch (err) {
    console.error('Signature verification error:', err);
    return false;
  }
};

export const getRazorpayKeyId = () => key_id;
