import jwt from 'jsonwebtoken';
import InvariantError from '../exceptions/InvariantError.js';
import AuthenticationError from '../exceptions/AuthenticationError.js';

const TokenManager = {
  generateAccessToken: (payload) => jwt.sign(
    payload,
    process.env.ACCESS_TOKEN_KEY,
    { expiresIn: Number(process.env.ACCESS_TOKEN_AGE) || 10800 },
  ),

  generateRefreshToken: (payload) => jwt.sign(
    payload,
    process.env.REFRESH_TOKEN_KEY,
  ),

  verifyAccessToken: (accessToken) => {
    try {
      return jwt.verify(accessToken, process.env.ACCESS_TOKEN_KEY);
    } catch {
      throw new AuthenticationError('Access token tidak valid atau sudah kedaluwarsa');
    }
  },

  verifyRefreshToken: (refreshToken) => {
    try {
      return jwt.verify(refreshToken, process.env.REFRESH_TOKEN_KEY);
    } catch {
      throw new InvariantError('Refresh token tidak valid');
    }
  },
};

export default TokenManager;