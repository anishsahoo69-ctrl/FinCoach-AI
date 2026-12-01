import React, { useState, useEffect } from 'react';
import { BookOpen, Clock, Star, CheckCircle, ChevronRight, Award, Zap, TrendingUp, Shield, Wallet, PiggyBank, BarChart2 } from 'lucide-react';
import { Card, Badge, ProgressBar } from '../../components/ui';

const LESSONS = [
  {
    id: 'upi-safety',
    icon: Shield,
    color: 'text-primary',
    bg: 'bg-primary/10',
    title: 'UPI Safety & Scam Prevention',
    description: 'Learn how to protect your UPI transactions from phishing, fake QR codes, and collect-request frauds.',
    readTime: '5 min',
    xp: 50,
    level: 'Beginner',
    tags: ['UPI', 'Security'],
    content: [
      { heading: 'Never share your UPI PIN', body: 'Your UPI PIN is like your ATM PIN — no bank, app, or person should ever ask for it. FinCoach, Paytm, PhonePe, or Google Pay will never call you to verify your PIN.' },
      { heading: 'Beware of "Collect" requests', body: 'A collect/receive-money request requires you to ENTER your PIN. If someone says "I sent you money, just confirm it" and asks you to approve a request — that is a SCAM. Approving means money leaves your account.' },
      { heading: 'Fake QR Code scams', body: 'Never scan a QR code from an unknown source that claims to send you money. QR codes can only initiate a payment FROM you, not TO you.' },
      { heading: 'Official UPI IDs format', body: 'Legit UPI IDs follow the pattern user@bank (e.g., john@okicici). Be careful of small typos like paytm-support@ybl — these are fake.' },
      { heading: 'Enable UPI transaction limits', body: 'Most apps let you set daily UPI transaction limits. Set a limit that suits your daily needs to minimize exposure in case of fraud.' },
    ],
  },
  {
    id: 'compound-interest',
    icon: TrendingUp,
    color: 'text-success',
    bg: 'bg-success/10',
    title: 'Compound Interest — The 8th Wonder',
    description: 'Understand how compounding works and why starting to save early can be life-changing.',
    readTime: '7 min',
    xp: 75,
    level: 'Beginner',
    tags: ['Savings', 'Investing'],
    content: [
      { heading: 'Simple vs Compound Interest', body: 'Simple interest is calculated only on the principal. Compound interest is calculated on the principal + accumulated interest. Over time, the difference is enormous.' },
      { heading: 'The Rule of 72', body: 'Divide 72 by the annual interest rate to estimate how many years it takes to double your money. At 8% annual return, your money doubles in roughly 9 years (72÷8=9).' },
      { heading: 'The power of starting early', body: 'If Priya invests ₹1,000/month from age 20 and stops at 30, and Rahul invests ₹1,000/month from age 30 to 60 — Priya still ends up with MORE money despite investing for only 10 years vs 30.' },
      { heading: 'Compounding frequency matters', body: 'Monthly compounding beats annual compounding. FDs compound quarterly; some mutual funds effectively compound daily. Always check the compounding frequency when comparing products.' },
      { heading: 'Practical action: SIP', body: 'A Systematic Investment Plan (SIP) in a mutual fund automatically invests a fixed amount monthly and benefits from compounding + rupee-cost averaging.' },
    ],
  },
  {
    id: 'mutual-funds',
    icon: BarChart2,
    color: 'text-warning',
    bg: 'bg-warning/10',
    title: 'Mutual Funds 101 for Students',
    description: 'Demystify mutual funds, NAV, SIPs, and how to pick your first fund on a student budget.',
    readTime: '8 min',
    xp: 80,
    level: 'Intermediate',
    tags: ['Mutual Funds', 'Investing'],
    content: [
      { heading: 'What is a Mutual Fund?', body: 'A mutual fund pools money from thousands of investors and a professional fund manager invests it in stocks, bonds, or other assets according to the fund\'s objective.' },
      { heading: 'NAV — Net Asset Value', body: 'NAV is the per-unit price of a fund. If a fund\'s NAV is ₹50 and you invest ₹500, you get 10 units. NAV changes daily based on the market value of the underlying assets.' },
      { heading: 'Types of Mutual Funds', body: 'Equity Funds (invest in stocks — higher risk, higher reward), Debt Funds (invest in bonds — lower risk), and Hybrid Funds (mix of both). For a student, a small-cap or flexi-cap equity SIP is a common first step.' },
      { heading: 'SIP: Starting small', body: 'You can start a SIP with as little as ₹100/month on platforms like Groww or Zerodha Coin. No need to time the market — just invest regularly.' },
      { heading: 'ELSS for Tax Saving', body: 'Equity Linked Savings Scheme (ELSS) funds provide a deduction under Section 80C (up to ₹1.5 lakh/year) with only a 3-year lock-in — the shortest among 80C options.' },
    ],
  },
  {
    id: 'emergency-fund',
    icon: PiggyBank,
    color: 'text-danger',
    bg: 'bg-danger/10',
    title: 'Building Your Emergency Fund',
    description: 'Why every student needs 3–6 months of expenses saved before investing a single rupee.',
    readTime: '5 min',
    xp: 50,
    level: 'Beginner',
    tags: ['Savings', 'Planning'],
    content: [
      { heading: 'What is an Emergency Fund?', body: 'An emergency fund is 3–6 months of your essential monthly expenses, kept in a highly liquid account (savings account or liquid mutual fund). It\'s your financial safety net.' },
      { heading: 'Why before investing?', body: 'Without an emergency fund, any unexpected expense — medical bill, job loss, urgent travel — forces you to either take a loan (costly) or break long-term investments at a loss. The fund prevents this.' },
      { heading: 'How much to save first', body: 'Calculate your monthly essentials: rent + food + transport + subscriptions. Multiply by 3 (minimum) or 6 (recommended). For a student spending ₹8,000/month, that\'s ₹24,000–₹48,000.' },
      { heading: 'Where to keep it', body: 'High-interest savings account (some offer 6–7%) or a Liquid Mutual Fund (redeemable in 1 business day). Do NOT invest the emergency fund in stocks or FDs with lock-ins.' },
      { heading: 'Building it steadily', body: 'Set aside 20–30% of your monthly income until you hit your target. Once built, only touch it for genuine emergencies, then replenish it before resuming other investments.' },
    ],
  },
  {
    id: 'budgeting-50-30-20',
    icon: Wallet,
    color: 'text-primary',
    bg: 'bg-primary/10',
    title: '50-30-20 Budgeting Rule',
    description: 'The simplest budgeting framework — allocate income across needs, wants, and savings.',
    readTime: '4 min',
    xp: 40,
    level: 'Beginner',
    tags: ['Budgeting', 'Planning'],
    content: [
      { heading: 'The Three Buckets', body: 'Allocate 50% of take-home income to Needs (rent, food, transport, utilities), 30% to Wants (dining out, streaming, hobbies), and 20% to Savings & investments.' },
      { heading: 'Needs vs Wants', body: 'The hardest part is distinguishing needs from wants. Mobile plan = need. Latest iPhone = want. Groceries = need. Restaurant lunch daily = want. Be honest — this classification determines your financial health.' },
      { heading: 'Adjusting for students', body: 'Students often have lower income and higher education costs. A 60-20-20 split (60% needs, 20% wants, 20% savings) may be more realistic. The savings ratio is what matters most.' },
      { heading: 'Zero-based budgeting alternative', body: 'Instead of percentages, assign every rupee of income to a category until Income − All Allocations = 0. More granular but powerful for detailed control.' },
      { heading: 'Automate your savings bucket', body: 'Set up an auto-transfer or SIP on salary day so the savings bucket is funded first. Pay yourself before you pay your expenses.' },
    ],
  },
  {
    id: 'credit-score',
    icon: Star,
    color: 'text-warning',
    bg: 'bg-warning/10',
    title: 'Understanding Your Credit Score',
    description: 'How CIBIL works, what affects it, and how to build a strong score from your first year.',
    readTime: '6 min',
    xp: 60,
    level: 'Intermediate',
    tags: ['Credit', 'Banking'],
    content: [
      { heading: 'What is CIBIL?', body: 'CIBIL (Credit Information Bureau India Limited) maintains your credit history and assigns a score from 300 to 900. A score above 750 is considered excellent and unlocks better loan terms.' },
      { heading: 'Five factors that affect your score', body: '1) Payment History (35%) — paying EMIs/credit card bills on time. 2) Credit Utilization (30%) — keep below 30% of credit limit. 3) Credit Age (15%) — older accounts help. 4) Credit Mix (10%) — variety of credit types. 5) New Inquiries (10%) — too many applications hurt.' },
      { heading: 'No credit history as a student', body: 'Most students have no credit history. This is neutral, not bad. Start by getting a secured credit card (backed by an FD) or a low-limit student credit card to build history.' },
      { heading: 'The 30% utilization rule', body: 'If your credit card limit is ₹50,000, try to never use more than ₹15,000 in a billing cycle. High utilization signals financial stress to lenders.' },
      { heading: 'Never miss a payment', body: 'Even one missed EMI can drop your score by 50–100 points. Set auto-pay for the minimum amount on credit cards, and always pay the full outstanding before the due date to avoid interest.' },
    ],
  },
];

const STORAGE_KEY = 'fincoach_learning_progress';

function getLearningProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function LessonReader({ lesson, onClose, onComplete }) {
  const [currentSection, setCurrentSection] = useState(0);
  const isLast = currentSection === lesson.content.length - 1;
  const Icon = lesson.icon;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-surface dark:bg-dark-surface rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className={`px-6 py-4 ${lesson.bg} flex items-center gap-3`}>
          <div className="w-10 h-10 rounded-xl bg-white/80 dark:bg-black/20 flex items-center justify-center">
            <Icon className={`w-5 h-5 ${lesson.color}`} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-brand-text dark:text-dark-text text-sm truncate">{lesson.title}</h3>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
              Section {currentSection + 1} of {lesson.content.length}
            </p>
          </div>
          <button onClick={onClose} className="text-text-secondary hover:text-brand-text dark:hover:text-dark-text">✕</button>
        </div>

        {/* Progress bar */}
        <div className="h-1 bg-border dark:bg-dark-border">
          <div
            className="h-1 bg-primary transition-all duration-500"
            style={{ width: `${((currentSection + 1) / lesson.content.length) * 100}%` }}
          />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <h2 className="text-xl font-bold text-brand-text dark:text-dark-text mb-3">
            {lesson.content[currentSection].heading}
          </h2>
          <p className="text-sm text-text-secondary dark:text-dark-text-secondary leading-relaxed">
            {lesson.content[currentSection].body}
          </p>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border dark:border-dark-border flex justify-between items-center">
          <button
            onClick={() => setCurrentSection((s) => Math.max(0, s - 1))}
            disabled={currentSection === 0}
            className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-brand-text disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ← Previous
          </button>
          <div className="flex gap-1">
            {lesson.content.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-colors ${i === currentSection ? 'bg-primary' : i < currentSection ? 'bg-primary/40' : 'bg-border dark:bg-dark-border'}`}
              />
            ))}
          </div>
          {isLast ? (
            <button
              onClick={() => { onComplete(lesson.id); onClose(); }}
              className="flex items-center gap-1 px-4 py-2 text-sm font-semibold bg-success text-white rounded-lg hover:bg-success/90"
            >
              <CheckCircle className="w-4 h-4" />
              Complete & Earn +{lesson.xp} XP
            </button>
          ) : (
            <button
              onClick={() => setCurrentSection((s) => s + 1)}
              className="flex items-center gap-1 px-4 py-2 text-sm font-semibold bg-primary text-white rounded-lg hover:bg-primary-dark"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function FinanceLearning() {
  const [progress, setProgress] = useState(getLearningProgress);
  const [activeLesson, setActiveLesson] = useState(null);
  const [filter, setFilter] = useState('All');

  const tags = ['All', 'Beginner', 'Intermediate', 'UPI', 'Savings', 'Investing', 'Budgeting', 'Credit'];
  const totalXP = LESSONS.filter((l) => progress[l.id]?.completed).reduce((s, l) => s + l.xp, 0);
  const completedCount = Object.values(progress).filter((v) => v?.completed).length;

  const filtered = filter === 'All'
    ? LESSONS
    : LESSONS.filter((l) => l.level === filter || l.tags.includes(filter));

  const markComplete = (id) => {
    const updated = { ...progress, [id]: { completed: true, completedAt: new Date().toISOString() } };
    setProgress(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-text dark:text-dark-text">Financial Learning Center</h1>
          <p className="text-sm text-text-secondary dark:text-dark-text-secondary mt-1">
            Bite-sized lessons on personal finance for Indian students
          </p>
        </div>
        {/* XP Badge */}
        <div className="flex items-center gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">{totalXP}</p>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary">Total XP</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-success">{completedCount}/{LESSONS.length}</p>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary">Completed</p>
          </div>
        </div>
      </div>

      {/* Overall Progress */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-warning" />
            <span className="text-sm font-semibold text-brand-text dark:text-dark-text">Your Learning Journey</span>
          </div>
          <span className="text-xs text-text-secondary dark:text-dark-text-secondary">
            {Math.round((completedCount / LESSONS.length) * 100)}% complete
          </span>
        </div>
        <ProgressBar value={(completedCount / LESSONS.length) * 100} color="primary" />
        {completedCount === LESSONS.length && (
          <p className="text-xs text-success font-medium mt-2">🎉 You've completed all lessons! You're a FinCoach Pro.</p>
        )}
      </Card>

      {/* Filter Tags */}
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setFilter(tag)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              filter === tag
                ? 'bg-primary text-white'
                : 'bg-surface-secondary dark:bg-dark-surface-secondary text-text-secondary dark:text-dark-text-secondary hover:bg-primary/10 hover:text-primary'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Lessons Grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((lesson) => {
          const Icon = lesson.icon;
          const done = progress[lesson.id]?.completed;
          return (
            <Card
              key={lesson.id}
              className={`p-5 cursor-pointer transition-all hover:shadow-md hover:-translate-y-0.5 ${done ? 'ring-1 ring-success/40' : ''}`}
              onClick={() => setActiveLesson(lesson)}
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl ${lesson.bg} flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-6 h-6 ${lesson.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-bold text-brand-text dark:text-dark-text leading-tight">
                      {lesson.title}
                    </h3>
                    {done && <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />}
                  </div>
                  <p className="text-xs text-text-secondary dark:text-dark-text-secondary leading-relaxed mb-3">
                    {lesson.description}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-text-muted dark:text-dark-text-muted">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{lesson.readTime}</span>
                    <span className="flex items-center gap-1"><Zap className="w-3 h-3 text-warning" />+{lesson.xp} XP</span>
                    <Badge variant={lesson.level === 'Beginner' ? 'success' : 'warning'} size="sm">
                      {lesson.level}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex gap-1">
                  {lesson.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-0.5 bg-surface-secondary dark:bg-dark-surface-secondary rounded-full text-text-secondary dark:text-dark-text-secondary">
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-dark">
                  {done ? 'Review' : 'Start Lesson'} <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Lesson Reader Modal */}
      {activeLesson && (
        <LessonReader
          lesson={activeLesson}
          onClose={() => setActiveLesson(null)}
          onComplete={markComplete}
        />
      )}
    </div>
  );
}
