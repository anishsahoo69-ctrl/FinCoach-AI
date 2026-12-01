const publicUser = (user) => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email,
  phone: user.phone,
  college: user.college,
  course: user.course,
  year: user.year,
  role: user.role,
  avatar: user.avatar,
  currency: user.currency,
  monthlyIncome: user.monthlyIncome,
  financialGoals: user.financialGoals,
  preferredCategories: user.preferredCategories,
  onboardingCompleted: user.onboardingCompleted,
  darkMode: user.darkMode,
  notificationPreferences: user.notificationPreferences,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

export default publicUser;
