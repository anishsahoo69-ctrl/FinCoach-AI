import mongoose from 'mongoose';
import Income, { incomeCategories } from '../models/Income.js';
import HttpError from '../utils/HttpError.js';
import asyncHandler from '../utils/asyncHandler.js';

const parseIncomeFields = (body, { partial = false } = {}) => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new HttpError(400, 'Request body must be an object.');
  }

  const allowedFields = ['title', 'amount', 'category', 'date', 'isRecurring', 'description'];
  const keys = Object.keys(body);
  if (keys.some((key) => !allowedFields.includes(key))) {
    throw new HttpError(400, 'Request contains unsupported income fields.');
  }

  const requiredFields = ['title', 'amount', 'category', 'date'];
  if (keys.length === 0 || (!partial && requiredFields.some((key) => !Object.hasOwn(body, key)))) {
    throw new HttpError(400, 'Provide title, amount, category, and date.');
  }

  const fields = {};

  if (Object.hasOwn(body, 'title')) {
    if (typeof body.title !== 'string' || !body.title.trim() || body.title.trim().length > 120) {
      throw new HttpError(400, 'Income title must be a non-empty string of at most 120 characters.');
    }
    fields.title = body.title.trim();
  }

  if (Object.hasOwn(body, 'amount')) {
    if (typeof body.amount !== 'number' || !Number.isFinite(body.amount) || body.amount < 0) {
      throw new HttpError(400, 'Income amount must be a finite number greater than or equal to zero.');
    }
    fields.amount = body.amount;
  }

  if (Object.hasOwn(body, 'category')) {
    if (!incomeCategories.includes(body.category)) {
      throw new HttpError(400, 'Income category is not supported.');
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
      throw new HttpError(400, 'Income date must be a valid YYYY-MM-DD date.');
    }
    fields.date = new Date(`${body.date}T00:00:00.000Z`);
  }

  if (Object.hasOwn(body, 'isRecurring')) {
    if (typeof body.isRecurring !== 'boolean') {
      throw new HttpError(400, 'isRecurring must be a boolean.');
    }
    fields.isRecurring = body.isRecurring;
  }

  if (Object.hasOwn(body, 'description')) {
    if (typeof body.description !== 'string' || body.description.length > 500) {
      throw new HttpError(400, 'Description must be a string of at most 500 characters.');
    }
    fields.description = body.description.trim();
  }

  return fields;
};

const validateIncomeId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw new HttpError(400, 'Income ID is invalid.');
  }
};

export const createIncome = asyncHandler(async (req, res) => {
  const fields = parseIncomeFields(req.body);
  const income = await Income.create({ ...fields, userId: req.user._id });
  res.status(201).json({ success: true, income });
});

export const getIncomes = asyncHandler(async (req, res) => {
  const incomes = await Income.find({ userId: req.user._id }).sort({ date: -1, createdAt: -1 });
  res.json({ success: true, incomes });
});

export const getIncome = asyncHandler(async (req, res) => {
  validateIncomeId(req.params.id);
  const income = await Income.findOne({ _id: req.params.id, userId: req.user._id });
  if (!income) {
    throw new HttpError(404, 'Income not found.');
  }
  res.json({ success: true, income });
});

export const updateIncome = asyncHandler(async (req, res) => {
  validateIncomeId(req.params.id);
  const fields = parseIncomeFields(req.body, { partial: true });
  const income = await Income.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    { $set: fields },
    { new: true, runValidators: true },
  );
  if (!income) {
    throw new HttpError(404, 'Income not found.');
  }
  res.json({ success: true, income });
});

export const deleteIncome = asyncHandler(async (req, res) => {
  validateIncomeId(req.params.id);
  const income = await Income.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id,
  });
  if (!income) {
    throw new HttpError(404, 'Income not found.');
  }
  res.json({ success: true, message: 'Income deleted successfully.' });
});
