import mongoose from 'mongoose';

const savingsGoalSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    targetAmount: {
      type: Number,
      required: true,
      min: 1,
    },
    currentAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    targetDate: {
      type: Date,
    },
    category: {
      type: String,
      enum: ['electronics', 'education', 'travel', 'emergency', 'personal', 'investment', 'other'],
      default: 'other',
    },
    contributions: [{
      amount: { type: Number, required: true, min: 0 },
      date: { type: Date, default: Date.now },
      note: { type: String, trim: true, maxlength: 200, default: '' },
    }],
    status: {
      type: String,
      enum: ['active', 'completed', 'paused'],
      default: 'active',
    },
  },
  { timestamps: true },
);

export default mongoose.model('SavingsGoal', savingsGoalSchema);
