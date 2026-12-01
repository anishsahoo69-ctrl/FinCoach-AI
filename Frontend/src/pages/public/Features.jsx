import React from 'react';
import { Link } from 'react-router-dom';
import {
  Bot,
  Receipt,
  Wallet,
  PieChart,
  Target,
  BarChart3,
  Camera,
  BookOpen,
  Trophy,
  SlidersHorizontal,
  Shield,
  Award,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { Button, Card, Badge } from '../../components/ui';

const featureList = [
  {
    icon: Bot,
    title: 'AI Finance Coach',
    tag: 'Flagship Feature',
    desc: 'An intelligent AI assistant trained specifically to provide empathetic, beginner-friendly financial guidance. It analyzes your spending trends, answers everyday money questions, detects unusual spending spikes, and crafts realistic allocation strategies without complicated banking jargon.',
    highlights: [
      'Plain English question-answering',
      'Spending anomaly identification',
      'Actionable savings tips tailored to student allowances',
      'Zero commercial bias or sales pitching',
    ],
  },
  {
    icon: PieChart,
    title: 'Smart Budget Planner',
    tag: 'Discipline',
    desc: 'Create monthly category budgets with automatic utilization monitoring. Receive gentle proactive notifications when you cross 50%, 80%, and 100% of your category limits, preventing month-end pocket money depletion before it happens.',
    highlights: [
      'Pre-configured allocations (Food, Commute, Books, Fun, Emergency)',
      'Threshold alert warnings at 50%, 80%, and 100%',
      'Interactive visual progress bars and category breakdown',
      'Weekly pace indicator to ensure smooth spending across 30 days',
    ],
  },
  {
    icon: Camera,
    title: 'Bill & Receipt Scanner (OCR)',
    tag: 'Automation',
    desc: 'Say goodbye to tedious manual typing. Snap a photo of a restaurant receipt, store invoice, or upload a digital PDF bill. The built-in scanner extracts the merchant name, date, amount, and auto-suggests the correct expense category for instant confirmation.',
    highlights: [
      'Image and PDF receipt support',
      'Merchant, date, and amount extraction',
      'User confirmation review before saving records',
      'Instant attachment to transaction records',
    ],
  },
  {
    icon: Target,
    title: 'Target Savings Goals',
    tag: 'Aspiration',
    desc: 'Turn dreams into achievable milestones. Whether you are saving for a college laptop, emergency cushion, trip with classmates, or first investment deposit, set target amounts and dates with automated progress tracking.',
    highlights: [
      'Target date and completion percentage tracking',
      'Milestone celebrations and motivational cheers',
      'Contribution history with custom notes',
      'Estimated completion date forecasts',
    ],
  },
  {
    icon: Award,
    title: 'Financial Health Score',
    tag: 'Habit Measurement',
    desc: 'An educational score from 1 to 100 that acts like a health checkup for your personal finances. Unlike confusing credit bureau algorithms, FinCoach AI measures positive habits: budget discipline, consistent savings, emergency cushion, and learning activity.',
    highlights: [
      'Transparent 5-pillar scoring methodology',
      'Monthly score trend tracking',
      'Actionable suggestions to improve weak areas',
      'Strictly educational — no credit impact',
    ],
  },
  {
    icon: SlidersHorizontal,
    title: 'What-If Financial Simulator',
    tag: 'Interactive Tool',
    desc: 'Experiment with your money in a safe sandbox. See what happens when you save an extra ₹500 or ₹1,000 every month over 6, 12, or 36 months. Understand the power of simple disciplined savings vs compounded returns.',
    highlights: [
      'Dynamic sliders for monthly contributions and time periods',
      'Simple savings vs compound return comparisons',
      'Visual timeline projections',
      'Clear risk disclosures and educational notes',
    ],
  },
  {
    icon: BookOpen,
    title: 'Financial Learning Center',
    tag: 'Education',
    desc: 'Bite-sized, practical lessons tailored for teenagers, college students, and first-time earners. Learn about UPI security, digital payment traps, compound interest, index funds, and smart budgeting through relatable real-world examples and interactive quizzes.',
    highlights: [
      'Short 3-minute lessons written in simple English',
      'Interactive end-of-lesson knowledge checks',
      'Relatable examples based on student life',
      'Learning streaks and progress tracking',
    ],
  },
  {
    icon: Trophy,
    title: 'Gamified Challenges & Streaks',
    tag: 'Motivation',
    desc: 'Gamification engineered to reward positive money habits rather than risky trading. Complete daily and weekly challenges — such as tracking expenses for 7 consecutive days or packing lunch twice a week — to earn XP points and unlock achievement badges.',
    highlights: [
      'Daily and weekly savings challenges',
      'Expense logging streak tracker',
      'Experience points (XP) and level progression',
      'Milestone achievement badges',
    ],
  },
  {
    icon: Shield,
    title: 'Parent Monitoring Portal',
    tag: 'Family Safety',
    desc: 'A collaborative, consent-based environment for parents to guide their young adults. Parents can view high-level monthly spending summaries and budget utilization without intrusive access to personal transaction line items.',
    highlights: [
      'Two-way invitation & student consent model',
      'High-level category allocation monitoring',
      'Overspending alerts for family peace of mind',
      'Revocable student permissions at any time',
    ],
  },
];

export const Features = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <Badge variant="primary" className="mb-3">
          Platform Capabilities
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-text dark:text-dark-text tracking-tight">
          Tools Designed to Build Lifelong Financial Habits
        </h1>
        <p className="mt-4 text-sm sm:text-base text-text-secondary dark:text-dark-text-secondary leading-relaxed">
          Every tool inside FinCoach AI works together to guide you from managing your first pocket money to building long-term financial security.
        </p>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featureList.map((feat) => {
          const Icon = feat.icon;
          return (
            <Card key={feat.title} hover className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-light text-primary flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <Badge variant="primary" size="sm">
                    {feat.tag}
                  </Badge>
                </div>
                <h3 className="text-lg font-bold text-brand-text dark:text-dark-text mb-2">
                  {feat.title}
                </h3>
                <p className="text-xs text-text-secondary dark:text-dark-text-secondary leading-relaxed mb-4">
                  {feat.desc}
                </p>

                <div className="space-y-2 pt-2 border-t border-border-light dark:border-dark-border">
                  {feat.highlights.map((h) => (
                    <div key={h} className="flex items-start gap-2 text-[11px] text-brand-text dark:text-dark-text">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border-light dark:border-dark-border">
                <Button as={Link} to="/signup" variant="ghost" size="sm" fullWidth className="text-primary hover:text-primary">
                  Try {feat.title} <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* CTA Card */}
      <div className="rounded-3xl bg-primary text-white p-8 sm:p-12 text-center shadow-lg">
        <h2 className="text-2xl sm:text-3xl font-bold mb-3">
          Ready to Experience FinCoach AI?
        </h2>
        <p className="text-xs sm:text-sm text-primary-light max-w-md mx-auto mb-6">
          Set up your personalized financial coach in less than 2 minutes. Free for students and beginners.
        </p>
        <Button as={Link} to="/signup" variant="success" size="lg">
          Create Account Now <ArrowRight className="w-4 h-4 ml-1.5" />
        </Button>
      </div>
    </div>
  );
};

export default Features;
