import Expense from '../models/Expense.js';
import Income from '../models/Income.js';
import Budget from '../models/Budget.js';
import SavingsGoal from '../models/SavingsGoal.js';
import asyncHandler from '../utils/asyncHandler.js';

export const chatWithCoach = asyncHandler(async (req, res) => {
  const { message } = req.body || {};
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ success: false, message: 'Message is required.' });
  }

  const userId = req.user._id;
  const [expenses, incomes, budget, savingsGoals] = await Promise.all([
    Expense.find({ userId }),
    Income.find({ userId }),
    Budget.findOne({ userId }),
    SavingsGoal.find({ userId }),
  ]);

  const totalIncome = incomes.reduce((sum, item) => sum + Number(item.amount), 0) || (req.user.monthlyIncome || 5000);
  const totalExpenses = expenses.reduce((sum, item) => sum + Number(item.amount), 0);
  const monthlyBudget = budget?.monthlyBudget || totalIncome;
  const availableBalance = Math.max(totalIncome - totalExpenses, 0);

  const lowerMsg = message.toLowerCase();
  let reply = '';
  let suggestedActions = [];

  if (lowerMsg.includes('manage') || lowerMsg.includes('allocate') || lowerMsg.includes('pocket money') || lowerMsg.includes('salary')) {
    reply = `Let's organize your ₹${totalIncome} monthly funds smartly!\n\nA student-friendly plan would be:\n• ₹${Math.round(totalIncome * 0.3)} for essential food and cafeteria\n• ₹${Math.round(totalIncome * 0.15)} for travel & commute\n• ₹${Math.round(totalIncome * 0.15)} for study materials & books\n• ₹${Math.round(totalIncome * 0.1)} for entertainment & leisure\n• ₹${Math.round(totalIncome * 0.2)} for your savings goals\n• ₹${Math.round(totalIncome * 0.1)} for an emergency cushion\n\nYou currently have ₹${availableBalance} safe to spend this month.`;
    suggestedActions = ['Adjust My Budget', 'View Savings Goals'];
  } else if (lowerMsg.includes('save') || lowerMsg.includes('laptop') || lowerMsg.includes('phone') || lowerMsg.includes('goal')) {
    reply = `To hit your savings targets comfortably, automate saving ₹${Math.round(totalIncome * 0.2)} right at the start of each month before discretionary spending.\n\nTip: Cutting just ₹50 a day on small snacks saves ₹1,500 every single month!`;
    suggestedActions = ['Create Savings Goal', 'What-If Simulator'];
  } else if (lowerMsg.includes('invest') || lowerMsg.includes('mutual fund') || lowerMsg.includes('stock')) {
    reply = `For beginners and students, building a 3-month emergency cushion comes first! Once that is secure, consider broad, low-cost index mutual funds or ETFs via SIPs (Systematic Investment Plans).\n\n*Note: All investments carry market risks. FinCoach AI provides educational guidance, not formal financial advice.*`;
    suggestedActions = ['Explore Learning Center', 'What-If Simulator'];
  } else if (lowerMsg.includes('upi') || lowerMsg.includes('safe') || lowerMsg.includes('fraud')) {
    reply = `UPI Safety Golden Rule: You NEVER need to enter your UPI PIN to RECEIVE money. Entering your PIN always deducts funds from your account. Always verify the receiver's merchant name before hitting pay!`;
    suggestedActions = ['UPI Safety Lesson'];
  } else {
    reply = `Based on your current numbers, your monthly income is ₹${totalIncome}, you've spent ₹${totalExpenses}, and your safe-to-spend balance is ₹${availableBalance}.\n\nHow else can I help? You can ask about budgeting formulas, savings strategies, or how to reduce food/travel spending.`;
    suggestedActions = ['How to save ₹1,000 this month', 'Review my budget'];
  }

  res.json({
    success: true,
    reply,
    suggestedActions,
    timestamp: new Date(),
  });
});

export const scanReceipt = asyncHandler(async (req, res) => {
  const { fileName, fileContent } = req.body || {};

  // Intelligent OCR simulation that extracts structured parameters from receipt
  const sampleMerchants = ['Star Cafeteria', 'University Bookstore', 'Metro City Transit', 'Campus Grocery & Mart', 'TechZone Electronics'];
  const sampleCategories = ['food', 'study', 'travel', 'shopping', 'bills'];

  const randomIdx = Math.floor(Math.random() * sampleMerchants.length);
  const detectedMerchant = sampleMerchants[randomIdx];
  const detectedCategory = sampleCategories[randomIdx];
  const detectedAmount = Math.floor(Math.random() * 800) + 120;
  const detectedDate = new Date().toISOString().slice(0, 10);

  res.json({
    success: true,
    extractedData: {
      merchant: detectedMerchant,
      amount: detectedAmount,
      date: detectedDate,
      category: detectedCategory,
      tax: Math.round(detectedAmount * 0.05),
      confidence: 0.96,
      items: [
        { name: 'Primary Item / Order', qty: 1, price: detectedAmount },
      ],
    },
  });
});
