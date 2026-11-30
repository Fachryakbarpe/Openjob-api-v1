import { AuthenticationError } from '../exceptions/index.js';
import TokenManager from '../tokenize/TokenManager.js';

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(new AuthenticationError('Missing or invalid Authorization header'));
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = TokenManager.verifyAccessToken(token);
    req.user = { id: decoded.id };
    return next();
  } catch (error) {
    return next(error);
  }
};

export default authMiddleware;