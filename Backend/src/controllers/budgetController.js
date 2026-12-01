import Budget, { budgetCategories } from '../models/Budget.js';
import HttpError from '../utils/HttpError.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getBudget = asyncHandler(async (req, res) => {
  const budget = await Budget.findOne({ userId: req.user._id });
  if (!budget) {
    throw new HttpError(404, 'Budget record not found.');
  }
  res.json({ success: true, budget });
});

export const updateBudget = asyncHandler(async (req, res) => {
  const body = req.body || {};
  const keys = Object.keys(body);
  const allowedFields = ['monthlyBudget', 'categoryBudgets'];

  if (keys.length === 0 || keys.some((key) => !allowedFields.includes(key))) {
    throw new HttpError(400, 'Provide monthlyBudget and/or categoryBudgets.');
  }

  const updates = {};
  if (Object.hasOwn(body, 'monthlyBudget')) {
    const { monthlyBudget } = body;
    if (
      typeof monthlyBudget !== 'number'
      || !Number.isFinite(monthlyBudget)
      || monthlyBudget < 0
    ) {
      throw new HttpError(400, 'monthlyBudget must be a finite number greater than or equal to zero.');
    }
    updates.monthlyBudget = monthlyBudget;
  }

  if (Object.hasOwn(body, 'categoryBudgets')) {
    const { categoryBudgets: categories } = body;
    if (
      !categories
      || typeof categories !== 'object'
      || Array.isArray(categories)
      || Object.keys(categories).length === 0
    ) {
      throw new HttpError(400, 'categoryBudgets must be a non-empty object.');
    }

    for (const [category, amount] of Object.entries(categories)) {
      if (!budgetCategories.includes(category)) {
        throw new HttpError(400, `Unsupported budget category: ${category}.`);
      }
      if (typeof amount !== 'number' || !Number.isFinite(amount) || amount < 0) {
        throw new HttpError(
          400,
          `The ${category} budget must be a finite number greater than or equal to zero.`,
        );
      }
      updates[`categoryBudgets.${category}`] = amount;
    }
  }

  const budget = await Budget.findOneAndUpdate(
    { userId: req.user._id },
    {
      $set: updates,
    },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
  );

  res.json({ success: true, budget });
});
