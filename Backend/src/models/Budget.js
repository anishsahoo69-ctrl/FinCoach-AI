import mongoose from 'mongoose';

export const budgetCategories = [
  'food',
  'medicines',
  'travel',
  'study',
  'emergency',
  'shopping',
  'saving',
  'other',
];

const categoryBudgetsSchema = new mongoose.Schema(
  Object.fromEntries(
    budgetCategories.map((category) => [
      category,
      { type: Number, min: 0, default: 0 },
    ]),
  ),
  { _id: false },
);

const budgetSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    monthlyBudget: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    categoryBudgets: {
      type: categoryBudgetsSchema,
      default: () => ({}),
    },
  },
  { timestamps: true },
);

export default mongoose.model('Budget', budgetSchema);
