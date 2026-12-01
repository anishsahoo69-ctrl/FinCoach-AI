import mongoose from 'mongoose';

export const expenseCategories = [
  'food',
  'travel',
  'education',
  'shopping',
  'entertainment',
  'healthcare',
  'personal_care',
  'bills',
  'emergency',
  'savings',
  'other',
];

const expenseSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    category: {
      type: String,
      required: true,
      enum: expenseCategories,
    },
    date: {
      type: Date,
      required: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },
    paymentMethod: {
      type: String,
      enum: ['cash', 'upi', 'card', 'net_banking', 'wallet', 'other'],
      default: 'cash',
    },
    receipt: {
      type: String,
      default: '',
    },
  },
  { timestamps: true },
);

export default mongoose.model('Expense', expenseSchema);
