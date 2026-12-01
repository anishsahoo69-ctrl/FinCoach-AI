import React, { useState, useEffect } from 'react';
import {
  Target,
  Plus,
  TrendingUp,
  Award,
  Calendar,
  CheckCircle2,
  Trash2,
  Edit2,
  Sparkles,
  ArrowRight,
  Clock,
  History,
  ShieldCheck,
} from 'lucide-react';
import { Card, Button, Input, Badge, ProgressBar, Modal, EmptyState, Skeleton } from '../../components/ui';
import api from '../../services/api';
import formatCurrency from '../../utils/formatCurrency';
import useToast from '../../hooks/useToast';

const GOAL_CATEGORIES = [
  { value: 'electronics', label: 'Laptop & Electronics' },
  { value: 'education', label: 'College & Courses' },
  { value: 'travel', label: 'Travel & Trips' },
  { value: 'emergency', label: 'Emergency Fund' },
  { value: 'personal', label: 'Personal Milestone' },
  { value: 'investment', label: 'Investments' },
  { value: 'other', label: 'Other Goal' },
];

export const SavingsGoals = () => {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [contributeGoal, setContributeGoal] = useState(null);
  const [contributionAmount, setContributionAmount] = useState('');
  const [contributionNote, setContributionNote] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const [historyGoal, setHistoryGoal] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [newTitle, setNewTitle] = useState('');
  const [newTargetAmount, setNewTargetAmount] = useState('');
  const [newInitialDeposit, setNewInitialDeposit] = useState('');
  const [newTargetDate, setNewTargetDate] = useState('');
  const [newCategory, setNewCategory] = useState('electronics');

  const { success: toastSuccess, error: toastError } = useToast();

  const fetchGoals = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/savings');
      setGoals(data.goals || []);
    } catch (err) {
      console.error('Failed to load goals', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  // Aggregates
  const totalTarget = goals.reduce((sum, g) => sum + (Number(g.targetAmount) || 0), 0);
  const totalSaved = goals.reduce((sum, g) => sum + (Number(g.currentAmount) || 0), 0);
  const totalCompleted = goals.filter((g) => g.status === 'completed' || g.currentAmount >= g.targetAmount).length;

  // Handle Create Goal
  const handleCreateGoal = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const target = parseFloat(newTargetAmount);
    if (isNaN(target) || target <= 0) return;

    setSubmitting(true);
    try {
      await api.post('/savings', {
        title: newTitle.trim(),
        targetAmount: target,
        currentAmount: parseFloat(newInitialDeposit) || 0,
        targetDate: newTargetDate || undefined,
        category: newCategory,
      });

      toastSuccess('Goal Created', 'Your savings milestone has been established.');
      setShowCreateModal(false);
      setNewTitle('');
      setNewTargetAmount('');
      setNewInitialDeposit('');
      setNewTargetDate('');
      fetchGoals();
    } catch (err) {
      toastError('Creation Failed', err.response?.data?.message || 'Error creating goal');
    } finally {
      setSubmitting(false);
    }
  };

  // Handle Contribution
  const handleContribute = async (e) => {
    e.preventDefault();
    if (!contributeGoal) return;
    const amt = parseFloat(contributionAmount);
    if (isNaN(amt) || amt <= 0) return;

    setSubmitting(true);
    try {
      await api.post(`/savings/${contributeGoal._id}/contribute`, {
        amount: amt,
        note: contributionNote.trim() || 'Manual deposit',
      });

      toastSuccess('Contribution Added', `Added ${formatCurrency(amt)} toward ${contributeGoal.title}`);
      setContributeGoal(null);
      setContributionAmount('');
      setContributionNote('');
      fetchGoals();
    } catch (err) {
      toastError('Deposit Failed', err.response?.data?.message || 'Error recording contribution');
    } finally {
      setSubmitting(false);
    }
  };

  // Handle Delete
  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await api.delete(`/savings/${deleteId}`);
      toastSuccess('Goal Deleted', 'Savings goal removed.');
      setDeleteId(null);
      fetchGoals();
    } catch (err) {
      toastError('Delete Failed', err.response?.data?.message || 'Error deleting goal');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#111827] dark:text-white tracking-tight">
            Financial & Savings Goals
          </h2>
          <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] mt-0.5">
            Set milestone targets for gadgets, tuition, emergency reserves, and track visual progress.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setShowCreateModal(true)}
          icon={<Plus className="w-4 h-4" />}
        >
          Create New Goal
        </Button>
      </div>

      {/* KPI Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5">
          <span className="text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF]">
            Total Accumulated Savings
          </span>
          <p className="text-2xl font-bold text-[#16A34A] tabular-nums mt-1">
            {formatCurrency(totalSaved)}
          </p>
          <span className="text-[11px] text-[#64748B] dark:text-[#9CA3AF] block mt-1">
            Across {goals.length} active goals
          </span>
        </Card>

        <Card className="p-5">
          <span className="text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF]">
            Combined Target Milestone
          </span>
          <p className="text-2xl font-bold text-[#625BEE] tabular-nums mt-1">
            {formatCurrency(totalTarget)}
          </p>
          <span className="text-[11px] text-[#64748B] dark:text-[#9CA3AF] block mt-1">
            {totalTarget > 0 ? Math.round((totalSaved / totalTarget) * 100) : 0}% Target progress
          </span>
        </Card>

        <Card className="p-5">
          <span className="text-xs font-semibold text-[#64748B] dark:text-[#9CA3AF]">
            Completed Milestones
          </span>
          <p className="text-2xl font-bold text-[#111827] dark:text-white tabular-nums mt-1">
            {totalCompleted} <span className="text-xs text-[#64748B] dark:text-[#9CA3AF]">/ {goals.length} Goals</span>
          </p>
          <span className="text-[11px] text-[#16A34A] font-semibold flex items-center gap-1 mt-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> 100% Funded
          </span>
        </Card>
      </div>

      {/* Goals Grid */}
      {goals.length === 0 ? (
        <Card className="p-12 text-center space-y-3">
          <Target className="w-10 h-10 mx-auto text-[#94A3B8]" />
          <h3 className="text-base font-bold text-[#111827] dark:text-white">
            No Savings Goals Established
          </h3>
          <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] max-w-sm mx-auto">
            Create your first milestone like saving for a laptop, course fees, or an emergency buffer.
          </p>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowCreateModal(true)}
            icon={<Plus className="w-4 h-4" />}
          >
            Create First Goal
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {goals.map((g) => {
            const pct = Math.min(Math.round((g.currentAmount / g.targetAmount) * 100), 100);
            const remaining = Math.max(g.targetAmount - g.currentAmount, 0);
            const isFinished = pct >= 100;

            return (
              <Card key={g._id} className="p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant={isFinished ? 'success' : 'primary'} size="sm">
                      {isFinished ? 'Goal Achieved' : g.category}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setHistoryGoal(g)}
                        className="p-1 text-[#94A3B8] hover:text-[#625BEE] cursor-pointer"
                        title="Contribution History"
                      >
                        <History className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setDeleteId(g._id)}
                        className="p-1 text-[#94A3B8] hover:text-[#DC2626] cursor-pointer"
                        title="Delete Goal"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-[#111827] dark:text-white mb-1">
                    {g.title}
                  </h3>

                  {g.targetDate && (
                    <p className="text-[11px] text-[#64748B] dark:text-[#9CA3AF] flex items-center gap-1 mb-3">
                      <Clock className="w-3 h-3 text-[#94A3B8]" />
                      Target Date: {new Date(g.targetDate).toLocaleDateString()}
                    </p>
                  )}

                  <div className="space-y-1.5 my-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-[#16A34A] tabular-nums">
                        {formatCurrency(g.currentAmount)}
                      </span>
                      <span className="text-[#64748B] dark:text-[#9CA3AF] tabular-nums">
                        of {formatCurrency(g.targetAmount)} ({pct}%)
                      </span>
                    </div>
                    <ProgressBar value={pct} color={isFinished ? 'success' : 'primary'} />
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#1F2937]/50 border border-[#E5E7EB] dark:border-[#1F2937] text-[11px] text-[#64748B] dark:text-[#9CA3AF]">
                    {isFinished ? (
                      <span className="text-[#16A34A] font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Milestone reached! Congratulations.
                      </span>
                    ) : (
                      <span>{formatCurrency(remaining)} remaining to complete target</span>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5E7EB] dark:border-[#1F2937] mt-4">
                  <Button
                    variant={isFinished ? 'outline' : 'primary'}
                    size="sm"
                    fullWidth
                    disabled={isFinished}
                    onClick={() => setContributeGoal(g)}
                    icon={<Plus className="w-3.5 h-3.5" />}
                  >
                    {isFinished ? 'Goal Complete' : 'Add Deposit'}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white dark:bg-[#111827] rounded-2xl max-w-md w-full p-6 border border-[#E5E7EB] dark:border-[#1F2937] shadow-xl space-y-4">
            <h3 className="text-base font-bold text-[#111827] dark:text-white">
              Create New Savings Goal
            </h3>

            <form onSubmit={handleCreateGoal} className="space-y-3">
              <Input
                label="Goal Title"
                placeholder="e.g. MacBook Air M2"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
              />

              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Target Amount (₹)"
                  type="number"
                  placeholder="85000"
                  value={newTargetAmount}
                  onChange={(e) => setNewTargetAmount(e.target.value)}
                  required
                />
                <Input
                  label="Initial Deposit (₹)"
                  type="number"
                  placeholder="5000"
                  value={newInitialDeposit}
                  onChange={(e) => setNewInitialDeposit(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Target Deadline"
                  type="date"
                  value={newTargetDate}
                  onChange={(e) => setNewTargetDate(e.target.value)}
                />
                <div>
                  <label className="block text-xs font-semibold text-[#111827] dark:text-white mb-1.5">
                    Category
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#E5E7EB] dark:border-[#1F2937] bg-white dark:bg-[#111827] text-[#111827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#625BEE]"
                  >
                    {GOAL_CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value}>{c.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <Button variant="outline" size="sm" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm" loading={submitting}>
                  Create Goal
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Deposit Contribution Modal */}
      {contributeGoal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white dark:bg-[#111827] rounded-2xl max-w-sm w-full p-6 border border-[#E5E7EB] dark:border-[#1F2937] shadow-xl space-y-4">
            <h3 className="text-base font-bold text-[#111827] dark:text-white">
              Contribute to {contributeGoal.title}
            </h3>

            <form onSubmit={handleContribute} className="space-y-3">
              <Input
                label="Deposit Amount (₹)"
                type="number"
                placeholder="1000"
                value={contributionAmount}
                onChange={(e) => setContributionAmount(e.target.value)}
                required
              />

              <Input
                label="Note (Optional)"
                placeholder="e.g. Diwali gift money"
                value={contributionNote}
                onChange={(e) => setContributionNote(e.target.value)}
              />

              <div className="pt-2 flex justify-end gap-2">
                <Button variant="outline" size="sm" onClick={() => setContributeGoal(null)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm" loading={submitting}>
                  Confirm Deposit
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white dark:bg-[#111827] rounded-2xl max-w-sm w-full p-6 border border-[#E5E7EB] dark:border-[#1F2937] shadow-xl space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#111827] dark:text-white">Delete Savings Goal?</h3>
            <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
              Are you sure you want to remove this milestone? Any accumulated savings record will be unlinked.
            </p>
            <div className="flex justify-center gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setDeleteId(null)}>
                Cancel
              </Button>
              <Button variant="danger" size="sm" onClick={handleDelete}>
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SavingsGoals;
