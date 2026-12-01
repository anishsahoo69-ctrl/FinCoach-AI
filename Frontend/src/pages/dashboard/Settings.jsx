import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Moon, Sun, Bell, DollarSign, ShieldAlert, CheckCircle, Save, Download, Trash2, Smartphone } from 'lucide-react';
import { Card, Button, Input, Badge } from '../../components/ui';
import { toggleDarkMode, setDarkMode } from '../../store/uiSlice';
import api from '../../services/api';

export default function Settings() {
  const dispatch = useDispatch();
  const { darkMode } = useSelector((state) => state.ui);
  const { user } = useSelector((state) => state.auth);

  const [currency, setCurrency] = useState(user?.currency || 'INR');
  const [notifications, setNotifications] = useState({
    budgetAlerts: user?.notificationPreferences?.budgetAlerts ?? true,
    savingsReminders: user?.notificationPreferences?.savingsReminders ?? true,
    weeklyReports: user?.notificationPreferences?.weeklyReports ?? false,
    threshold: user?.notificationPreferences?.threshold ?? 80,
  });

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');

  const handleToggleNotification = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = async () => {
    setSaving(true);
    setSuccess('');
    try {
      await api.put('/users/profile', {
        currency,
        darkMode,
        notificationPreferences: notifications,
      });
      setSuccess('Settings updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-brand-text dark:text-dark-text">Preferences & Settings</h1>
        <p className="text-sm text-text-secondary dark:text-dark-text-secondary mt-1">
          Customize your FinCoach experience, notification thresholds, and security preferences.
        </p>
      </div>

      {success && (
        <div className="p-4 bg-success/10 border border-success/30 rounded-xl text-success text-sm flex items-center gap-2">
          <CheckCircle className="w-5 h-5 flex-shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {/* Appearance & Theme */}
      <Card className="p-6 space-y-4">
        <h2 className="font-semibold text-brand-text dark:text-dark-text flex items-center gap-2">
          {darkMode ? <Moon className="w-5 h-5 text-primary" /> : <Sun className="w-5 h-5 text-warning" />}
          Display & Appearance
        </h2>
        <div className="flex items-center justify-between py-2 border-t border-border dark:border-dark-border">
          <div>
            <p className="text-sm font-medium text-brand-text dark:text-dark-text">Dark Mode</p>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
              Reduce eye strain and conserve battery with high-contrast dark theme.
            </p>
          </div>
          <button
            onClick={() => dispatch(toggleDarkMode())}
            className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ease-in-out ${
              darkMode ? 'bg-primary justify-end' : 'bg-surface-secondary dark:bg-dark-surface-secondary justify-start'
            }`}
          >
            <div className="bg-white w-4 h-4 rounded-full shadow-md transform transition-transform" />
          </button>
        </div>

        <div className="flex items-center justify-between py-2 border-t border-border dark:border-dark-border">
          <div>
            <p className="text-sm font-medium text-brand-text dark:text-dark-text">Primary Currency</p>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
              Set the default currency formatting used throughout charts and tables.
            </p>
          </div>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-border dark:border-dark-border bg-surface dark:bg-dark-surface text-brand-text dark:text-dark-text text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="INR">₹ INR (Indian Rupee)</option>
            <option value="USD">$ USD (US Dollar)</option>
            <option value="EUR">€ EUR (Euro)</option>
            <option value="GBP">£ GBP (British Pound)</option>
          </select>
        </div>
      </Card>

      {/* Notification Preferences */}
      <Card className="p-6 space-y-4">
        <h2 className="font-semibold text-brand-text dark:text-dark-text flex items-center gap-2">
          <Bell className="w-5 h-5 text-primary" />
          Notification Preferences
        </h2>

        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-t border-border dark:border-dark-border">
            <div>
              <p className="text-sm font-medium text-brand-text dark:text-dark-text">Budget Limit Alerts</p>
              <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
                Receive proactive warnings when category spending crosses your threshold.
              </p>
            </div>
            <input
              type="checkbox"
              checked={notifications.budgetAlerts}
              onChange={() => handleToggleNotification('budgetAlerts')}
              className="w-4 h-4 text-primary rounded accent-primary cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between py-2 border-t border-border dark:border-dark-border">
            <div>
              <p className="text-sm font-medium text-brand-text dark:text-dark-text">Alert Threshold Level</p>
              <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
                Notify me when spending reaches this percentage of budget.
              </p>
            </div>
            <select
              value={notifications.threshold}
              onChange={(e) => setNotifications((prev) => ({ ...prev, threshold: Number(e.target.value) }))}
              className="px-3 py-1.5 rounded-lg border border-border dark:border-dark-border bg-surface dark:bg-dark-surface text-brand-text dark:text-dark-text text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="50">50% of budget</option>
              <option value="80">80% of budget (Recommended)</option>
              <option value="100">100% of budget (Strict)</option>
            </select>
          </div>

          <div className="flex items-center justify-between py-2 border-t border-border dark:border-dark-border">
            <div>
              <p className="text-sm font-medium text-brand-text dark:text-dark-text">Savings Goals Reminders</p>
              <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
                Bi-weekly prompts to contribute toward target milestones.
              </p>
            </div>
            <input
              type="checkbox"
              checked={notifications.savingsReminders}
              onChange={() => handleToggleNotification('savingsReminders')}
              className="w-4 h-4 text-primary rounded accent-primary cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between py-2 border-t border-border dark:border-dark-border">
            <div>
              <p className="text-sm font-medium text-brand-text dark:text-dark-text">Weekly Financial Digest</p>
              <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
                Receive an AI-curated summary of weekly cashflow and saving streak.
              </p>
            </div>
            <input
              type="checkbox"
              checked={notifications.weeklyReports}
              onChange={() => handleToggleNotification('weeklyReports')}
              className="w-4 h-4 text-primary rounded accent-primary cursor-pointer"
            />
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <Button onClick={handleSave} loading={saving} icon={<Save className="w-4 h-4" />}>
            Save Preferences
          </Button>
        </div>
      </Card>

      {/* Data & Privacy */}
      <Card className="p-6 space-y-4">
        <h2 className="font-semibold text-brand-text dark:text-dark-text flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-warning" />
          Data & Privacy
        </h2>

        <div className="flex items-center justify-between py-2 border-t border-border dark:border-dark-border">
          <div>
            <p className="text-sm font-medium text-brand-text dark:text-dark-text">Export Financial Record</p>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
              Download your complete transaction history, budgets, and savings records as JSON/CSV.
            </p>
          </div>
          <Button variant="outline" size="sm" icon={<Download className="w-4 h-4" />}>
            Export All Data
          </Button>
        </div>

        <div className="flex items-center justify-between py-2 border-t border-border dark:border-dark-border">
          <div>
            <p className="text-sm font-medium text-danger">Reset Financial Account</p>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
              Clear all expenses, incomes, and budgets while preserving login credentials.
            </p>
          </div>
          <Button variant="danger" size="sm" icon={<Trash2 className="w-4 h-4" />}>
            Reset Transactions
          </Button>
        </div>
      </Card>
    </div>
  );
}
