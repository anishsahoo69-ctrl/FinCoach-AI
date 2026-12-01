import User from '../models/User.js';
import Budget from '../models/Budget.js';
import Income from '../models/Income.js';
import HttpError from '../utils/HttpError.js';
import asyncHandler from '../utils/asyncHandler.js';
import publicUser from '../utils/publicUser.js';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const profileFields = [
  'name', 'email', 'phone', 'college', 'course', 'year',
  'role', 'avatar', 'currency', 'monthlyIncome',
  'financialGoals', 'preferredCategories',
  'onboardingCompleted', 'darkMode', 'notificationPreferences',
];
const stringFieldLimits = { name: 80, phone: 30, college: 120, course: 120, year: 30, avatar: 500, currency: 5 };
const allowedRoles = ['student', 'professional', 'parent'];

export const getProfile = asyncHandler(async (req, res) => {
  res.json({ success: true, user: publicUser(req.user) });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const body = req.body || {};
  const keys = Object.keys(body);

  if (keys.length === 0 || keys.some((key) => !profileFields.includes(key))) {
    throw new HttpError(400, 'Provide one or more valid profile fields to update.');
  }

  const updates = {};
  for (const field of keys) {
    if (field === 'email') {
      if (typeof body.email !== 'string') {
        throw new HttpError(400, 'email must be a string.');
      }
      const email = body.email.trim().toLowerCase();
      if (!emailPattern.test(email) || email.length > 254) {
        throw new HttpError(400, 'Provide a valid email address.');
      }
      updates.email = email;
      continue;
    }

    if (field === 'role') {
      if (!allowedRoles.includes(body.role)) {
        throw new HttpError(400, 'Role must be student, professional, or parent.');
      }
      updates.role = body.role;
      continue;
    }

    if (field === 'monthlyIncome') {
      if (typeof body.monthlyIncome !== 'number' || !Number.isFinite(body.monthlyIncome) || body.monthlyIncome < 0) {
        throw new HttpError(400, 'monthlyIncome must be a non-negative number.');
      }
      updates.monthlyIncome = body.monthlyIncome;
      continue;
    }

    if (field === 'financialGoals' || field === 'preferredCategories') {
      if (!Array.isArray(body[field]) || body[field].some((v) => typeof v !== 'string')) {
        throw new HttpError(400, `${field} must be an array of strings.`);
      }
      updates[field] = body[field].map((v) => v.trim()).filter(Boolean);
      continue;
    }

    if (field === 'onboardingCompleted' || field === 'darkMode') {
      if (typeof body[field] !== 'boolean') {
        throw new HttpError(400, `${field} must be a boolean.`);
      }
      updates[field] = body[field];
      continue;
    }

    if (field === 'notificationPreferences') {
      if (!body[field] || typeof body[field] !== 'object' || Array.isArray(body[field])) {
        throw new HttpError(400, 'notificationPreferences must be an object.');
      }
      const allowedKeys = ['budgetAlerts', 'savingsReminders', 'weeklyReports', 'budgetThreshold50', 'budgetThreshold80', 'budgetThreshold100'];
      const npKeys = Object.keys(body[field]);
      if (npKeys.some((k) => !allowedKeys.includes(k))) {
        throw new HttpError(400, 'notificationPreferences contains unsupported keys.');
      }
      if (npKeys.some((k) => typeof body[field][k] !== 'boolean')) {
        throw new HttpError(400, 'All notificationPreferences values must be booleans.');
      }
      updates.notificationPreferences = body[field];
      continue;
    }

    // String fields
    if (typeof body[field] !== 'string') {
      throw new HttpError(400, `${field} must be a string.`);
    }

    const value = body[field].trim();
    if (field === 'name' && !value) {
      throw new HttpError(400, 'Name cannot be empty.');
    }
    if (stringFieldLimits[field] && value.length > stringFieldLimits[field]) {
      throw new HttpError(400, `${field} exceeds the maximum length.`);
    }
    updates[field] = value;
  }

  if (updates.email) {
    const existing = await User.exists({
      email: updates.email,
      _id: { $ne: req.user._id },
    });
    if (existing) {
      throw new HttpError(409, 'An account with this email already exists.');
    }
  }

  const user = await User.findByIdAndUpdate(req.user._id, { $set: updates }, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    throw new HttpError(404, 'User profile not found.');
  }

  res.json({ success: true, user: publicUser(user) });
});

export const completeOnboarding = asyncHandler(async (req, res) => {
  const body = req.body || {};
  const updates = { onboardingCompleted: true };

  if (Object.hasOwn(body, 'monthlyIncome')) {
    if (typeof body.monthlyIncome !== 'number' || !Number.isFinite(body.monthlyIncome) || body.monthlyIncome < 0) {
      throw new HttpError(400, 'monthlyIncome must be a non-negative number.');
    }
    updates.monthlyIncome = body.monthlyIncome;
  }

  if (Object.hasOwn(body, 'financialGoals')) {
    if (!Array.isArray(body.financialGoals) || body.financialGoals.some((v) => typeof v !== 'string')) {
      throw new HttpError(400, 'financialGoals must be an array of strings.');
    }
    updates.financialGoals = body.financialGoals.map((v) => v.trim()).filter(Boolean);
  }

  if (Object.hasOwn(body, 'preferredCategories')) {
    if (!Array.isArray(body.preferredCategories) || body.preferredCategories.some((v) => typeof v !== 'string')) {
      throw new HttpError(400, 'preferredCategories must be an array of strings.');
    }
    updates.preferredCategories = body.preferredCategories.map((v) => v.trim()).filter(Boolean);
  }

  const user = await User.findByIdAndUpdate(req.user._id, { $set: updates }, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    throw new HttpError(404, 'User profile not found.');
  }

  // Auto-seed initial income if monthlyIncome > 0
  if (updates.monthlyIncome > 0) {
    const defaultIncomeCategory = user.role === 'student' ? 'pocket_money' : 'salary';
    await Income.create({
      userId: user._id,
      title: user.role === 'student' ? 'Monthly Pocket Money' : 'Monthly Salary',
      amount: updates.monthlyIncome,
      category: defaultIncomeCategory,
      date: new Date(),
      isRecurring: true,
      description: 'Initial monthly income set during onboarding',
    });
  }

  // Auto-seed initial budget if provided
  if (body.initialBudget && typeof body.initialBudget === 'object') {
    const monthlyBudget = typeof body.initialBudget.monthlyBudget === 'number'
      ? body.initialBudget.monthlyBudget
      : (updates.monthlyIncome || 0);

    const categoryBudgets = body.initialBudget.categoryBudgets || {};
    await Budget.findOneAndUpdate(
      { userId: user._id },
      {
        $set: {
          monthlyBudget,
          categoryBudgets,
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
  }

  res.json({ success: true, user: publicUser(user) });
});
