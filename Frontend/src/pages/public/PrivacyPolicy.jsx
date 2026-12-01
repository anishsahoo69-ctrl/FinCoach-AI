import React from 'react';
import { ShieldCheck, Lock, EyeOff, FileText } from 'lucide-react';
import { Card, Badge } from '../../components/ui';

export const PrivacyPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div>
        <Badge variant="primary" className="mb-2">
          Data Protection
        </Badge>
        <h1 className="text-3xl font-extrabold text-brand-text dark:text-dark-text tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-xs text-text-muted mt-1">
          Last updated: November 20, 2026 • Effective immediately
        </p>
      </div>

      <Card className="p-8 space-y-6 text-xs text-text-secondary dark:text-dark-text-secondary leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-sm font-bold text-brand-text dark:text-dark-text flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-primary" /> 1. Our Commitment to Your Financial Privacy
          </h2>
          <p>
            At FinCoach AI, we treat your personal money habits with the highest degree of confidentiality. We understand that personal finances are sensitive. We never sell, rent, or monetize your individual transaction records, income statements, or budgeting targets to marketing agencies, loan brokers, or advertisers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-brand-text dark:text-dark-text flex items-center gap-2">
            <Lock className="w-4 h-4 text-primary" /> 2. Information We Collect
          </h2>
          <p>
            We collect only the information strictly necessary to provide intelligent personal financial coaching:
          </p>
          <ul className="list-disc list-inside space-y-1 pl-2">
            <li>Account credentials: Name, email address, password hash (encrypted via bcrypt).</li>
            <li>Profile selections: Role (Student, Working Professional, Parent) and academic background (college/course).</li>
            <li>Financial entries provided by you: Pocket money, income records, categorized expenses, budget goals, and savings targets.</li>
            <li>Receipt uploads: Images or PDFs submitted for optical character recognition (OCR) parsing.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-brand-text dark:text-dark-text flex items-center gap-2">
            <EyeOff className="w-4 h-4 text-primary" /> 3. Parent-Student Account Linking Privacy
          </h2>
          <p>
            Parent accounts may link to student accounts ONLY through explicit, two-way consent initiated by invitation codes. Students retain full transparency into what data is shared. By default, parents see only high-level monthly summaries and budget utilization percentages — never private line-item shopping entries. Students may revoke parent access at any time from their Settings.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-brand-text dark:text-dark-text flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary" /> 4. AI Processing Disclosures
          </h2>
          <p>
            When you interact with the AI Finance Coach, your query and high-level financial parameters are processed solely to generate helpful recommendations and summaries. Your financial data is not used to train global public AI models.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-brand-text dark:text-dark-text">
            5. Data Retention and Account Deletion
          </h2>
          <p>
            You maintain full ownership of your data. You may export your expense records at any time as CSV or PDF reports. If you choose to delete your account in Settings, all your personal records, budgets, and savings history are permanently removed from our databases.
          </p>
        </section>
      </Card>
    </div>
  );
};

export default PrivacyPolicy;
