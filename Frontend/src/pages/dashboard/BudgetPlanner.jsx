import React, { useState, useEffect, useMemo } from 'react';
import {
  PieChart as PieIcon,
  Save,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Calendar,
  RefreshCw,
  Wallet,
  TrendingDown,
  TrendingUp,
  Percent,
} from 'lucide-react';
import { Card, Button, Input, Badge, ProgressBar } from '../../components/ui';
import api from '../../services/api';
import formatCurrency from '../../utils/formatCurrency';
import useToast from '../../hooks/useToast';

// Exact categories requested by user:
// 1. Food
// 2. Medicines
// 3. Travel
// 4. Study
// 5. Emergency
// 6. Saving and Investment
const BUDGET_CATEGORIES = [
  { key: 'food', label: 'Food & Groceries', weeklyDivisor: 4.33, defaultPct: 0.25 },
  { key: 'medicines', label: 'Medicines & Health', weeklyDivisor: 4.33, defaultPct: 0.08 },
  { key: 'travel', label: 'Travel & Transport', weeklyDivisor: 4.33, defaultPct: 0.12 },
  { key: 'study', label: 'Study & Education', weeklyDivisor: 4.33, defaultPct: 0.15 },
  { key: 'emergency', label: 'Emergency Cushion', weeklyDivisor: 4.33, defaultPct: 0.15 },
  { key: 'saving', label: 'Saving & Investment', weeklyDivisor: 4.33, defaultPct: 0.25 },
];

export const BudgetPlanner = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [totalIncome, setTotalIncome] = useState(50000);
  const [categoryBudgets, setCategoryBudgets] = useState({
    food: 12500,
    medicines: 4000,
    travel: 6000,
    study: 7500,
    emergency: 7500,
    saving: 12500,
  });

  const [expenses, setExpenses] = useState([]);
  const { success: toastSuccess, error: toastError } = useToast();

  const fetchBudgetData = async () => {
    setLoading(true);
    try {
      const [budRes, expRes, incRes] = await Promise.allSettled([
        api.get('/budget'),
        api.get('/expenses'),
        api.get('/income'),
      ]);

      if (incRes.status === 'fulfilled' && incRes.value.data.incomes?.length > 0) {
        const sumInc = incRes.value.data.incomes.reduce((acc, c) => acc + Number(c.amount || 0), 0);
        if (sumInc > 0) setTotalIncome(sumInc);
      }

      if (budRes.status === 'fulfilled' && budRes.value.data.budget) {
        const b = budRes.value.data.budget;
        if (b.monthlyBudget) setTotalIncome(b.monthlyBudget);
        if (b.categoryBudgets) {
          setCategoryBudgets((prev) => ({ ...prev, ...b.categoryBudgets }));
        }
      }

      if (expRes.status === 'fulfilled') {
        setExpenses(expRes.value.data.expenses || []);
      }
    } catch (err) {
      console.error('Failed to load budget data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBudgetData();
  }, []);

  // Compute spent amount per category
  const categorySpentMap = useMemo(() => {
    const map = {};
    expenses.forEach((e) => {
      let cat = (e.category || '').toLowerCase();
      if (cat === 'savings' || cat === 'investment' || cat === 'saving') cat = 'saving';
      if (cat === 'education' || cat === 'study') cat = 'study';
      if (cat === 'healthcare' || cat === 'medicines') cat = 'medicines';
      if (cat === 'dining' || cat === 'food') cat = 'food';
      if (cat === 'transportation' || cat === 'travel') cat = 'travel';

      map[cat] = (map[cat] || 0) + Number(e.amount);
    });
    return map;
  }, [expenses]);

  const totalAllocated = useMemo(() => {
    return Object.values(categoryBudgets).reduce((sum, v) => sum + (Number(v) || 0), 0);
  }, [categoryBudgets]);

  const totalSpentAll = useMemo(() => {
    return expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  }, [expenses]);

  const remainingBalance = Math.max(totalIncome - totalAllocated, 0);
  const savingsBudgeted = (categoryBudgets.saving || 0) + (categoryBudgets.emergency || 0);
  const savingsRate = totalIncome > 0 ? Math.round((savingsBudgeted / totalIncome) * 100) : 0;
  const expenseRate = totalIncome > 0 ? Math.round(((totalAllocated - savingsBudgeted) / totalIncome) * 100) : 0;
  const budgetProgress = totalIncome > 0 ? Math.min(100, Math.round((totalSpentAll / totalIncome) * 100)) : 0;

  // Presets
  const apply503020 = () => {
    const inc = totalIncome > 0 ? totalIncome : 50000;
    setCategoryBudgets({
      food: Math.round(inc * 0.25),
      medicines: Math.round(inc * 0.05),
      travel: Math.round(inc * 0.10),
      study: Math.round(inc * 0.15),
      emergency: Math.round(inc * 0.10),
      saving: Math.round(inc * 0.20),
    });
    toastSuccess('Preset Applied', '50% Needs, 30% Wants, 20% Savings distributed.');
  };

  const handleCategoryChange = (key, val) => {
    setCategoryBudgets((prev) => ({
      ...prev,
      [key]: Number(val) || 0,
    }));
  };

  const handleSaveBudget = async () => {
    setSaving(true);
    try {
      await api.put('/budget', {
        monthlyBudget: Number(totalIncome),
        categoryBudgets,
      });
      toastSuccess('Budget Saved', 'Your weekly and monthly budget limits are synchronized.');
    } catch (err) {
      toastError('Save Failed', err.response?.data?.message || 'Error saving budget');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#111827] dark:text-white tracking-tight">
            Budget Planner
          </h2>
          <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] mt-0.5">
            Plan your weekly and monthly limits across essential and discretionary categories.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={apply503020}
            icon={<Sparkles className="w-4 h-4" />}
          >
            Apply 50/30/20 Rule
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleSaveBudget}
            loading={saving}
            icon={<Save className="w-4 h-4" />}
          >
            Save Budget Plan
          </Button>
        </div>
      </div>

      {/* Financial Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Income Input Card */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF]">
              Total Monthly Income
            </span>
            <Wallet className="w-4 h-4 text-[#625BEE]" />
          </div>
          <div className="flex items-center gap-1">
            <span className="text-xl font-bold text-[#111827] dark:text-white">₹</span>
            <input
              type="number"
              value={totalIncome}
              onChange={(e) => setTotalIncome(Number(e.target.value) || 0)}
              className="w-full text-xl font-bold text-[#111827] dark:text-white bg-transparent border-b border-[#E5E7EB] dark:border-[#1F2937] focus:border-[#625BEE] focus:outline-none tabular-nums"
            />
          </div>
          <span className="text-[11px] text-[#64748B] dark:text-[#9CA3AF] block mt-1">
            Edit anytime to recalculate ratios
          </span>
        </Card>

        {/* Unallocated / Remaining Balance */}
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF]">
              Remaining Unallocated
            </span>
            <span className={`w-2.5 h-2.5 rounded-full ${remainingBalance >= 0 ? 'bg-[#16A34A]' : 'bg-[#DC2626]'}`} />
          </div>
          <p className="text-2xl font-bold text-[#111827] dark:text-white tabular-nums mt-2">
            {formatCurrency(remainingBalance)}
          </p>
          <span className="text-[11px] text-[#64748B] dark:text-[#9CA3AF] block mt-1">
            {remainingBalance === 0 ? 'Fully allocated (100%)' : 'Buffer left for contingency'}
          </span>
        </Card>

        {/* Savings Rate */}
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF]">
              Target Savings Rate
            </span>
            <TrendingUp className="w-4 h-4 text-[#16A34A]" />
          </div>
          <p className="text-2xl font-bold text-[#16A34A] tabular-nums mt-2">
            {savingsRate}%
          </p>
          <span className="text-[11px] text-[#64748B] dark:text-[#9CA3AF] block mt-1">
            {formatCurrency(savingsBudgeted)} allocated
          </span>
        </Card>

        {/* Expense Rate */}
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF]">
              Expense Ratio
            </span>
            <TrendingDown className="w-4 h-4 text-[#F59E0B]" />
          </div>
          <p className="text-2xl font-bold text-[#111827] dark:text-white tabular-nums mt-2">
            {expenseRate}%
          </p>
          <span className="text-[11px] text-[#64748B] dark:text-[#9CA3AF] block mt-1">
            Needs & lifestyle categories
          </span>
        </Card>
      </div>

      {/* Overall Budget Progress */}
      <Card className="p-5 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[#111827] dark:text-white">
            Overall Monthly Budget Utilization
          </span>
          <span className="font-bold tabular-nums text-[#625BEE]">
            {formatCurrency(totalSpentAll)} / {formatCurrency(totalIncome)} ({budgetProgress}%)
          </span>
        </div>
        <ProgressBar value={budgetProgress} color={budgetProgress > 85 ? 'warning' : 'primary'} />
      </Card>

      {/* Professional Planning Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB] dark:border-[#1F2937] mb-4">
          <div>
            <h3 className="text-sm font-bold text-[#111827] dark:text-white">
              Category Budget Breakdown
            </h3>
            <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
              Adjust monthly budgets. Weekly targets calculate automatically.
            </p>
          </div>
          <Badge variant="primary" size="sm">
            Total: {formatCurrency(totalAllocated)}
          </Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E5E7EB] dark:border-[#1F2937] text-[#64748B] dark:text-[#9CA3AF] pb-2 font-semibold">
                <th className="py-2.5">Category</th>
                <th className="py-2.5 text-right">Weekly Allocation</th>
                <th className="py-2.5 text-right">Monthly Budget (₹)</th>
                <th className="py-2.5 text-right">Actual Spent</th>
                <th className="py-2.5 text-right">Remaining</th>
                <th className="py-2.5 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#1F2937]">
              {BUDGET_CATEGORIES.map((cat) => {
                const monthlyVal = categoryBudgets[cat.key] || 0;
                const weeklyVal = Math.round(monthlyVal / cat.weeklyDivisor);
                const spent = categorySpentMap[cat.key] || 0;
                const remaining = monthlyVal - spent;
                const pct = monthlyVal > 0 ? Math.round((spent / monthlyVal) * 100) : 0;

                const isOver = pct > 100;
                const isWarning = pct >= 80 && pct <= 100;

                return (
                  <tr key={cat.key} className="hover:bg-[#F8FAFC] dark:hover:bg-[#1F2937]/40 transition-colors">
                    <td className="py-3 font-semibold text-[#111827] dark:text-white">
                      {cat.label}
                    </td>
                    <td className="py-3 text-right tabular-nums text-[#64748B] dark:text-[#9CA3AF]">
                      {formatCurrency(weeklyVal)}/wk
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex items-center justify-end gap-1">
                        <span className="text-[#94A3B8]">₹</span>
                        <input
                          type="number"
                          value={monthlyVal}
                          onChange={(e) => handleCategoryChange(cat.key, e.target.value)}
                          className="w-24 text-right py-1 px-2 rounded-lg border border-[#E5E7EB] dark:border-[#1F2937] bg-white dark:bg-[#111827] text-xs font-bold text-[#111827] dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#625BEE]"
                        />
                      </div>
                    </td>
                    <td className="py-3 text-right tabular-nums font-semibold text-[#DC2626]">
                      {formatCurrency(spent)}
                    </td>
                    <td className="py-3 text-right tabular-nums font-semibold text-[#16A34A]">
                      {formatCurrency(remaining)}
                    </td>
                    <td className="py-3 text-center">
                      <Badge
                        variant={isOver ? 'danger' : isWarning ? 'warning' : 'success'}
                        size="sm"
                        dot
                      >
                        {isOver ? 'Over Budget' : isWarning ? '80% Spent' : `${pct}% Used`}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default BudgetPlanner;
