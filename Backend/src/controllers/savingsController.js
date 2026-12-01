import mongoose from 'mongoose';
import SavingsGoal from '../models/SavingsGoal.js';
import HttpError from '../utils/HttpError.js';
import asyncHandler from '../utils/asyncHandler.js';

const validateId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw new HttpError(400, 'Invalid savings goal ID.');
  }
};

export const createGoal = asyncHandler(async (req, res) => {
  const { title, targetAmount, currentAmount = 0, targetDate, category = 'other' } = req.body || {};

  if (!title || typeof title !== 'string' || !title.trim()) {
    throw new HttpError(400, 'Goal title is required.');
  }
  if (typeof targetAmount !== 'number' || targetAmount <= 0) {
    throw new HttpError(400, 'Target amount must be a number greater than zero.');
  }

  const goal = await SavingsGoal.create({
    userId: req.user._id,
    title: title.trim(),
    targetAmount,
    currentAmount: Math.max(Number(currentAmount) || 0, 0),
    targetDate: targetDate ? new Date(targetDate) : undefined,
    category,
    contributions: currentAmount > 0 ? [{ amount: currentAmount, date: new Date(), note: 'Initial deposit' }] : [],
    status: currentAmount >= targetAmount ? 'completed' : 'active',
  });

  res.status(201).json({ success: true, goal });
});

export const getGoals = asyncHandler(async (req, res) => {
  const goals = await SavingsGoal.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, goals });
});

export const getGoal = asyncHandler(async (req, res) => {
  validateId(req.params.id);
  const goal = await SavingsGoal.findOne({ _id: req.params.id, userId: req.user._id });
  if (!goal) {
    throw new HttpError(404, 'Savings goal not found.');
  }
  res.json({ success: true, goal });
});

export const updateGoal = asyncHandler(async (req, res) => {
  validateId(req.params.id);
  const { title, targetAmount, targetDate, category, status } = req.body || {};

  const updates = {};
  if (title && typeof title === 'string') updates.title = title.trim();
  if (typeof targetAmount === 'number' && targetAmount > 0) updates.targetAmount = targetAmount;
  if (targetDate) updates.targetDate = new Date(targetDate);
  if (category) updates.category = category;
  if (status) updates.status = status;

  const goal = await SavingsGoal.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    { $set: updates },
    { new: true, runValidators: true }
  );

  if (!goal) {
    throw new HttpError(404, 'Savings goal not found.');
  }

  // Auto-update status if target met
  if (goal.currentAmount >= goal.targetAmount && goal.status === 'active') {
    goal.status = 'completed';
    await goal.save();
  }

  res.json({ success: true, goal });
});

export const deleteGoal = asyncHandler(async (req, res) => {
  validateId(req.params.id);
  const goal = await SavingsGoal.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!goal) {
    throw new HttpError(404, 'Savings goal not found.');
  }
  res.json({ success: true, message: 'Savings goal deleted successfully.' });
});

export const addContribution = asyncHandler(async (req, res) => {
  validateId(req.params.id);
  const { amount, note = '' } = req.body || {};

  if (typeof amount !== 'number' || amount <= 0) {
    throw new HttpError(400, 'Contribution amount must be greater than zero.');
  }

  const goal = await SavingsGoal.findOne({ _id: req.params.id, userId: req.user._id });
  if (!goal) {
    throw new HttpError(404, 'Savings goal not found.');
  }

  goal.contributions.push({
    amount,
    date: new Date(),
    note: typeof note === 'string' ? note.trim() : '',
  });

  goal.currentAmount += amount;
  if (goal.currentAmount >= goal.targetAmount) {
    goal.status = 'completed';
  }

  await goal.save();
  res.json({ success: true, goal });
});
