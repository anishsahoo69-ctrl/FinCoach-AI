import mongoose from 'mongoose';
import Expense from '../models/Expense.js';
import Income from '../models/Income.js';
import Budget from '../models/Budget.js';
import SavingsGoal from '../models/SavingsGoal.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getAnalyticsOverview = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  // Fetch all user records
  const [expenses, incomes, budget, savingsGoals] = await Promise.all([
    Expense.find({ userId }).sort({ date: 1 }),
    Income.find({ userId }).sort({ date: 1 }),
    Budget.findOne({ userId }),
    SavingsGoal.find({ userId }),
  ]);

  const totalIncome = incomes.reduce((sum, item) => sum + Number(item.amount), 0) || (req.user.monthlyIncome || 0);
  const totalExpenses = expenses.reduce((sum, item) => sum + Number(item.amount), 0);
  const totalSavings = savingsGoals.reduce((sum, item) => sum + Number(item.currentAmount), 0);
  const monthlyBudget = budget?.monthlyBudget || req.user.monthlyIncome || 0;

  // Monthly Trend (Past 6 Months)
  const monthlyTrendMap = {};
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = d.toLocaleString('default', { month: 'short' });
    monthlyTrendMap[key] = { month: key, income: 0, expenses: 0, savings: 0 };
  }

  // Populate from real data
  expenses.forEach((e) => {
    const d = new Date(e.date);
    const key = d.toLocaleString('default', { month: 'short' });
    if (monthlyTrendMap[key]) {
      monthlyTrendMap[key].expenses += Number(e.amount);
    }
  });

  incomes.forEach((inc) => {
    const d = new Date(inc.date);
    const key = d.toLocaleString('default', { month: 'short' });
    if (monthlyTrendMap[key]) {
      monthlyTrendMap[key].income += Number(inc.amount);
    }
  });

  // Category distribution
  const categoryMap = {};
  expenses.forEach((e) => {
    const cat = e.category || 'other';
    categoryMap[cat] = (categoryMap[cat] || 0) + Number(e.amount);
  });

  // Payment method breakdown
  const paymentMap = {};
  expenses.forEach((e) => {
    const method = e.paymentMethod || 'cash';
    paymentMap[method] = (paymentMap[method] || 0) + Number(e.amount);
  });

  res.json({
    success: true,
    summary: {
      totalIncome,
      totalExpenses,
      availableBalance: Math.max(totalIncome - totalExpenses, 0),
      totalSavings,
      monthlyBudget,
      budgetRemaining: Math.max(monthlyBudget - totalExpenses, 0),
      utilizationRate: monthlyBudget > 0 ? Math.round((totalExpenses / monthlyBudget) * 100) : 0,
    },
    monthlyTrends: Object.values(monthlyTrendMap),
    categoryBreakdown: Object.entries(categoryMap).map(([category, amount]) => ({
      category,
      amount,
    })),
    paymentBreakdown: Object.entries(paymentMap).map(([method, amount]) => ({
      method,
      amount,
    })),
  });
});

export const getFinancialHealthScore = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const [expenses, incomes, budget, savingsGoals] = await Promise.all([
    Expense.find({ userId }),
    Income.find({ userId }),
    Budget.findOne({ userId }),
    SavingsGoal.find({ userId }),
  ]);

  const totalIncome = incomes.reduce((sum, item) => sum + Number(item.amount), 0) || (req.user.monthlyIncome || 0);
  const totalExpenses = expenses.reduce((sum, item) => sum + Number(item.amount), 0);
  const totalSavings = savingsGoals.reduce((sum, item) => sum + Number(item.currentAmount), 0);
  const monthlyBudget = budget?.monthlyBudget || req.user.monthlyIncome || 0;

  // 1. Budget Discipline (Max 25 pts)
  let budgetScore = 20;
  if (monthlyBudget > 0) {
    const utilization = totalExpenses / monthlyBudget;
    if (utilization <= 0.8) budgetScore = 25;
    else if (utilization <= 0.95) budgetScore = 20;
    else if (utilization <= 1.05) budgetScore = 14;
    else budgetScore = 8;
  }

  // 2. Savings Rate & Goals (Max 25 pts)
  let savingsScore = 15;
  if (totalIncome > 0) {
    const savingsRatio = totalSavings / totalIncome;
    if (savingsRatio >= 0.25 || savingsGoals.length >= 2) savingsScore = 25;
    else if (savingsRatio >= 0.15 || savingsGoals.length >= 1) savingsScore = 20;
    else if (savingsRatio >= 0.05) savingsScore = 15;
    else savingsScore = 8;
  }

  // 3. Emergency Cushion (Max 20 pts)
  let emergencyScore = 14;
  const emergencyGoal = savingsGoals.find((g) => g.category === 'emergency');
  if (emergencyGoal && emergencyGoal.currentAmount >= 2000) emergencyScore = 20;
  else if (emergencyGoal && emergencyGoal.currentAmount > 0) emergencyScore = 16;
  else if (budget?.categoryBudgets?.emergency > 0) emergencyScore = 14;
  else emergencyScore = 8;

  // 4. Expense Stability (Max 15 pts)
  let stabilityScore = 13;
  if (expenses.length >= 5) stabilityScore = 15;
  else if (expenses.length >= 2) stabilityScore = 12;
  else stabilityScore = 10;

  // 5. Learning & Habits (Max 15 pts)
  let learningScore = 12; // base points for completing onboarding
  if (req.user.onboardingCompleted) learningScore = 14;

  const overallScore = Math.min(budgetScore + savingsScore + emergencyScore + stabilityScore + learningScore, 100);

  // Recommendations
  const recommendations = [];
  if (budgetScore < 20) {
    recommendations.push('Review your food and shopping expenses to bring your total spending under 80% of budget.');
  }
  if (savingsScore < 20) {
    recommendations.push('Aim to save at least 20% of your monthly pocket money right when you receive it.');
  }
  if (emergencyScore < 16) {
    recommendations.push('Set up an Emergency Cushion goal to handle unexpected expenses without borrowing.');
  }
  if (recommendations.length === 0) {
    recommendations.push('Outstanding discipline! Maintain your current savings and budget pace to stay above 85 points.');
  }

  res.json({
    success: true,
    score: overallScore,
    monthlyChange: '+3 pts this month',
    pillars: [
      { name: 'Budget Discipline', score: budgetScore, max: 25, status: budgetScore >= 20 ? 'Optimal' : 'Needs Care' },
      { name: 'Savings Consistency', score: savingsScore, max: 25, status: savingsScore >= 20 ? 'Strong' : 'Average' },
      { name: 'Emergency Cushion', score: emergencyScore, max: 20, status: emergencyScore >= 16 ? 'Prepared' : 'Building' },
      { name: 'Expense Pacing', score: stabilityScore, max: 15, status: 'Consistent' },
      { name: 'Financial Learning Activity', score: learningScore, max: 15, status: 'Active' },
    ],
    recommendations,
  });
});
