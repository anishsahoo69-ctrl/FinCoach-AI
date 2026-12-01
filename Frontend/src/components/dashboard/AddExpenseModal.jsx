import React, { useState } from 'react';
import { Plus, Receipt } from 'lucide-react';
import { Modal, Input, Button } from '../ui';
import { EXPENSE_CATEGORIES, PAYMENT_METHODS } from '../../utils/constants';
import api from '../../services/api';
import useToast from '../../hooks/useToast';

export const AddExpenseModal = ({ isOpen, onClose, onSuccess }) => {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('food');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { success: toastSuccess, error: toastError } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Expense title is required');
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
      await api.post('/expenses', {
        name: name.trim(),
        amount: parsedAmount,
        category,
        date,
        paymentMethod,
        description: description.trim(),
      });

      toastSuccess('Expense Recorded', `${name} of ₹${parsedAmount} logged.`);
      setName('');
      setAmount('');
      setDescription('');
      onSuccess?.();
      onClose();
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to save expense';
      setErrorMsg(msg);
      toastError('Error', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Log New Expense" size="md">
      {errorMsg && (
        <div className="mb-4 p-3 rounded-xl bg-danger-light border border-danger/20 text-danger text-xs font-medium">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Expense Title"
          placeholder="e.g. Lunch at Cafeteria, Bus Ticket, Notebook"
          value={name}
          onChange={(e) => setName(e.target.value)}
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Category"
            type="select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={EXPENSE_CATEGORIES.map((c) => ({ value: c.value, label: c.label }))}
          />

          <Input
            label="Payment Method"
            type="select"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            options={PAYMENT_METHODS}
          />
        </div>

        <Input
          label="Note / Description (Optional)"
          type="textarea"
          placeholder="Add details, store name, or who shared the bill..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
        />

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-border-light dark:border-dark-border">
          <Button variant="ghost" size="sm" onClick={onClose} type="button">
            Cancel
          </Button>
          <Button variant="primary" size="sm" type="submit" loading={loading}>
            <Plus className="w-4 h-4 mr-1" /> Add Expense
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddExpenseModal;
