import React, { useState, useRef, useCallback } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle, Loader2, Camera, X, Save, Edit3 } from 'lucide-react';
import { Card, Button, Input, Badge } from '../../components/ui';
import api from '../../services/api';

const CATEGORIES = [
  'Food & Dining', 'Transportation', 'Shopping', 'Entertainment',
  'Education', 'Healthcare', 'Utilities', 'Housing', 'Personal Care', 'Savings', 'Other'
];

const PAYMENT_METHODS = ['UPI', 'Cash', 'Credit Card', 'Debit Card', 'Net Banking', 'Wallet'];

const confidenceColor = (score) => {
  if (score >= 0.85) return 'success';
  if (score >= 0.6) return 'warning';
  return 'danger';
};

export default function BillScanner() {
  const [dragOver, setDragOver] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState(null);
  const [preview, setPreview] = useState(null);
  const [form, setForm] = useState({});
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef();

  const handleFile = useCallback(async (file) => {
    if (!file) return;
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!allowed.includes(file.type)) {
      setError('Please upload a JPG, PNG, WEBP, or PDF file.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be under 10 MB.');
      return;
    }

    setError('');
    setSaved(false);
    setScanned(null);

    // Generate preview for images
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target.result);
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }

    setScanning(true);
    try {
      const fd = new FormData();
      fd.append('receipt', file);
      const { data } = await api.post('/ai/scan', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const extracted = data.extracted || {};
      setScanned(extracted);
      setForm({
        merchant: extracted.merchant || '',
        amount: extracted.amount || '',
        date: extracted.date || new Date().toISOString().split('T')[0],
        category: extracted.category || 'Other',
        paymentMethod: extracted.paymentMethod || 'UPI',
        description: extracted.description || '',
        confidence: extracted.confidence || 0,
      });
      setEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Scan failed. Please try again.');
    } finally {
      setScanning(false);
    }
  }, []);

  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const handleSave = async () => {
    if (!form.amount || isNaN(Number(form.amount))) {
      setError('Please enter a valid amount.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await api.post('/expenses', {
        amount: Number(form.amount),
        category: form.category,
        description: form.description || `Receipt: ${form.merchant}`,
        date: form.date,
        paymentMethod: form.paymentMethod,
      });
      setSaved(true);
      setScanned(null);
      setPreview(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save expense.');
    } finally {
      setSaving(false);
    }
  };

  const reset = () => {
    setScanned(null);
    setPreview(null);
    setForm({});
    setError('');
    setSaved(false);
    setEditing(false);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-brand-text dark:text-dark-text">Bill & Receipt Scanner</h1>
        <p className="text-sm text-text-secondary dark:text-dark-text-secondary mt-1">
          Upload a photo or PDF of a bill/receipt to automatically extract and log the expense.
        </p>
      </div>

      {/* Success Banner */}
      {saved && (
        <div className="flex items-center gap-3 p-4 bg-success/10 border border-success/30 rounded-xl text-success">
          <CheckCircle className="w-5 h-5 flex-shrink-0" />
          <div>
            <p className="font-semibold text-sm">Expense saved successfully!</p>
            <p className="text-xs opacity-80">The transaction has been added to your expense log.</p>
          </div>
          <button onClick={reset} className="ml-auto text-xs underline opacity-70 hover:opacity-100">Scan another</button>
        </div>
      )}

      {/* Drop Zone */}
      {!scanned && !scanning && !saved && (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          onClick={() => fileRef.current?.click()}
          className={`relative border-2 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center gap-4 cursor-pointer transition-all duration-200 ${
            dragOver
              ? 'border-primary bg-primary/5 scale-[1.01]'
              : 'border-border dark:border-dark-border hover:border-primary hover:bg-primary/3'
          }`}
        >
          <input
            ref={fileRef}
            type="file"
            accept="image/*,.pdf"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Upload className="w-8 h-8 text-primary" />
          </div>
          <div className="text-center">
            <p className="font-semibold text-brand-text dark:text-dark-text">
              Drop your receipt here, or <span className="text-primary underline">browse</span>
            </p>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary mt-1">
              JPG, PNG, WEBP or PDF · Max 10 MB
            </p>
          </div>
          <div className="flex gap-3 mt-2">
            {['📷 Camera photo', '🧾 PDF bill', '🖼️ Screenshot'].map((tip) => (
              <span key={tip} className="text-xs px-3 py-1 bg-surface-secondary dark:bg-dark-surface-secondary rounded-full text-text-secondary dark:text-dark-text-secondary">
                {tip}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Scanning State */}
      {scanning && (
        <Card className="p-8 flex flex-col items-center gap-4 text-center">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 rounded-full border-4 border-primary/20 animate-ping" />
            <div className="relative w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
          </div>
          <div>
            <p className="font-semibold text-brand-text dark:text-dark-text">Scanning receipt…</p>
            <p className="text-sm text-text-secondary dark:text-dark-text-secondary">Extracting merchant, amount, date, and category</p>
          </div>
          {preview && (
            <img src={preview} alt="Receipt preview" className="max-h-40 rounded-lg border border-border dark:border-dark-border object-contain opacity-50" />
          )}
        </Card>
      )}

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 p-3 bg-danger/10 border border-danger/30 rounded-lg text-danger text-sm">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          {error}
        </div>
      )}

      {/* Result Card */}
      {scanned && !saved && (
        <Card className="overflow-hidden">
          {/* Header strip */}
          <div className="bg-gradient-to-r from-primary to-primary-dark px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-white">
              <FileText className="w-5 h-5" />
              <span className="font-semibold">Extracted Data</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={confidenceColor(form.confidence)}>
                {Math.round((form.confidence || 0) * 100)}% confidence
              </Badge>
              <button onClick={reset} className="text-white/70 hover:text-white ml-2">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="p-6 grid gap-6 md:grid-cols-2">
            {/* Preview (left) */}
            <div className="space-y-4">
              {preview ? (
                <div className="relative">
                  <img src={preview} alt="Receipt" className="w-full max-h-64 object-contain rounded-lg border border-border dark:border-dark-border bg-surface-secondary dark:bg-dark-surface-secondary" />
                </div>
              ) : (
                <div className="w-full h-40 rounded-lg border border-border dark:border-dark-border bg-surface-secondary dark:bg-dark-surface-secondary flex items-center justify-center">
                  <FileText className="w-10 h-10 text-text-muted dark:text-dark-text-muted" />
                </div>
              )}

              {/* Confidence breakdown */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-text-secondary dark:text-dark-text-secondary uppercase tracking-wide">Extraction Quality</p>
                {[
                  { label: 'Merchant', val: scanned.merchant },
                  { label: 'Amount', val: scanned.amount ? `₹${scanned.amount}` : null },
                  { label: 'Date', val: scanned.date },
                  { label: 'Category', val: scanned.category },
                ].map(({ label, val }) => (
                  <div key={label} className="flex items-center justify-between text-xs">
                    <span className="text-text-secondary dark:text-dark-text-secondary">{label}</span>
                    <span className={`font-medium ${val ? 'text-success' : 'text-danger'}`}>
                      {val ? '✓ Detected' : '✗ Not found'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Form (right) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-brand-text dark:text-dark-text">Confirm Details</p>
                <button
                  onClick={() => setEditing(!editing)}
                  className="flex items-center gap-1 text-xs text-primary hover:text-primary-dark"
                >
                  <Edit3 className="w-3 h-3" />
                  {editing ? 'Done Editing' : 'Edit'}
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-xs text-text-secondary dark:text-dark-text-secondary mb-1 block">Merchant / Store</label>
                  <Input
                    value={form.merchant}
                    onChange={(e) => setForm((f) => ({ ...f, merchant: e.target.value }))}
                    disabled={!editing}
                    placeholder="Merchant name"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-text-secondary dark:text-dark-text-secondary mb-1 block">Amount (₹)</label>
                    <Input
                      type="number"
                      value={form.amount}
                      onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                      disabled={!editing}
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-text-secondary dark:text-dark-text-secondary mb-1 block">Date</label>
                    <Input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                      disabled={!editing}
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-text-secondary dark:text-dark-text-secondary mb-1 block">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                    disabled={!editing}
                    className="w-full px-3 py-2 rounded-lg border border-border dark:border-dark-border bg-surface dark:bg-dark-surface text-brand-text dark:text-dark-text text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-text-secondary dark:text-dark-text-secondary mb-1 block">Payment Method</label>
                  <select
                    value={form.paymentMethod}
                    onChange={(e) => setForm((f) => ({ ...f, paymentMethod: e.target.value }))}
                    disabled={!editing}
                    className="w-full px-3 py-2 rounded-lg border border-border dark:border-dark-border bg-surface dark:bg-dark-surface text-brand-text dark:text-dark-text text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {PAYMENT_METHODS.map((m) => <option key={m}>{m}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-text-secondary dark:text-dark-text-secondary mb-1 block">Note (optional)</label>
                  <Input
                    value={form.description}
                    onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                    placeholder="Add a note..."
                  />
                </div>
              </div>

              <Button
                onClick={handleSave}
                loading={saving}
                className="w-full"
                icon={<Save className="w-4 h-4" />}
              >
                Save as Expense
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* How it works */}
      {!scanned && !scanning && !saved && (
        <Card className="p-5">
          <p className="text-sm font-semibold text-brand-text dark:text-dark-text mb-3">How it works</p>
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { icon: '📤', step: '1', title: 'Upload', desc: 'Drop a receipt photo or PDF bill' },
              { icon: '🔍', step: '2', title: 'Scan', desc: 'AI extracts merchant, amount, date & category' },
              { icon: '✅', step: '3', title: 'Confirm', desc: 'Review, edit if needed, then save to log' },
            ].map(({ icon, step, title, desc }) => (
              <div key={step} className="space-y-2">
                <div className="w-10 h-10 mx-auto rounded-full bg-primary/10 flex items-center justify-center text-xl">{icon}</div>
                <p className="text-xs font-semibold text-brand-text dark:text-dark-text">{title}</p>
                <p className="text-xs text-text-secondary dark:text-dark-text-secondary">{desc}</p>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
