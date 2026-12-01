import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 30,
      default: '',
    },
    college: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
    },
    course: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
    },
    year: {
      type: String,
      trim: true,
      maxlength: 30,
      default: '',
    },
    role: {
      type: String,
      enum: ['student', 'professional', 'parent'],
      default: 'student',
    },
    avatar: {
      type: String,
      default: '',
    },
    currency: {
      type: String,
      default: 'INR',
      maxlength: 5,
    },
    monthlyIncome: {
      type: Number,
      default: 0,
      min: 0,
    },
    financialGoals: [{ type: String, trim: true }],
    preferredCategories: [{ type: String, trim: true }],
    onboardingCompleted: {
      type: Boolean,
      default: false,
    },
    darkMode: {
      type: Boolean,
      default: false,
    },
    notificationPreferences: {
      budgetAlerts: { type: Boolean, default: true },
      savingsReminders: { type: Boolean, default: true },
      weeklyReports: { type: Boolean, default: true },
      budgetThreshold50: { type: Boolean, default: true },
      budgetThreshold80: { type: Boolean, default: true },
      budgetThreshold100: { type: Boolean, default: true },
    },
    resetPasswordToken: { type: String, select: false },
    resetPasswordExpires: { type: Date, select: false },
  },
  { timestamps: true },
);

userSchema.pre('save', async function hashPassword() {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 12);
  }
});

export default mongoose.model('User', userSchema);
