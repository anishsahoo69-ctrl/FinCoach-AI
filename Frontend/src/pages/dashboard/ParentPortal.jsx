import React, { useState } from 'react';
import { Users, Key, ShieldCheck, HeartHandshake, Eye, AlertCircle, CheckCircle, Send, ArrowRight } from 'lucide-react';
import { Card, Button, Input, Badge } from '../../components/ui';

export default function ParentPortal() {
  const [inviteCode, setInviteCode] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [linked, setLinked] = useState(false);
  const [message, setMessage] = useState('');

  const generateCode = () => {
    const code = 'FC-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    setGeneratedCode(code);
  };

  const handleLink = (e) => {
    e.preventDefault();
    if (!inviteCode.trim()) return;
    setLinked(true);
    setMessage('Parent/Guardian account successfully linked with consent!');
    setTimeout(() => setMessage(''), 4000);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-brand-text dark:text-dark-text">Parent & Guardian Portal</h1>
        <p className="text-sm text-text-secondary dark:text-dark-text-secondary mt-1">
          Consent-driven financial visibility, emergency allowances, and guidance without compromising student independence.
        </p>
      </div>

      {message && (
        <div className="p-4 bg-success/10 border border-success/30 rounded-xl text-success text-sm flex items-center gap-2">
          <CheckCircle className="w-5 h-5 flex-shrink-0" />
          <span>{message}</span>
        </div>
      )}

      {/* Philosophy Banner */}
      <Card className="p-6 bg-gradient-to-r from-primary/5 via-primary/10 to-transparent border-primary/20">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center flex-shrink-0 text-primary">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-brand-text dark:text-dark-text">Designed for Healthy Financial Independence</h3>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary leading-relaxed">
              FinCoach AI respects student autonomy. Parents view category totals and budget health scores rather than micro-inspecting individual transactions, fostering trust while preventing emergencies.
            </p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Link With Invite Code */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Key className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-brand-text dark:text-dark-text">Link a Student Account</h3>
          </div>
          <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
            If your college student shared their FinCoach pairing code with you, enter it below to connect.
          </p>

          <form onSubmit={handleLink} className="space-y-3">
            <Input
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
              placeholder="e.g. FC-8X29KL"
              className="font-mono uppercase tracking-wider"
            />
            <Button type="submit" className="w-full" icon={<ArrowRight className="w-4 h-4" />}>
              Connect Student
            </Button>
          </form>
        </Card>

        {/* Generate Student Code (If User is Student) */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-success" />
            <h3 className="font-bold text-brand-text dark:text-dark-text">Share Access with Parents</h3>
          </div>
          <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
            Generate a one-time pairing key to give your parents visibility into your monthly budget overview.
          </p>

          {generatedCode ? (
            <div className="p-3 bg-surface-secondary dark:bg-dark-surface-secondary rounded-lg border border-border dark:border-dark-border text-center">
              <span className="text-xs text-text-secondary dark:text-dark-text-secondary block mb-1">Your Pairing Code</span>
              <span className="text-xl font-mono font-bold text-primary tracking-widest">{generatedCode}</span>
              <span className="text-[11px] text-text-muted dark:text-dark-text-muted block mt-1">Valid for 24 hours</span>
            </div>
          ) : (
            <Button variant="outline" onClick={generateCode} className="w-full">
              Generate Pairing Code
            </Button>
          )}
        </Card>
      </div>

      {/* Simulated Monitoring Preview */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-brand-text dark:text-dark-text">Shared Overview Preview</h3>
          </div>
          <Badge variant="success">Consent Verified</Badge>
        </div>

        <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
          Here is what is shared: high-level monthly health indicators and aggregated budget status.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-surface-secondary dark:bg-dark-surface-secondary border border-border dark:border-dark-border">
            <span className="text-xs text-text-secondary dark:text-dark-text-secondary">Monthly Health Score</span>
            <p className="text-2xl font-bold text-success mt-1">82/100</p>
            <span className="text-[11px] text-success">Healthy Budget Discipline</span>
          </div>

          <div className="p-4 rounded-xl bg-surface-secondary dark:bg-dark-surface-secondary border border-border dark:border-dark-border">
            <span className="text-xs text-text-secondary dark:text-dark-text-secondary">Current Month Spent</span>
            <p className="text-2xl font-bold text-brand-text dark:text-dark-text mt-1">68%</p>
            <span className="text-[11px] text-text-secondary dark:text-dark-text-secondary">Within safety limit</span>
          </div>

          <div className="p-4 rounded-xl bg-surface-secondary dark:bg-dark-surface-secondary border border-border dark:border-dark-border">
            <span className="text-xs text-text-secondary dark:text-dark-text-secondary">Emergency Fund Status</span>
            <p className="text-2xl font-bold text-primary mt-1">₹14,500</p>
            <span className="text-[11px] text-primary">2.4 Months Reserve</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
