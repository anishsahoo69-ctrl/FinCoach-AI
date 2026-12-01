import React, { useState, useEffect, useMemo } from 'react';
import {
  Plus,
  Wallet,
  TrendingUp,
  Repeat,
  Trash2,
  Edit2,
  Calendar,
  CheckCircle2,
} from 'lucide-react';
import { Card, Button, Input, Badge, Modal, EmptyState, Skeleton } from '../../components/ui';
import AddIncomeModal from '../../components/dashboard/AddIncomeModal';
import api from '../../services/api';
import formatCurrency from '../../utils/formatCurrency';
import { INCOME_CATEGORIES } from '../../utils/constants';
import useToast from '../../hooks/useToast';

export const Income = () => {
  const [incomes, setIncomes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingIncome, setEditingIncome] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const { success: toastSuccess, error: toastError } = useToast();

  const fetchIncomes = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/income');
      setIncomes(data.incomes || []);
    } catch (err) {
      console.error('Failed to load incomes', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncomes();
  }, []);

  // Aggregates
  const totalInflow = useMemo(() => {
    return incomes.reduce((sum, item) => sum + Number(item.amount), 0);
  }, [incomes]);

  const recurringInflow = useMemo(() => {
    return incomes
      .filter((item) => item.isRecurring)
      .reduce((sum, item) => sum + Number(item.amount), 0);
  }, [incomes]);

  const oneTimeInflow = totalInflow - recurringInflow;

  // Handle Edit Submit
  const handleUpdateIncome = async (e) => {
    e.preventDefault();
    if (!editingIncome) return;

    setSubmitting(true);
    try {
      await api.put(`/income/${editingIncome._id}`, {
        title: editingIncome.title,
        amount: Number(editingIncome.amount),
        category: editingIncome.category,
        date: editingIncome.date?.slice(0, 10),
        isRecurring: editingIncome.isRecurring,
        description: editingIncome.description,
      });

      toastSuccess('Income Updated', 'Income stream modified successfully.');
      setEditingIncome(null);
      fetchIncomes();
    } catch (err) {
      toastError('Update Failed', err.response?.data?.message || 'Error updating income');
    } finally {
      setSubmitting(false);
    }
  };

  // Handle Delete
  const handleDeleteIncome = async () => {
    if (!deleteId) return;
    try {
      await api.delete(`/income/${deleteId}`);
      toastSuccess('Income Deleted', 'Income record deleted successfully.');
      setDeleteId(null);
      fetchIncomes();
    } catch (err) {
      toastError('Delete Failed', err.response?.data?.message || 'Error deleting income');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-brand-text dark:text-dark-text tracking-tight">
            Income & Allowances
          </h2>
          <p className="text-xs text-text-muted mt-0.5">
            Manage your monthly pocket money, salary, stipends, freelancing, and gifts
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setShowAddModal(true)}
          icon={Plus}
        >
          Add Income Source
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-medium text-text-muted">Total Recorded Inflow</p>
            <h3 className="text-xl font-bold text-emerald-600 mt-1">
              {formatCurrency(totalInflow)}
            </h3>
            <p className="text-[10px] text-text-muted mt-0.5">
              Across {incomes.length} source(s)
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
        </Card>

        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-medium text-text-muted">Monthly Recurring</p>
            <h3 className="text-xl font-bold text-primary mt-1">
              {formatCurrency(recurringInflow)}
            </h3>
            <p className="text-[10px] text-text-muted mt-0.5">Fixed allowance / salary</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-primary-light dark:bg-primary-dark/40 text-primary flex items-center justify-center">
            <Repeat className="w-5 h-5" />
          </div>
        </Card>

        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-medium text-text-muted">One-Time / Gigs</p>
            <h3 className="text-xl font-bold text-amber-500 mt-1">
              {formatCurrency(oneTimeInflow)}
            </h3>
            <p className="text-[10px] text-text-muted mt-0.5">Gifts, bonuses & awards</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center">
            <Wallet className="w-5 h-5" />
          </div>
        </Card>
      </div>

      {/* Income Records List */}
      <Card className="p-0 overflow-hidden shadow-xs">
        {loading ? (
          <div className="p-6 space-y-3">
            <Skeleton count={3} height="h-10" />
          </div>
        ) : incomes.length === 0 ? (
          <div className="p-10 text-center">
            <EmptyState
              icon={Wallet}
              title="No Income Sources Logged"
              description="Add your monthly pocket money, part-time stipend, or salary to establish your baseline budget."
              actionLabel="Add First Income"
              onAction={() => setShowAddModal(true)}
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-dark-surface-hover border-b border-border-light dark:border-dark-border text-text-muted uppercase text-[10px] tracking-wider font-semibold">
                <tr>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Source Title</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4 text-right">Amount</th>
                  <th className="py-3 px-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light dark:divide-dark-border">
                {incomes.map((item) => (
                  <tr
                    key={item._id}
                    className="hover:bg-slate-50/50 dark:hover:bg-dark-surface-hover/50 transition-colors"
                  >
                    <td className="py-3 px-4 text-text-muted whitespace-nowrap">
                      {new Date(item.date).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-brand-text dark:text-dark-text">
                        {item.title}
                      </p>
                      {item.description && (
                        <p className="text-[10px] text-text-muted truncate max-w-xs">
                          {item.description}
                        </p>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="success" size="sm" className="capitalize">
                        {item.category?.replace('_', ' ')}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      {item.isRecurring ? (
                        <Badge variant="primary" size="sm">
                          Recurring Monthly
                        </Badge>
                      ) : (
                        <span className="text-text-muted text-[11px]">One-Time</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-emerald-600 whitespace-nowrap">
                      +{formatCurrency(item.amount)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setEditingIncome(item)}
                          className="p-1.5 rounded-lg text-text-muted hover:text-primary hover:bg-slate-100 dark:hover:bg-dark-surface-hover transition-colors"
                          title="Edit Income"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteId(item._id)}
                          className="p-1.5 rounded-lg text-text-muted hover:text-danger hover:bg-danger-light dark:hover:bg-red-950/30 transition-colors"
                          title="Delete Income"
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

      {/* Add Modal */}
      <AddIncomeModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSuccess={fetchIncomes}
      />

      {/* Edit Modal */}
      {editingIncome && (
        <Modal
          isOpen={!!editingIncome}
          onClose={() => setEditingIncome(null)}
          title="Edit Income Source"
          size="md"
        >
          <form onSubmit={handleUpdateIncome} className="space-y-4">
            <Input
              label="Source Title"
              value={editingIncome.title}
              onChange={(e) =>
                setEditingIncome({ ...editingIncome, title: e.target.value })
              }
              required
            />

            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Amount (₹)"
                type="number"
                value={editingIncome.amount}
                onChange={(e) =>
                  setEditingIncome({ ...editingIncome, amount: e.target.value })
                }
                required
              />
              <Input
                label="Date"
                type="date"
                value={editingIncome.date?.slice(0, 10)}
                onChange={(e) =>
                  setEditingIncome({ ...editingIncome, date: e.target.value })
                }
                required
              />
            </div>

            <Input
              label="Category"
              type="select"
              value={editingIncome.category}
              onChange={(e) =>
                setEditingIncome({ ...editingIncome, category: e.target.value })
              }
              options={INCOME_CATEGORIES.map((c) => ({
                value: c.value,
                label: c.label,
              }))}
            />

            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="editRecurring"
                checked={editingIncome.isRecurring}
                onChange={(e) =>
                  setEditingIncome({
                    ...editingIncome,
                    isRecurring: e.target.checked,
                  })
                }
                className="rounded border-border text-primary focus:ring-primary w-4 h-4"
              />
              <label
                htmlFor="editRecurring"
                className="text-xs text-brand-text dark:text-dark-text cursor-pointer"
              >
                Recurring monthly income
              </label>
            </div>

            <Input
              label="Notes (Optional)"
              type="textarea"
              value={editingIncome.description || ''}
              onChange={(e) =>
                setEditingIncome({
                  ...editingIncome,
                  description: e.target.value,
                })
              }
              rows={2}
            />

            <div className="flex justify-end gap-3 pt-3 border-t border-border-light dark:border-dark-border">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setEditingIncome(null)}
                type="button"
              >
                Cancel
              </Button>
              <Button variant="primary" size="sm" type="submit" loading={submitting}>
                Save Changes
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <Modal
          isOpen={!!deleteId}
          onClose={() => setDeleteId(null)}
          title="Confirm Deletion"
          size="sm"
        >
          <div className="space-y-4">
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
              Are you sure you want to remove this income stream?
            </p>
            <div className="flex justify-end gap-2 pt-2 border-t border-border-light dark:border-dark-border">
              <Button variant="ghost" size="sm" onClick={() => setDeleteId(null)}>
                Cancel
              </Button>
              <Button variant="danger" size="sm" onClick={handleDeleteIncome}>
                Delete Income
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Income;
