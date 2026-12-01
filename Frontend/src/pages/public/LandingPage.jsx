import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  PieChart,
  ShieldCheck,
  Bot,
  Target,
  BarChart3,
  Receipt,
  Briefcase,
  CheckCircle2,
  Lock,
  ChevronDown,
  Layers,
  ArrowUpRight,
} from 'lucide-react';
import { Button, Card, Badge } from '../../components/ui';

const features = [
  {
    icon: Receipt,
    title: 'Expense Tracking',
    desc: 'Log and organize every rupee across UPI, cash, and cards. Automated categorizations with zero manual friction.',
    badge: 'Core Tracker',
  },
  {
    icon: PieChart,
    title: 'Smart Budget Planning',
    desc: 'Set category thresholds with weekly & monthly envelope budgets. Receive proactive alerts before overspending.',
    badge: 'Budgeting',
  },
  {
    icon: Bot,
    title: 'AI Finance Coach',
    desc: 'Context-aware advice tailored to student and beginner financial realities. Ask anything in plain language.',
    badge: 'Intelligence',
  },
  {
    icon: BarChart3,
    title: 'Financial Analytics',
    desc: 'Deep multi-month cashflow breakdowns, savings trajectory curves, and your personalized 100-point Health Score.',
    badge: 'Analytics',
  },
  {
    icon: Briefcase,
    title: 'Investment Tracking',
    desc: 'Monitor mutual funds, SIPs, gold, and equity holdings in one consolidated portfolio without confusing jargon.',
    badge: 'Portfolio',
  },
  {
    icon: Target,
    title: 'Financial Goals',
    desc: 'Set milestone targets for college tuition, emergency buffers, or career gear with progress-celebrating milestones.',
    badge: 'Milestones',
  },
];

const steps = [
  {
    num: '01',
    title: 'Create your account',
    desc: 'Sign up in under 60 seconds with guided onboarding configured for your student or early-career profile.',
  },
  {
    num: '02',
    title: 'Track income and expenses',
    desc: 'Log daily transactions, scan paper bills with AI OCR, or set recurring allowances effortlessly.',
  },
  {
    num: '03',
    title: 'Analyze your financial habits',
    desc: 'Discover spending leaks, evaluate your 50/30/20 balance, and check your real-time Financial Health Score.',
  },
  {
    num: '04',
    title: 'Improve your financial future',
    desc: 'Follow personalized recommendations from your AI Coach, crush savings challenges, and build long-term wealth.',
  },
];

const faqs = [
  {
    q: 'How does the AI Finance Coach work?',
    a: 'FinCoach AI analyzes your aggregated spending patterns, income sources, and savings targets to offer actionable, conversational tips. It never makes automated transactions on your behalf or shares your financial information.',
  },
  {
    q: 'Is FinCoach AI suitable for students with zero financial knowledge?',
    a: 'Yes! FinCoach AI was built from the ground up for students and beginners. It avoids complex financial jargon and breaks down budgeting into simple, practical daily habits.',
  },
  {
    q: 'Can I export my financial data?',
    a: 'Yes, you can export your complete transactions and budget history to CSV or JSON anytime with a single click from the Settings page.',
  },
  {
    q: 'Is my data secure?',
    a: 'We use industry-standard encryption, strict authentication with salted bcrypt hashes, and privacy-preserving algorithms. We do not sell your personal data.',
  },
];

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="space-y-24 py-6 overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-6 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF2FF] border border-[#C7D2FE] text-[#625BEE] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Smart Personal Finance for Next-Gen Savers</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111827] dark:text-white leading-[1.15]">
              Manage Your Finances.{' '}
              <span className="text-[#625BEE]">
                Build Your Future.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#64748B] dark:text-[#9CA3AF] max-w-xl leading-relaxed">
              Track expenses, manage budgets, grow savings, and make smarter financial decisions with your personal AI finance assistant.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Button as={Link} to="/signup" variant="primary" size="lg" className="shadow-xs whitespace-nowrap min-w-[150px]">
                Get Started <ArrowRight className="w-4 h-4 ml-2 shrink-0" />
              </Button>
              <Button as={Link} to="/features" variant="outline" size="lg" className="whitespace-nowrap min-w-[150px]">
                Explore Features
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-2 text-xs text-[#64748B] dark:text-[#9CA3AF]">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                <span>100% Free for Students</span>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Dashboard Preview */}
          <div className="lg:col-span-5 w-full">
            <div className="relative rounded-2xl p-1 bg-gradient-to-b from-[#E5E7EB] to-transparent dark:from-[#1F2937] shadow-xl">
              <div className="bg-white dark:bg-[#111827] rounded-xl border border-[#E5E7EB] dark:border-[#1F2937] p-5 space-y-4">
                {/* Header bar */}
                <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB] dark:border-[#1F2937]">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#16A34A]" />
                    <span className="ml-2 text-xs font-semibold text-[#111827] dark:text-white">
                      FinCoach Overview
                    </span>
                  </div>
                  <Badge variant="success" size="sm" dot>
                    Active
                  </Badge>
                </div>

                {/* Key Stat Cards - No vertical wrapping allowed */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#1F2937]/50 border border-[#E5E7EB] dark:border-[#1F2937]">
                    <span className="text-[11px] font-medium text-[#64748B] dark:text-[#9CA3AF] block">
                      Total Balance
                    </span>
                    <span className="text-xl font-bold text-[#111827] dark:text-white tabular-nums whitespace-nowrap block mt-0.5">
                      ₹48,250
                    </span>
                    <span className="text-[10px] text-[#16A34A] font-semibold flex items-center gap-0.5 mt-1">
                      <TrendingUp className="w-3 h-3" /> +14.2% this mo
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#1F2937]/50 border border-[#E5E7EB] dark:border-[#1F2937]">
                    <span className="text-[11px] font-medium text-[#64748B] dark:text-[#9CA3AF] block">
                      Monthly Savings
                    </span>
                    <span className="text-xl font-bold text-[#625BEE] tabular-nums whitespace-nowrap block mt-0.5">
                      ₹18,500
                    </span>
                    <span className="text-[10px] text-[#64748B] dark:text-[#9CA3AF] block mt-1">
                      Target: ₹25,000
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#1F2937]/50 border border-[#E5E7EB] dark:border-[#1F2937]">
                    <span className="text-[11px] font-medium text-[#64748B] dark:text-[#9CA3AF] block">
                      Monthly Income
                    </span>
                    <span className="text-base font-bold text-[#111827] dark:text-white tabular-nums whitespace-nowrap block mt-0.5">
                      ₹65,000
                    </span>
                    <span className="text-[10px] text-[#16A34A] font-medium block mt-0.5">
                      Salary + Freelance
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#1F2937]/50 border border-[#E5E7EB] dark:border-[#1F2937]">
                    <span className="text-[11px] font-medium text-[#64748B] dark:text-[#9CA3AF] block">
                      Monthly Spent
                    </span>
                    <span className="text-base font-bold text-[#DC2626] tabular-nums whitespace-nowrap block mt-0.5">
                      ₹24,800
                    </span>
                    <span className="text-[10px] text-[#64748B] dark:text-[#9CA3AF] block mt-0.5">
                      38% of budget
                    </span>
                  </div>
                </div>

                {/* AI Assistant Preview Snippet */}
                <div className="p-3.5 rounded-xl bg-[#EEF2FF] dark:bg-[#625BEE]/15 border border-[#C7D2FE] dark:border-[#625BEE]/30 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#625BEE] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="text-xs space-y-1">
                    <span className="font-bold text-[#111827] dark:text-white block">
                      AI Coach Recommendation
                    </span>
                    <p className="text-[#64748B] dark:text-[#CBD5E1] leading-relaxed">
                      "You spent ₹1,200 less on dining out this week! Allocate this to your <strong>Emergency Cushion</strong> to reach ₹20k by Friday."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURES SECTION */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <Badge variant="primary">Comprehensive Platform</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] dark:text-white">
            Everything You Need to Master Your Money
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-[#9CA3AF]">
            Engineered with modern fintech principles to provide clear financial visibility and smart automated insights.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} hover className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] dark:bg-[#625BEE]/15 text-[#625BEE] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <Badge variant="neutral" size="sm">
                    {item.badge}
                  </Badge>
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#111827] dark:text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 3. HOW IT WORKS SECTION */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white dark:bg-[#111827] rounded-3xl p-8 sm:p-12 border border-[#E5E7EB] dark:border-[#1F2937]">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <Badge variant="primary">Simple 4-Step Process</Badge>
          <h2 className="text-3xl font-bold text-[#111827] dark:text-white">
            How FinCoach AI Works
          </h2>
          <p className="text-sm text-[#64748B] dark:text-[#9CA3AF]">
            Turn money anxiety into complete clarity with our structured financial pathway.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div key={s.num} className="relative p-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#1F2937]/50 border border-[#E5E7EB] dark:border-[#1F2937] space-y-3">
              <span className="text-2xl font-extrabold text-[#625BEE]/30 tabular-nums">
                {s.num}
              </span>
              <h3 className="text-sm font-bold text-[#111827] dark:text-white">
                {s.title}
              </h3>
              <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FREQUENTLY ASKED QUESTIONS */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-6">
        <div className="text-center space-y-2 mb-8">
          <Badge variant="primary">Got Questions?</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={faq.q}
              className="rounded-xl border border-[#E5E7EB] dark:border-[#1F2937] bg-white dark:bg-[#111827] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full p-4 text-left flex items-center justify-between text-sm font-semibold text-[#111827] dark:text-white cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#64748B] transition-transform ${
                    openFaq === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === i && (
                <div className="px-4 pb-4 text-xs text-[#64748B] dark:text-[#9CA3AF] leading-relaxed border-t border-[#F1F5F9] dark:border-[#1F2937] pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 5. PREMIUM CONVERSION CTA */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-r from-[#111827] via-[#1E1B4B] to-[#111827] text-white p-8 sm:p-14 text-center space-y-6 shadow-xl border border-[#312E81]">
          <h2 className="text-3xl sm:text-4xl font-extrabold max-w-2xl mx-auto leading-tight">
            Take Control of Your Personal Finances Today
          </h2>
          <p className="text-sm sm:text-base text-[#C7D2FE] max-w-xl mx-auto leading-relaxed">
            Join thousands of students and young professionals who use FinCoach AI to save more, spend consciously, and plan for the future.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button as={Link} to="/signup" variant="primary" size="lg" className="w-full sm:w-auto shadow-md whitespace-nowrap min-w-[160px]">
              Create Free Account <ArrowRight className="w-4 h-4 ml-2 shrink-0" />
            </Button>
            <Button as={Link} to="/login" variant="outline" size="lg" className="w-full sm:w-auto text-white border-white/20 hover:bg-white/10">
              Sign In
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
