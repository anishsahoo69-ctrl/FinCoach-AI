import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

const DEMO_EXPENSES = [
  { _id: 'e1', name: 'Campus Cafeteria Lunch', amount: 180, category: 'food', date: '2026-11-28', paymentMethod: 'UPI', description: 'Lunch with study group' },
  { _id: 'e2', name: 'Semester Data Structure Textbook', amount: 850, category: 'study', date: '2026-11-26', paymentMethod: 'Card', description: 'Reference book' },
  { _id: 'e3', name: 'Metro Monthly Pass Recharge', amount: 600, category: 'travel', date: '2026-11-25', paymentMethod: 'UPI', description: 'Commute' },
  { _id: 'e4', name: 'First Aid & Vitamin C Supplements', amount: 320, category: 'medicines', date: '2026-11-23', paymentMethod: 'Cash', description: 'Pharmacy' },
  { _id: 'e5', name: 'Weekend Movie & Snack', amount: 450, category: 'entertainment', date: '2026-11-22', paymentMethod: 'UPI', description: 'Outing' },
  { _id: 'e6', name: 'Cloud Server Student Subscription', amount: 299, category: 'study', date: '2026-11-20', paymentMethod: 'Card', description: 'Hosting' },
];

const DEMO_INCOMES = [
  { _id: 'i1', source: 'Monthly Family Pocket Money', amount: 35000, date: '2026-11-01', description: 'Allowance' },
  { _id: 'i2', source: 'Freelance UI Design Project', amount: 15000, date: '2026-11-15', description: 'Client payment' },
];

const DEMO_BUDGET = {
  monthlyBudget: 50000,
  categoryBudgets: {
    food: 12500,
    medicines: 4000,
    travel: 6000,
    study: 7500,
    emergency: 7500,
    saving: 12500,
  },
};

const DEMO_SAVINGS = [
  { _id: 's1', title: 'MacBook Air M2', targetAmount: 85000, currentAmount: 52000, targetDate: '2027-02-15', category: 'electronics' },
  { _id: 's2', title: 'Emergency Cushion Reserve', targetAmount: 30000, currentAmount: 24500, targetDate: '2026-12-31', category: 'emergency' },
  { _id: 's3', title: 'React Conf Bangalore Trip', targetAmount: 15000, currentAmount: 15000, targetDate: '2026-11-30', category: 'travel', status: 'completed' },
];

// Request interceptor — attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('fincoach_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle 401 & Demo Fallback
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isDemo = localStorage.getItem('fincoach_token') === 'demo-jwt-token';
    const url = error.config?.url || '';

    // If demo session, gracefully fallback to rich demo data instead of redirecting
    if (isDemo && error.response?.status === 401) {
      if (url.includes('/expenses')) {
        return Promise.resolve({ data: { expenses: DEMO_EXPENSES } });
      }
      if (url.includes('/income')) {
        return Promise.resolve({ data: { incomes: DEMO_INCOMES } });
      }
      if (url.includes('/budget')) {
        return Promise.resolve({ data: { budget: DEMO_BUDGET } });
      }
      if (url.includes('/savings')) {
        return Promise.resolve({ data: { goals: DEMO_SAVINGS } });
      }
      if (url.includes('/analytics/overview')) {
        return Promise.resolve({
          data: {
            summary: {
              totalIncome: 50000,
              totalExpenses: 2699,
              availableBalance: 47301,
              totalSavings: 24500,
              monthlyBudget: 50000,
              utilizationRate: 54,
            },
            monthlyTrends: [
              { month: 'Jun', income: 45000, expenses: 26000, savings: 19000 },
              { month: 'Jul', income: 48000, expenses: 27500, savings: 20500 },
              { month: 'Aug', income: 52000, expenses: 29000, savings: 23000 },
              { month: 'Sep', income: 55000, expenses: 31000, savings: 24000 },
              { month: 'Oct', income: 60000, expenses: 28000, savings: 32000 },
              { month: 'Nov', income: 65000, expenses: 28500, savings: 36500 },
            ],
            categoryBreakdown: [
              { category: 'Food & Dining', amount: 8500 },
              { category: 'Travel', amount: 4200 },
              { category: 'Study', amount: 3500 },
              { category: 'Medicines', amount: 1800 },
              { category: 'Savings', amount: 7500 },
            ],
            paymentBreakdown: [
              { method: 'UPI', amount: 18500 },
              { method: 'Cash', amount: 3500 },
              { method: 'Card', amount: 6500 },
            ],
          },
        });
      }
      if (url.includes('/analytics/health-score')) {
        return Promise.resolve({
          data: {
            score: 88,
            pillars: [
              { name: 'Budget Discipline', score: 23, max: 25, status: 'Optimal' },
              { name: 'Savings Consistency', score: 22, max: 25, status: 'Strong' },
              { name: 'Emergency Cushion', score: 18, max: 20, status: 'Prepared' },
              { name: 'Expense Pacing', score: 13, max: 15, status: 'Consistent' },
              { name: 'Financial Literacy', score: 12, max: 15, status: 'Active' },
            ],
          },
        });
      }
      if (url.includes('/ai/chat')) {
        return Promise.resolve({
          data: {
            reply: "Hello Priya! Based on your current ₹50,000 monthly income and ₹24,500 savings, your 50/30/20 budget ratio is performing in the top 10% of student accounts. You have ₹12,500 allocated for food and study this month.",
            suggestedActions: ["View Budget Planner", "Check Goals"],
          },
        });
      }
      if (url.includes('/notifications')) {
        return Promise.resolve({
          data: {
            notifications: [
              { _id: 'n1', type: 'tip', title: 'AI Insight Ready', message: 'You saved ₹650 on food this week!', read: false },
              { _id: 'n2', type: 'budget_alert', title: 'Budget On Track', message: 'You have spent 42% of your monthly budget.', read: true },
            ],
            unreadCount: 1,
          },
        });
      }
      if (url.includes('/challenges')) {
        return Promise.resolve({
          data: {
            challenges: [],
          },
        });
      }
      return Promise.resolve({ data: { success: true } });
    }

    if (error.response?.status === 401 && !isDemo) {
      localStorage.removeItem('fincoach_token');
      localStorage.removeItem('fincoach_user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
