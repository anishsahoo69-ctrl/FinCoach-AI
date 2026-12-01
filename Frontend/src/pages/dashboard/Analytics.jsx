import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Award,
  Download,
  Printer,
  Calendar,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  PieChart as PieIcon,
  RefreshCw,
  Wallet,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Card, Button, Badge, ProgressBar } from '../../components/ui';
import api from '../../services/api';
import formatCurrency from '../../utils/formatCurrency';
import useToast from '../../hooks/useToast';

const FINTECH_COLORS = ['#625BEE', '#16A34A', '#F59E0B', '#817CF3', '#DC2626', '#06B6D4', '#8B5CF6'];

export const Analytics = () => {
  const [loading, setLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState(null);
  const [healthScoreData, setHealthScoreData] = useState(null);

  const { success: toastSuccess, error: toastError } = useToast();

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const [anRes, hsRes] = await Promise.allSettled([
        api.get('/analytics/overview'),
        api.get('/analytics/health-score'),
      ]);

      if (anRes.status === 'fulfilled') {
        setAnalyticsData(anRes.value.data);
      }
      if (hsRes.status === 'fulfilled') {
        setHealthScoreData(hsRes.value.data);
      }
    } catch (err) {
      console.error('Failed to load analytics', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const handlePrintReport = () => {
    window.print();
  };

  const handleExportCSV = () => {
    if (!analyticsData) return;
    const rows = [
      ['Metric', 'Value'],
      ['Total Income', summary.totalIncome],
      ['Total Expenses', summary.totalExpenses],
      ['Available Balance', summary.availableBalance],
      ['Total Savings', summary.totalSavings],
      ['Monthly Budget', summary.monthlyBudget],
      ['Budget Utilization Rate', `${summary.utilizationRate}%`],
      ['Financial Health Score', `${healthScore} / 100`],
    ];

    const csvContent = 'data:text/csv;charset=utf-8,' + rows.map((r) => r.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `FinCoach_Analytics_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toastSuccess('Report Exported', 'Financial summary downloaded as CSV.');
  };

  const summary = analyticsData?.summary || {
    totalIncome: 65000,
    totalExpenses: 28500,
    availableBalance: 36500,
    totalSavings: 24500,
    monthlyBudget: 50000,
    utilizationRate: 57,
  };

  const monthlyTrends = analyticsData?.monthlyTrends || [
    { month: 'Jun', income: 45000, expenses: 26000, savings: 19000 },
    { month: 'Jul', income: 48000, expenses: 27500, savings: 20500 },
    { month: 'Aug', income: 52000, expenses: 29000, savings: 23000 },
    { month: 'Sep', income: 55000, expenses: 31000, savings: 24000 },
    { month: 'Oct', income: 60000, expenses: 28000, savings: 32000 },
    { month: 'Nov', income: 65000, expenses: 28500, savings: 36500 },
  ];

  const weeklySpending = [
    { week: 'Week 1', spent: 6200, budget: 8000 },
    { week: 'Week 2', spent: 7800, budget: 8000 },
    { week: 'Week 3', spent: 8900, budget: 8000 },
    { week: 'Week 4', spent: 5600, budget: 8000 },
  ];

  const categoryBreakdown = (analyticsData?.categoryBreakdown?.length > 0
    ? analyticsData.categoryBreakdown
    : [
        { category: 'Food & Dining', amount: 8500 },
        { category: 'Travel', amount: 4200 },
        { category: 'Study', amount: 3500 },
        { category: 'Medicines', amount: 1800 },
        { category: 'Savings & SIP', amount: 7500 },
        { category: 'Emergency', amount: 3000 },
      ]
  ).map((c, i) => ({
    name: c.category || c.name,
    amount: c.amount || c.value,
    color: FINTECH_COLORS[i % FINTECH_COLORS.length],
  }));

  const healthScore = healthScoreData?.score || 88;
  const pillars = healthScoreData?.pillars || [
    { name: 'Budget Discipline', score: 23, max: 25, status: 'Optimal' },
    { name: 'Savings Consistency', score: 22, max: 25, status: 'Strong' },
    { name: 'Emergency Cushion', score: 18, max: 20, status: 'Prepared' },
    { name: 'Expense Pacing', score: 13, max: 15, status: 'Consistent' },
    { name: 'Financial Literacy', score: 12, max: 15, status: 'Active' },
  ];

  return (
    <div className="space-y-6 print:p-0">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 print:hidden">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#111827] dark:text-white tracking-tight">
            Financial Analytics
          </h2>
          <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] mt-0.5">
            Cashflow telemetry, historical trends, savings growth, and 100-point Health Score.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrintReport}
            icon={<Printer className="w-4 h-4" />}
          >
            Print PDF
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleExportCSV}
            icon={<Download className="w-4 h-4" />}
          >
            Export Summary
          </Button>
        </div>
      </div>

      {/* 1. FINANCIAL SUMMARY KPIS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5">
          <span className="text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF]">
            Total Inflow
          </span>
          <p className="text-2xl font-bold text-[#111827] dark:text-white tabular-nums mt-1">
            {formatCurrency(summary.totalIncome)}
          </p>
          <span className="text-[11px] text-[#16A34A] font-semibold flex items-center gap-1 mt-1">
            <TrendingUp className="w-3 h-3" /> Inflow on schedule
          </span>
        </Card>

        <Card className="p-5">
          <span className="text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF]">
            Total Outflow
          </span>
          <p className="text-2xl font-bold text-[#DC2626] tabular-nums mt-1">
            {formatCurrency(summary.totalExpenses)}
          </p>
          <span className="text-[11px] text-[#64748B] dark:text-[#9CA3AF] block mt-1">
            {summary.utilizationRate}% of budget ceiling
          </span>
        </Card>

        <Card className="p-5">
          <span className="text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF]">
            Net Capital Saved
          </span>
          <p className="text-2xl font-bold text-[#625BEE] tabular-nums mt-1">
            {formatCurrency(summary.totalSavings)}
          </p>
          <span className="text-[11px] text-[#16A34A] font-semibold flex items-center gap-1 mt-1">
            <TrendingUp className="w-3 h-3" /> +38% MoM growth
          </span>
        </Card>

        <Card className="p-5">
          <span className="text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF]">
            Financial Health Score
          </span>
          <p className="text-2xl font-bold text-[#16A34A] tabular-nums mt-1">
            {healthScore} <span className="text-xs text-[#64748B] dark:text-[#9CA3AF]">/ 100</span>
          </p>
          <span className="text-[11px] text-[#16A34A] font-semibold block mt-1">
            Tier: FinCoach Pro
          </span>
        </Card>
      </div>

      {/* 2. CHARTS ROW: Income vs Expenses & Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Income vs Expenses 6-Month Area Chart */}
        <Card className="lg:col-span-7 p-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB] dark:border-[#1F2937] mb-4">
            <div>
              <h3 className="text-sm font-bold text-[#111827] dark:text-white">
                Income vs Expenses (6-Month Trend)
              </h3>
              <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
                Net income growth plotted against monthly spending
              </p>
            </div>
            <Badge variant="primary" size="sm">Trend</Badge>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorInc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#625BEE" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#625BEE" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#DC2626" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#DC2626" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="month" fontSize={11} stroke="#94A3B8" />
                <YAxis fontSize={11} stroke="#94A3B8" tickFormatter={(v) => `₹${v/1000}k`} />
                <Tooltip
                  formatter={(val) => [formatCurrency(val), '']}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E5E7EB',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="income" name="Income" stroke="#625BEE" fill="url(#colorInc)" strokeWidth={2} />
                <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#DC2626" fill="url(#colorExp)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Category Breakdown Donut */}
        <Card className="lg:col-span-5 p-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB] dark:border-[#1F2937] mb-4">
            <div>
              <h3 className="text-sm font-bold text-[#111827] dark:text-white">
                Category Breakdown
              </h3>
              <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
                Distribution of outflows this billing cycle
              </p>
            </div>
            <Badge variant="neutral" size="sm">By Category</Badge>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={3}
                  dataKey="amount"
                >
                  {categoryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val) => [formatCurrency(val), 'Spent']}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E5E7EB',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '5px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* 3. CHARTS ROW: Weekly Spending & Savings Growth */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weekly Spending Bar Chart */}
        <Card className="lg:col-span-6 p-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB] dark:border-[#1F2937] mb-4">
            <div>
              <h3 className="text-sm font-bold text-[#111827] dark:text-white">
                Weekly Spending Pace
              </h3>
              <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
                Actual expense against weekly budget limit
              </p>
            </div>
            <Badge variant="neutral" size="sm">Current Month</Badge>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklySpending} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="week" fontSize={11} stroke="#94A3B8" />
                <YAxis fontSize={11} stroke="#94A3B8" tickFormatter={(v) => `₹${v/1000}k`} />
                <Tooltip
                  formatter={(val) => [formatCurrency(val), '']}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E5E7EB',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="spent" name="Spent" fill="#625BEE" radius={[6, 6, 0, 0]} />
                <Bar dataKey="budget" name="Budget Limit" fill="#E5E7EB" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Savings Growth Curve */}
        <Card className="lg:col-span-6 p-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB] dark:border-[#1F2937] mb-4">
            <div>
              <h3 className="text-sm font-bold text-[#111827] dark:text-white">
                Savings Growth Trajectory
              </h3>
              <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
                Cumulative net liquid wealth reserved over time
              </p>
            </div>
            <Badge variant="success" size="sm">Compounding</Badge>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSav" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16A34A" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#16A34A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="month" fontSize={11} stroke="#94A3B8" />
                <YAxis fontSize={11} stroke="#94A3B8" tickFormatter={(v) => `₹${v/1000}k`} />
                <Tooltip
                  formatter={(val) => [formatCurrency(val), 'Saved']}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E5E7EB',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="savings" name="Net Savings" stroke="#16A34A" fill="url(#colorSav)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* 4. FINANCIAL HEALTH SCORE BREAKDOWN */}
      <Card className="p-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB] dark:border-[#1F2937] mb-4">
          <div>
            <h3 className="text-sm font-bold text-[#111827] dark:text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-[#F59E0B]" />
              Financial Health Pillars (100-Point Model)
            </h3>
            <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
              Automated score evaluating budgeting habits, savings rates, and emergency cushions
            </p>
          </div>
          <Badge variant="success" size="sm">Excellent Standing</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {pillars.map((p) => {
            const pct = Math.round((p.score / p.max) * 100);
            return (
              <div key={p.name} className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#1F2937]/50 border border-[#E5E7EB] dark:border-[#1F2937] space-y-2">
                <span className="text-[11px] font-semibold text-[#64748B] dark:text-[#9CA3AF] block truncate">
                  {p.name}
                </span>
                <div className="flex items-baseline justify-between">
                  <span className="text-lg font-bold text-[#111827] dark:text-white tabular-nums">
                    {p.score}
                  </span>
                  <span className="text-[10px] text-[#94A3B8]">/ {p.max} pts</span>
                </div>
                <ProgressBar value={pct} color={pct >= 80 ? 'success' : 'primary'} />
                <span className="text-[10px] font-semibold text-[#16A34A] block">
                  {p.status}
                </span>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

export default Analytics;
