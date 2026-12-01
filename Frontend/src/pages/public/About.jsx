import React from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  Target,
  Sparkles,
  Shield,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  Users,
} from 'lucide-react';
import { Button, Card, Badge } from '../../components/ui';

export const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto">
        <Badge variant="primary" className="mb-3">
          Our Purpose
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-text dark:text-dark-text tracking-tight">
          Empowering the Next Generation with Financial Confidence
        </h1>
        <p className="mt-4 text-sm sm:text-base text-text-secondary dark:text-dark-text-secondary leading-relaxed">
          We believe financial independence shouldn’t wait until you get your first credit card debt or mortgage. It should begin as an effortless, positive habit right from your student years.
        </p>
      </div>

      {/* Mission Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#0B2D5C] to-primary text-white p-8 sm:p-14 shadow-xl text-center">
        <p className="text-xs uppercase font-bold tracking-widest text-[#20C997] mb-2">
          Our Core Mission
        </p>
        <blockquote className="text-2xl sm:text-3xl font-bold max-w-2xl mx-auto leading-snug">
          "Make financial independence a habit from a young age."
        </blockquote>
        <p className="text-xs sm:text-sm text-slate-300 mt-4 max-w-xl mx-auto">
          FinCoach AI guides users through the foundational cycle:
          <br />
          <span className="font-semibold text-white">EARN → PLAN → SPEND → SAVE → LEARN → GROW</span>
        </p>
      </div>

      {/* Why We Built It */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <Badge variant="neutral" className="mb-2">
            The Problem We Solve
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-text dark:text-dark-text mb-4">
            Most Financial Apps Alienate Beginners
          </h2>
          <p className="text-xs sm:text-sm text-text-secondary dark:text-dark-text-secondary leading-relaxed mb-4">
            Schools teach calculus and biology, but almost never how to budget a monthly allowance, verify a digital UPI QR code, or harness the math of compound interest.
          </p>
          <p className="text-xs sm:text-sm text-text-secondary dark:text-dark-text-secondary leading-relaxed mb-6">
            When young adults download traditional banking or investing apps, they are bombarded with technical jargon, aggressive personal loan popups, and speculative crypto trading ads. FinCoach AI was built as the antidote: a clean, patient, and educational personal money assistant that genuinely wants you to succeed.
          </p>

          <div className="space-y-2.5">
            {[
              'Never sells loans, credit cards, or risky derivatives',
              'Speaks simple, friendly, encouraging everyday language',
              'Protects your student privacy with strict access permissions',
            ].map((pt) => (
              <div key={pt} className="flex items-center gap-2.5 text-xs text-brand-text dark:text-dark-text font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#20C997] shrink-0" />
                <span>{pt}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Card className="p-6 text-center">
            <h3 className="text-3xl font-extrabold text-primary mb-1">100%</h3>
            <p className="text-xs font-semibold text-brand-text dark:text-dark-text">Educational Focus</p>
            <p className="text-[11px] text-text-muted mt-1">Free from speculative trading pressures</p>
          </Card>
          <Card className="p-6 text-center">
            <h3 className="text-3xl font-extrabold text-[#20C997] mb-1">50/80/100</h3>
            <p className="text-xs font-semibold text-brand-text dark:text-dark-text">Early Alerts</p>
            <p className="text-[11px] text-text-muted mt-1">Warning thresholds before budget exhaustion</p>
          </Card>
          <Card className="p-6 text-center">
            <h3 className="text-3xl font-extrabold text-amber-500 mb-1">1-Tap</h3>
            <p className="text-xs font-semibold text-brand-text dark:text-dark-text">Bill Scanning</p>
            <p className="text-[11px] text-text-muted mt-1">Zero tedious manual spreadsheet entries</p>
          </Card>
          <Card className="p-6 text-center">
            <h3 className="text-3xl font-extrabold text-indigo-500 mb-1">24/7</h3>
            <p className="text-xs font-semibold text-brand-text dark:text-dark-text">AI Guidance</p>
            <p className="text-[11px] text-text-muted mt-1">Friendly answers to all money questions</p>
          </Card>
        </div>
      </div>

      {/* 5 Core Principles */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <Badge variant="primary" className="mb-2">
            Our DNA
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-text dark:text-dark-text">
            Our Guiding Principles
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <div className="w-10 h-10 rounded-xl bg-primary-light text-primary flex items-center justify-center mb-4">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-brand-text dark:text-dark-text mb-2">
              1. Simplicity Over Jargon
            </h3>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary leading-relaxed">
              If an 8th grader cannot understand our budget explanation, we rewrite it. Clear words lead to clear habits.
            </p>
          </Card>

          <Card className="p-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-brand-text dark:text-dark-text mb-2">
              2. Education Before Speculation
            </h3>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary leading-relaxed">
              We reward emergency cushion building and disciplined saving over get-rich-quick tips or high-risk trading schemes.
            </p>
          </Card>

          <Card className="p-6">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-4">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-brand-text dark:text-dark-text mb-2">
              3. Privacy & Student Dignity
            </h3>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary leading-relaxed">
              Your financial records belong exclusively to you. Even linked parent accounts require mutual consent and respect individual privacy.
            </p>
          </Card>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center pt-8 border-t border-border-light dark:border-dark-border">
        <h3 className="text-xl font-bold text-brand-text dark:text-dark-text mb-2">
          Start Your Money Journey with FinCoach AI
        </h3>
        <p className="text-xs text-text-secondary dark:text-dark-text-secondary mb-6">
          Free, beginner-friendly, and ready in 2 minutes.
        </p>
        <Button as={Link} to="/signup" variant="primary" size="md">
          Create Free Account <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  );
};

export default About;
