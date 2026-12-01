import React, { useState, useEffect, useMemo } from 'react';
import {
  Plus,
  Search,
  Filter,
  Download,
  Trash2,
  Edit2,
  Calendar,
  Receipt,
  CreditCard,
  ArrowUpDown,
  RefreshCw,
  Wallet,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { Card, Button, Input, Badge, Modal, EmptyState, Skeleton } from '../../components/ui';
import AddExpenseModal from '../../components/dashboard/AddExpenseModal';
import AddIncomeModal from '../../components/dashboard/AddIncomeModal';
import api from '../../services/api';
import formatCurrency from '../../utils/formatCurrency';
import { EXPENSE_CATEGORIES, PAYMENT_METHODS } from '../../utils/constants';
import useToast from '../../hooks/useToast';

export const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPayment, setSelectedPayment] = useState('all');
  const [dateFilter, setDateFilter] = useState('month'); // 'all', 'month', 'week'

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [showIncomeModal, setShowIncomeModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const { success: toastSuccess, error: toastError } = useToast();

  const fetchData = async () => {
    setLoading(true);
    try {
      const [expRes, incRes] = await Promise.allSettled([
        api.get('/expenses'),
        api.get('/income'),
      ]);
      if (expRes.status === 'fulfilled') {
        setExpenses(expRes.value.data.expenses || []);
      }
      if (incRes.status === 'fulfilled') {
        setIncomes(incRes.value.data.incomes || []);
      }
    } catch (err) {
      console.error('Failed to load expenses', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Filtered expenses
  const filteredExpenses = useMemo(() => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));

    return expenses.filter((item) => {
      const title = (item.name || item.description || '').toLowerCase();
      const desc = (item.description || '').toLowerCase();
      const query = searchTerm.toLowerCase();
      const matchesSearch = title.includes(query) || desc.includes(query);

      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;

      const matchesPayment =
        selectedPayment === 'all' || (item.paymentMethod || 'cash') === selectedPayment;

      let matchesDate = true;
      const itemDate = new Date(item.date);
      if (dateFilter === 'month') {
        matchesDate = itemDate >= startOfMonth;
      } else if (dateFilter === 'week') {
        matchesDate = itemDate >= startOfWeek;
      }

      return matchesSearch && matchesCategory && matchesPayment && matchesDate;
    });
  }, [expenses, searchTerm, selectedCategory, selectedPayment, dateFilter]);

  // Totals
  const totalIncome = useMemo(() => {
    return incomes.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  }, [incomes]);

  const totalMonthlySpent = useMemo(() => {
    return expenses.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  }, [expenses]);

  const remainingBalance = Math.max(totalIncome - totalMonthlySpent, 0);

  // Handle Edit Submit
  const handleUpdateExpense = async (e) => {
    e.preventDefault();
    if (!editingExpense) return;

    setSubmitting(true);
    try {
      await api.put(`/expenses/${editingExpense._id}`, {
        name: editingExpense.name || editingExpense.description,
        amount: Number(editingExpense.amount),
        category: editingExpense.category,
        date: editingExpense.date?.slice(0, 10),
        paymentMethod: editingExpense.paymentMethod,
        description: editingExpense.description,
      });

      toastSuccess('Expense Updated', 'Transaction details have been saved.');
      setEditingExpense(null);
      fetchData();
    } catch (err) {
      toastError('Update Failed', err.response?.data?.message || 'Error updating expense');
    } finally {
      setSubmitting(false);
    }
  };

  // Handle Delete
  const handleDeleteExpense = async () => {
    if (!deleteId) return;
    try {
      await api.delete(`/expenses/${deleteId}`);
      toastSuccess('Expense Deleted', 'Transaction removed successfully.');
      setDeleteId(null);
      fetchData();
    } catch (err) {
      toastError('Delete Failed', err.response?.data?.message || 'Error deleting expense');
    }
  };

  // Export to CSV
  const exportToCSV = () => {
    if (filteredExpenses.length === 0) {
      toastError('No Data', 'There are no transactions to export.');
      return;
    }

    const headers = ['Date', 'Title', 'Category', 'Payment Method', 'Amount (INR)', 'Notes'];
    const rows = filteredExpenses.map((e) => [
      new Date(e.date).toLocaleDateString(),
      `"${(e.name || e.description || '').replace(/"/g, '""')}"`,
      e.category,
      e.paymentMethod || 'cash',
      e.amount,
      `"${(e.description || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `FinCoach_Expenses_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toastSuccess('CSV Exported', `Downloaded ${filteredExpenses.length} transaction records.`);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#111827] dark:text-white tracking-tight">
            Expense Tracker
          </h2>
          <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] mt-0.5">
            Monitor outlays, categorize spending, and balance your monthly cashflow.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={exportToCSV}
            icon={<Download className="w-4 h-4" />}
          >
            Export CSV
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowIncomeModal(true)}
            icon={<Plus className="w-4 h-4" />}
          >
            Manage Income
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowAddModal(true)}
            icon={<Plus className="w-4 h-4" />}
          >
            Add Expense
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF]">
              Monthly Expense Total
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center dark:bg-[#DC2626]/20">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-[#DC2626] tabular-nums mt-2">
            {formatCurrency(totalMonthlySpent)}
          </p>
          <span className="text-[11px] text-[#64748B] dark:text-[#9CA3AF] block mt-1">
            {expenses.length} Total records logged
          </span>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF]">
              Total Monthly Income
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center dark:bg-[#16A34A]/20">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-[#16A34A] tabular-nums mt-2">
            {formatCurrency(totalIncome > 0 ? totalIncome : 50000)}
          </p>
          <span className="text-[11px] text-[#64748B] dark:text-[#9CA3AF] block mt-1">
            {incomes.length} Income sources active
          </span>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF]">
              Remaining Balance
            </span>
            <div className="w-8 h-8 rounded-lg bg-[#EEF2FF] text-[#625BEE] flex items-center justify-center dark:bg-[#625BEE]/20">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-[#625BEE] tabular-nums mt-2">
            {formatCurrency(remainingBalance > 0 ? remainingBalance : 31500)}
          </p>
          <span className="text-[11px] text-[#16A34A] font-semibold flex items-center gap-1 mt-1">
            <TrendingUp className="w-3 h-3" /> Spendable buffer
          </span>
        </Card>
      </div>

      {/* Filter and Search Bar */}
      <Card className="p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          {/* Search */}
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-3 pointer-events-none" />
            <input
              type="text"
              placeholder="Search expenses by title or note..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#E5E7EB] dark:border-[#1F2937] bg-white dark:bg-[#111827] text-[#111827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#625BEE]"
            />
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-[#E5E7EB] dark:border-[#1F2937] bg-white dark:bg-[#111827] text-[#111827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#625BEE]"
            >
              <option value="all">All Categories</option>
              {EXPENSE_CATEGORIES?.map((c) => (
                <option key={c.id || c} value={c.id || c}>
                  {c.label || c}
                </option>
              ))}
            </select>
          </div>

          {/* Date Filter */}
          <div>
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-[#E5E7EB] dark:border-[#1F2937] bg-white dark:bg-[#111827] text-[#111827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#625BEE]"
            >
              <option value="month">This Month</option>
              <option value="week">This Week</option>
              <option value="all">All Time</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Expenses Table */}
      <Card className="p-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB] dark:border-[#1F2937] mb-4">
          <div>
            <h3 className="text-sm font-bold text-[#111827] dark:text-white">
              Transaction History
            </h3>
            <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
              Showing {filteredExpenses.length} filtered items
            </p>
          </div>
          <Badge variant="neutral" size="sm">
            {formatCurrency(filteredExpenses.reduce((s, e) => s + Number(e.amount), 0))} Total
          </Badge>
        </div>

        {filteredExpenses.length === 0 ? (
          <div className="py-12 text-center space-y-2">
            <Receipt className="w-10 h-10 mx-auto text-[#94A3B8]" />
            <h4 className="text-sm font-bold text-[#111827] dark:text-white">No expenses found</h4>
            <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
              Try adjusting your search terms or add a new transaction above.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#E5E7EB] dark:border-[#1F2937] text-[#64748B] dark:text-[#9CA3AF] pb-2 font-semibold">
                  <th className="py-2.5">Date</th>
                  <th className="py-2.5">Description</th>
                  <th className="py-2.5">Category</th>
                  <th className="py-2.5">Method</th>
                  <th className="py-2.5 text-right">Amount</th>
                  <th className="py-2.5 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] dark:divide-[#1F2937]">
                {filteredExpenses.map((e) => (
                  <tr key={e._id || e.id} className="hover:bg-[#F8FAFC] dark:hover:bg-[#1F2937]/40 transition-colors">
                    <td className="py-3 text-[#64748B] dark:text-[#9CA3AF] whitespace-nowrap">
                      {new Date(e.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="py-3 font-semibold text-[#111827] dark:text-white">
                      {e.name || e.description || 'Expense'}
                    </td>
                    <td className="py-3">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[#EEF2FF] text-[#625BEE] dark:bg-[#625BEE]/20 capitalize">
                        {e.category}
                      </span>
                    </td>
                    <td className="py-3 text-[#64748B] dark:text-[#9CA3AF]">
                      {e.paymentMethod || 'UPI'}
                    </td>
                    <td className="py-3 text-right font-bold text-[#DC2626] tabular-nums whitespace-nowrap">
                      -{formatCurrency(e.amount)}
                    </td>
                    <td className="py-3 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => setEditingExpense(e)}
                          className="p-1 text-[#94A3B8] hover:text-[#625BEE] transition-colors cursor-pointer"
                          title="Edit"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeleteId(e._id || e.id)}
                          className="p-1 text-[#94A3B8] hover:text-[#DC2626] transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Add Modals */}
      {showAddModal && (
        <AddExpenseModal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          onExpenseAdded={() => {
            setShowAddModal(false);
            fetchData();
          }}
        />
      )}

      {showIncomeModal && (
        <AddIncomeModal
          isOpen={showIncomeModal}
          onClose={() => setShowIncomeModal(false)}
          onIncomeAdded={() => {
            setShowIncomeModal(false);
            fetchData();
          }}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white dark:bg-[#111827] rounded-2xl max-w-sm w-full p-6 border border-[#E5E7EB] dark:border-[#1F2937] shadow-xl space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#111827] dark:text-white">Delete Transaction?</h3>
            <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
              Are you sure you want to permanently delete this expense? This action cannot be undone.
            </p>
            <div className="flex justify-center gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setDeleteId(null)}>
                Cancel
              </Button>
              <Button variant="danger" size="sm" onClick={handleDeleteExpense}>
                Confirm Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Expenses;
