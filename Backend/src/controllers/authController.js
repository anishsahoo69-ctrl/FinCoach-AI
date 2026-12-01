import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import HttpError from '../utils/HttpError.js';
import asyncHandler from '../utils/asyncHandler.js';
import generateToken from '../utils/generateToken.js';
import publicUser from '../utils/publicUser.js';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body || {};
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

  if (
    typeof name !== 'string'
    || !name.trim()
    || name.trim().length > 80
    || !emailPattern.test(normalizedEmail)
    || normalizedEmail.length > 254
    || typeof password !== 'string'
    || Buffer.byteLength(password, 'utf8') < 8
    || Buffer.byteLength(password, 'utf8') > 72
  ) {
    throw new HttpError(
      400,
      'Provide a name, valid email, and password between 8 and 72 bytes.',
    );
  }

  const allowedRoles = ['student', 'professional', 'parent'];
  const userRole = (typeof role === 'string' && allowedRoles.includes(role)) ? role : 'student';

  const existingUser = await User.exists({ email: normalizedEmail });
  if (existingUser) {
    throw new HttpError(409, 'An account with this email already exists.');
  }

  const user = new User({
    name: name.trim(),
    email: normalizedEmail,
    password,
    role: userRole,
  });
  const token = generateToken(user._id);
  await user.save();

  res.status(201).json({
    success: true,
    token,
    user: publicUser(user),
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

  if (
    !emailPattern.test(normalizedEmail)
    || normalizedEmail.length > 254
    || typeof password !== 'string'
    || !password
    || Buffer.byteLength(password, 'utf8') > 72
  ) {
    throw new HttpError(400, 'Provide a valid email and password.');
  }

  const user = await User.findOne({ email: normalizedEmail }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new HttpError(401, 'Invalid email or password.');
  }

  res.json({
    success: true,
    token: generateToken(user._id),
    user: publicUser(user),
  });
});

export const getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, user: publicUser(req.user) });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body || {};
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

  if (!emailPattern.test(normalizedEmail)) {
    throw new HttpError(400, 'Provide a valid email address.');
  }

  const user = await User.findOne({ email: normalizedEmail });
  if (!user) {
    // For security, don't reveal user existence
    return res.json({
      success: true,
      message: 'If an account exists with this email, password reset instructions have been generated.',
    });
  }

  const resetToken = crypto.randomBytes(32).toString('hex');
  const tokenHash = crypto.createHash('sha256').update(resetToken).digest('hex');

  user.resetPasswordToken = tokenHash;
  user.resetPasswordExpires = Date.now() + 60 * 60 * 1000; // 1 hour
  await user.save();

  res.json({
    success: true,
    message: 'Password reset token generated successfully.',
    resetToken, // Returned for dev/testing ease in environment
  });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { token, password } = req.body || {};

  if (!token || typeof token !== 'string') {
    throw new HttpError(400, 'Valid reset token is required.');
  }

  if (
    typeof password !== 'string'
    || Buffer.byteLength(password, 'utf8') < 8
    || Buffer.byteLength(password, 'utf8') > 72
  ) {
    throw new HttpError(400, 'Password must be between 8 and 72 characters.');
  }

  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');

  const user = await User.findOne({
    resetPasswordToken: tokenHash,
    resetPasswordExpires: { $gt: Date.now() },
  });

  if (!user) {
    throw new HttpError(400, 'Password reset token is invalid or has expired.');
  }

  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  res.json({
    success: true,
    message: 'Password has been reset successfully. You can now log in.',
  });
});
