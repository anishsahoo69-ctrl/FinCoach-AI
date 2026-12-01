import React, { useState } from 'react';
import { Plus, Wallet } from 'lucide-react';
import { Modal, Input, Button } from '../ui';
import { INCOME_CATEGORIES } from '../../utils/constants';
import api from '../../services/api';
import useToast from '../../hooks/useToast';

export const AddIncomeModal = ({ isOpen, onClose, onSuccess }) => {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('pocket_money');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [isRecurring, setIsRecurring] = useState(true);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { success: toastSuccess, error: toastError } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('Income source title is required');
      return;
    }
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setErrorMsg('Enter a valid amount greater than zero');
      return;
    }

    setErrorMsg('');
    setLoading(true);
    try {
      await api.post('/income', {
        title: title.trim(),
        amount: parsedAmount,
        category,
        date,
        isRecurring,
        description: description.trim(),
      });

      toastSuccess('Income Logged', `${title} of ₹${parsedAmount} recorded.`);
      setTitle('');
      setAmount('');
      setDescription('');
      onSuccess?.();
      onClose();
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to record income';
      setErrorMsg(msg);
      toastError('Error', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Record Income or Allowance" size="md">
      {errorMsg && (
        <div className="mb-4 p-3 rounded-xl bg-danger-light border border-danger/20 text-danger text-xs font-medium">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Income Source Title"
          placeholder="e.g. Monthly Pocket Money, Stipend, Freelance Gig"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Amount (₹)"
            type="number"
            min="1"
            step="any"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />

          <Input
            label="Date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <Input
          label="Category"
          type="select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          options={INCOME_CATEGORIES.map((c) => ({ value: c.value, label: c.label }))}
        />

        <div className="flex items-center gap-2 pt-1">
          <input
            type="checkbox"
            id="recurringIncome"
            checked={isRecurring}
            onChange={(e) => setIsRecurring(e.target.checked)}
            className="rounded border-border text-primary focus:ring-primary w-4 h-4"
          />
          <label htmlFor="recurringIncome" className="text-xs text-brand-text dark:text-dark-text cursor-pointer">
            This is recurring monthly income
          </label>
        </div>

        <Input
          label="Notes (Optional)"
          type="textarea"
          placeholder="Additional notes about this income source..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
        />

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-border-light dark:border-dark-border">
          <Button variant="ghost" size="sm" onClick={onClose} type="button">
            Cancel
          </Button>
          <Button variant="primary" size="sm" type="submit" loading={loading}>
            <Plus className="w-4 h-4 mr-1" /> Save Income
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddIncomeModal;
