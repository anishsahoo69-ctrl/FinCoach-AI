import mongoose from 'mongoose';
import HttpError from '../utils/HttpError.js';

export const notFoundHandler = (req, res, next) => {
  next(new HttpError(404, 'Route not found.'));
};

export const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  const candidateStatus = error.statusCode ?? error.status;
  let statusCode = Number.isInteger(candidateStatus) ? candidateStatus : 500;
  if (statusCode < 400 || statusCode > 599) {
    statusCode = 500;
  }
  let message = statusCode < 500 ? error.message : 'An unexpected server error occurred.';

  if (error.code === 11000) {
    statusCode = 409;
    message = error.keyPattern?.email
      ? 'An account with this email already exists.'
      : 'A record with these details already exists.';
  } else if (error instanceof mongoose.Error.ValidationError) {
    statusCode = 400;
    message = Object.values(error.errors)[0]?.message || 'The submitted data is invalid.';
  } else if (error instanceof mongoose.Error.CastError) {
    statusCode = 400;
    message = 'A supplied identifier or value is invalid.';
  } else if (error instanceof SyntaxError && 'body' in error) {
    statusCode = 400;
    message = 'Request body contains invalid JSON.';
  }

  if (statusCode >= 500) {
    console.error(`Request failed with status ${statusCode}.`);
  }

  res.status(statusCode).json({ success: false, message });
};
