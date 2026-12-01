import mongoose from 'mongoose';
import Expense, { expenseCategories } from '../models/Expense.js';
import HttpError from '../utils/HttpError.js';
import asyncHandler from '../utils/asyncHandler.js';

const parseExpenseFields = (body, { partial = false } = {}) => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new HttpError(400, 'Request body must be an object.');
  }

  const allowedFields = ['name', 'amount', 'category', 'date'];
  const keys = Object.keys(body);
  if (keys.some((key) => !allowedFields.includes(key))) {
    throw new HttpError(400, 'Request contains unsupported expense fields.');
  }
  if (keys.length === 0 || (!partial && allowedFields.some((key) => !Object.hasOwn(body, key)))) {
    throw new HttpError(400, 'Provide name, amount, category, and date.');
  }

  const fields = {};
  if (Object.hasOwn(body, 'name')) {
    if (typeof body.name !== 'string' || !body.name.trim() || body.name.trim().length > 120) {
      throw new HttpError(400, 'Expense name must be a non-empty string of at most 120 characters.');
    }
    fields.name = body.name.trim();
  }

  if (Object.hasOwn(body, 'amount')) {
    if (typeof body.amount !== 'number' || !Number.isFinite(body.amount) || body.amount < 0) {
      throw new HttpError(400, 'Expense amount must be a finite number greater than or equal to zero.');
    }
    fields.amount = body.amount;
  }

  if (Object.hasOwn(body, 'category')) {
    if (!expenseCategories.includes(body.category)) {
      throw new HttpError(400, 'Expense category is not supported.');
    }
    fields.category = body.category;
  }

  if (Object.hasOwn(body, 'date')) {
    if (
      typeof body.date !== 'string'
      || !/^\d{4}-\d{2}-\d{2}$/.test(body.date)
      || Number.isNaN(Date.parse(`${body.date}T00:00:00.000Z`))
      || new Date(`${body.date}T00:00:00.000Z`).toISOString().slice(0, 10) !== body.date
    ) {
      throw new HttpError(400, 'Expense date must be a valid YYYY-MM-DD date.');
    }
    fields.date = new Date(`${body.date}T00:00:00.000Z`);
  }

  return fields;
};

const validateExpenseId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw new HttpError(400, 'Expense ID is invalid.');
  }
};

export const createExpense = asyncHandler(async (req, res) => {
  const fields = parseExpenseFields(req.body);
  const expense = await Expense.create({ ...fields, userId: req.user._id });
  res.status(201).json({ success: true, expense });
});

export const getExpenses = asyncHandler(async (req, res) => {
  const expenses = await Expense.find({ userId: req.user._id }).sort({ date: -1, createdAt: -1 });
  res.json({ success: true, expenses });
});

export const getExpense = asyncHandler(async (req, res) => {
  validateExpenseId(req.params.id);
  const expense = await Expense.findOne({ _id: req.params.id, userId: req.user._id });
  if (!expense) {
    throw new HttpError(404, 'Expense not found.');
  }
  res.json({ success: true, expense });
});

export const updateExpense = asyncHandler(async (req, res) => {
  validateExpenseId(req.params.id);
  const fields = parseExpenseFields(req.body, { partial: true });
  const expense = await Expense.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    { $set: fields },
    { new: true, runValidators: true },
  );
  if (!expense) {
    throw new HttpError(404, 'Expense not found.');
  }
  res.json({ success: true, expense });
});

export const deleteExpense = asyncHandler(async (req, res) => {
  validateExpenseId(req.params.id);
  const expense = await Expense.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id,
  });
  if (!expense) {
    throw new HttpError(404, 'Expense not found.');
  }
  res.json({ success: true, message: 'Expense deleted successfully.' });
});
