import React from 'react';
import { Link } from 'react-router-dom';
import {
  UserCheck,
  Wallet,
  Receipt,
  BellRing,
  Trophy,
  Bot,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { Button, Card, Badge } from '../../components/ui';

const steps = [
  {
    step: '01',
    icon: UserCheck,
    title: 'Create Your Profile & Choose Your Role',
    desc: 'Sign up in under 60 seconds. Choose whether you are a Student, Working Professional, or Parent. Student accounts unlock special pocket money features, simplified categorizations, and campus-friendly targets.',
  },
  {
    step: '02',
    icon: Wallet,
    title: 'Set Your Allowance or Monthly Income',
    desc: 'Input your monthly allowance, internship stipend, or salary. FinCoach AI will automatically propose a healthy category breakdown (e.g. 30% Food, 15% Commute, 15% Education, 20% Savings, 10% Emergency Cushion). You can adjust every slider to fit your exact needs.',
  },
  {
    step: '03',
    icon: Receipt,
    title: 'Effortlessly Log Expenses',
    desc: 'Add expenses with one tap or simply snap a photo of any printed or digital receipt. The built-in AI scanner parses the vendor, date, and price tag in seconds.',
  },
  {
    step: '04',
    icon: BellRing,
    title: 'Stay Safe with Early Alert Thresholds',
    desc: 'No more surprise deficits by mid-month. FinCoach AI monitors your spending pace and alerts you when you reach 50%, 80%, and 100% of any category budget so you can course-correct before running out of funds.',
  },
  {
    step: '05',
    icon: Bot,
    title: 'Chat with Your 24/7 AI Finance Coach',
    desc: 'Ask questions anytime: "Can I afford to dine out this weekend?", "How much should I save for a laptop?", or "What is a mutual fund index?". Receive gentle, personalized, and non-judgmental financial advice.',
  },
  {
    step: '06',
    icon: Trophy,
    title: 'Earn Badges & Boost Your Health Score',
    desc: 'Watch your Financial Health Score climb towards 100 as you maintain budget discipline, hit savings milestones, and complete fun bite-sized finance quizzes.',
  },
];

export const HowItWorks = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <div className="text-center max-w-3xl mx-auto">
        <Badge variant="primary" className="mb-3">
          Step-by-Step Guide
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-text dark:text-dark-text tracking-tight">
          How FinCoach AI Works
        </h1>
        <p className="mt-4 text-sm sm:text-base text-text-secondary dark:text-dark-text-secondary leading-relaxed">
          From receiving your pocket money to building long-term wealth, see how easy it is to manage your money every day.
        </p>
      </div>

      {/* Step by Step Flow */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {steps.map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.step} hover className="p-6 relative">
              <span className="absolute top-5 right-5 text-3xl font-extrabold text-slate-100 dark:text-slate-800">
                {s.step}
              </span>
              <div className="w-12 h-12 rounded-xl bg-primary-light text-primary flex items-center justify-center mb-4">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-brand-text dark:text-dark-text mb-2">
                {s.title}
              </h3>
              <p className="text-xs text-text-secondary dark:text-dark-text-secondary leading-relaxed">
                {s.desc}
              </p>
            </Card>
          );
        })}
      </div>

      {/* FAQ Banner */}
      <div className="rounded-3xl bg-slate-50 dark:bg-dark-surface border border-border-light dark:border-dark-border p-8 sm:p-12 text-center max-w-4xl mx-auto">
        <h3 className="text-xl sm:text-2xl font-bold text-brand-text dark:text-dark-text mb-2">
          Ready to Take Control of Your Money?
        </h3>
        <p className="text-xs sm:text-sm text-text-secondary dark:text-dark-text-secondary max-w-md mx-auto mb-6">
          Sign up today, personalize your monthly budget, and begin your journey towards financial independence.
        </p>
        <Button as={Link} to="/signup" variant="primary" size="lg">
          Get Started Now <ArrowRight className="w-4 h-4 ml-1.5" />
        </Button>
      </div>
    </div>
  );
};

export default HowItWorks;
