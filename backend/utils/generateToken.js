import jwt from 'jsonwebtoken';

export const generateToken = (id, role = 'customer') => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is required. Configure it in the environment.');
  }
  const expiresIn = process.env.JWT_EXPIRE || '7d';

  return jwt.sign({ id, role }, secret, {
    expiresIn,
  });
};
