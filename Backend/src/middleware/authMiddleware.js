import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../models/User.js';
import HttpError from '../utils/HttpError.js';
import asyncHandler from '../utils/asyncHandler.js';

const authMiddleware = asyncHandler(async (req, res, next) => {
  const authorization = req.get('authorization');
  const [scheme, token, ...extra] = (authorization || '').split(' ');

  if (scheme !== 'Bearer' || !token || extra.length > 0) {
    throw new HttpError(401, 'A valid Bearer token is required.');
  }

  const { JWT_SECRET } = process.env;
  if (!JWT_SECRET) {
    throw new HttpError(500, 'Authentication is not configured on this server.');
  }

  let payload;
  try {
    payload = jwt.verify(token, JWT_SECRET);
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new HttpError(401, 'Authentication token has expired.');
    }
    if (error instanceof jwt.JsonWebTokenError) {
      throw new HttpError(401, 'Authentication token is invalid.');
    }
    throw error;
  }

  if (
    typeof payload !== 'object'
    || typeof payload.sub !== 'string'
    || !mongoose.isValidObjectId(payload.sub)
  ) {
    throw new HttpError(401, 'Authentication token is invalid.');
  }

  const user = await User.findById(payload.sub);
  if (!user) {
    throw new HttpError(401, 'User for this authentication token no longer exists.');
  }

  req.user = user;
  next();
});

export default authMiddleware;
