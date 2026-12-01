import HttpError from '../utils/HttpError.js';

const roleMiddleware = (...allowedRoles) => (req, res, next) => {
  if (!req.user || !allowedRoles.includes(req.user.role)) {
    throw new HttpError(403, 'You do not have permission to access this resource.');
  }
  next();
};

export default roleMiddleware;
