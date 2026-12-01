export const EXPENSE_CATEGORIES = [
  { value: 'food', label: 'Food', icon: 'UtensilsCrossed', color: '#FF6B6B' },
  { value: 'travel', label: 'Travel', icon: 'Car', color: '#4ECDC4' },
  { value: 'education', label: 'Education', icon: 'GraduationCap', color: '#45B7D1' },
  { value: 'shopping', label: 'Shopping', icon: 'ShoppingBag', color: '#96CEB4' },
  { value: 'entertainment', label: 'Entertainment', icon: 'Gamepad2', color: '#FFEAA7' },
  { value: 'healthcare', label: 'Healthcare', icon: 'Heart', color: '#DDA0DD' },
  { value: 'personal_care', label: 'Personal Care', icon: 'Sparkles', color: '#F8B500' },
  { value: 'bills', label: 'Bills', icon: 'Receipt', color: '#6C5CE7' },
  { value: 'emergency', label: 'Emergency', icon: 'AlertTriangle', color: '#E17055' },
  { value: 'savings', label: 'Savings', icon: 'PiggyBank', color: '#00B894' },
  { value: 'other', label: 'Other', icon: 'MoreHorizontal', color: '#636E72' },
];

export const INCOME_CATEGORIES = [
  { value: 'pocket_money', label: 'Pocket Money', icon: 'Wallet', color: '#00B894' },
  { value: 'salary', label: 'Salary', icon: 'Briefcase', color: '#0866D5' },
  { value: 'freelancing', label: 'Freelancing', icon: 'Laptop', color: '#6C5CE7' },
  { value: 'internship', label: 'Internship', icon: 'Building', color: '#FDCB6E' },
  { value: 'scholarship', label: 'Scholarship', icon: 'Award', color: '#E17055' },
  { value: 'business', label: 'Business', icon: 'TrendingUp', color: '#00CEC9' },
  { value: 'investment', label: 'Investment', icon: 'BarChart3', color: '#A29BFE' },
  { value: 'gift', label: 'Gift', icon: 'Gift', color: '#FD79A8' },
  { value: 'other', label: 'Other', icon: 'MoreHorizontal', color: '#636E72' },
];

export const PAYMENT_METHODS = [
  { value: 'cash', label: 'Cash' },
  { value: 'upi', label: 'UPI' },
  { value: 'card', label: 'Card' },
  { value: 'net_banking', label: 'Net Banking' },
  { value: 'wallet', label: 'Wallet' },
  { value: 'other', label: 'Other' },
];

export const USER_ROLES = [
  { value: 'student', label: 'Student', description: 'School or college student managing pocket money' },
  { value: 'professional', label: 'Working Professional', description: 'Managing salary and work expenses' },
  { value: 'parent', label: 'Parent', description: 'Managing family finances and monitoring kids' },
];
