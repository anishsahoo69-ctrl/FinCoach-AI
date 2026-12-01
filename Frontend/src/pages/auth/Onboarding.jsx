import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Sparkles,
  Wallet,
  Target,
  PieChart,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  GraduationCap,
  Briefcase,
  Users,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { Button, Input, Card, Badge } from '../../components/ui';
import { completeOnboarding } from '../../store/authSlice';
import formatCurrency from '../../utils/formatCurrency';
import useToast from '../../hooks/useToast';

const GOAL_OPTIONS = [
  { id: 'emergency_fund', label: 'Emergency Fund', icon: '🛡️', desc: 'Safety net for unforeseen events' },
  { id: 'laptop', label: 'Buy a Laptop / PC', icon: '💻', desc: 'Tech upgrade for studies or work' },
  { id: 'smartphone', label: 'New Smartphone', icon: '📱', desc: 'Gadget upgrade goal' },
  { id: 'college_fees', label: 'College & Courses', icon: '🎓', desc: 'Educational fees or certifications' },
  { id: 'travel', label: 'Travel & Vacation', icon: '✈️', desc: 'Trip with friends or family' },
  { id: 'investments', label: 'Start Investing', icon: '📈', desc: 'Mutual funds & compounding growth' },
  { id: 'savings_habit', label: 'Build Regular Savings', icon: '💰', desc: 'Consistent 20% savings habit' },
];

const CATEGORY_OPTIONS = [
  { id: 'food', label: 'Food & Dining', icon: '🍔' },
  { id: 'travel', label: 'Travel & Commute', icon: '🚌' },
  { id: 'education', label: 'Books & Courses', icon: '📚' },
  { id: 'shopping', label: 'Shopping & Gear', icon: '🛍️' },
  { id: 'entertainment', label: 'Movies & Gaming', icon: '🎮' },
  { id: 'healthcare', label: 'Health & Wellness', icon: '💊' },
  { id: 'bills', label: 'Mobile & Subscriptions', icon: '📱' },
  { id: 'emergency', label: 'Emergency Cushion', icon: '🚨' },
];

export const Onboarding = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { toast } = useToast();

  const [currentStep, setCurrentStep] = useState(1);
  const [role, setRole] = useState(user?.role || 'student');
  const [monthlyIncome, setMonthlyIncome] = useState(role === 'student' ? 5000 : 35000);
  const [selectedGoals, setSelectedGoals] = useState(['emergency_fund', 'laptop']);
  const [selectedCategories, setSelectedCategories] = useState(['food', 'travel', 'education', 'entertainment']);

  // Budget allocations
  const [budgetAllocations, setBudgetAllocations] = useState({
    food: 1500,
    travel: 1000,
    education: 800,
    entertainment: 500,
    savings: 1000,
    emergency: 200,
  });

  const [loading, setLoading] = useState(false);

  // Recalculate default allocations when income changes
  const handleIncomeChange = (amount) => {
    const val = Number(amount) || 0;
    setMonthlyIncome(val);
    setBudgetAllocations({
      food: Math.round(val * 0.3),
      travel: Math.round(val * 0.15),
      education: Math.round(val * 0.15),
      entertainment: Math.round(val * 0.1),
      savings: Math.round(val * 0.2),
      emergency: Math.round(val * 0.1),
    });
  };

  const toggleGoal = (id) => {
    setSelectedGoals((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    );
  };

  const toggleCategory = (id) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleFinishOnboarding = async () => {
    setLoading(true);
    const totalAllocated = Object.values(budgetAllocations).reduce((sum, v) => sum + (Number(v) || 0), 0);

    const payload = {
      role,
      monthlyIncome: Number(monthlyIncome) || 0,
      financialGoals: selectedGoals,
      preferredCategories: selectedCategories,
      initialBudget: {
        monthlyBudget: totalAllocated > 0 ? totalAllocated : monthlyIncome,
        categoryBudgets: budgetAllocations,
      },
    };

    const result = await dispatch(completeOnboarding(payload));
    setLoading(false);

    if (completeOnboarding.fulfilled.match(result)) {
      toast({
        type: 'success',
        title: 'Onboarding Complete!',
        message: 'Your personal financial command center is ready.',
      });
      navigate('/dashboard', { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-background dark:bg-dark-bg transition-colors py-10 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Step Indicator Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Step {currentStep} of 7
            </span>
            <span className="text-text-muted">•</span>
            <span className="text-xs text-text-secondary dark:text-dark-text-secondary">
              Personal Setup
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden mb-6">
            <div
              className="bg-primary h-full rounded-full transition-all duration-300 ease-out"
              style={{ width: `${(currentStep / 7) * 100}%` }}
            />
          </div>
        </div>

        {/* Step 1: Welcome to FinCoach AI */}
        {currentStep === 1 && (
          <Card className="p-8 text-center shadow-lg">
            <div className="w-16 h-16 rounded-2xl bg-primary-light flex items-center justify-center text-primary mx-auto mb-5">
              <Sparkles className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-brand-text dark:text-dark-text mb-2">
              Welcome to FinCoach AI!
            </h2>
            <p className="text-sm text-text-secondary dark:text-dark-text-secondary max-w-md mx-auto mb-6">
              Your personal AI financial coach designed to help you track expenses, budget smartly, save consistently, and understand money without the stress.
            </p>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-dark-surface-hover/60 border border-border-light dark:border-dark-border text-left mb-6 space-y-2.5">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">
                The FinCoach AI Cycle
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-brand-text dark:text-dark-text">
                <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-dark-surface shadow-xs">1. EARN</span>
                <span>→</span>
                <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-dark-surface shadow-xs">2. PLAN</span>
                <span>→</span>
                <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-dark-surface shadow-xs">3. SPEND</span>
                <span>→</span>
                <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-dark-surface shadow-xs">4. SAVE</span>
                <span>→</span>
                <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-dark-surface shadow-xs">5. LEARN</span>
                <span>→</span>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500 text-white shadow-xs">6. GROW</span>
              </div>
            </div>

            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={() => setCurrentStep(2)}
            >
              Get Started <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Card>
        )}

        {/* Step 2: Select Financial Profile */}
        {currentStep === 2 && (
          <Card className="p-8 shadow-lg">
            <h2 className="text-xl font-bold text-brand-text dark:text-dark-text mb-1">
              Select Your Financial Profile
            </h2>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary mb-6">
              This helps the AI coach provide relevant guidance for your lifestyle and income pattern.
            </p>

            <div className="space-y-3 mb-6">
              {[
                {
                  id: 'student',
                  title: 'Student / College',
                  desc: 'Managing pocket money, study expenses, and building early savings habits.',
                  icon: GraduationCap,
                },
                {
                  id: 'professional',
                  title: 'Working Professional',
                  desc: 'Managing monthly salary, recurring bills, investments, and tax deductions.',
                  icon: Briefcase,
                },
                {
                  id: 'parent',
                  title: 'Parent / Family Monitor',
                  desc: 'Monitoring family goals, college savings, and student allowances.',
                  icon: Users,
                },
              ].map((item) => {
                const Icon = item.icon;
                const isSelected = role === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setRole(item.id)}
                    className={`p-4 rounded-xl border cursor-pointer flex items-start gap-4 transition-all ${
                      isSelected
                        ? 'border-primary bg-primary-light/40 dark:bg-primary-dark/30 ring-2 ring-primary/20'
                        : 'border-border-light dark:border-dark-border hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-dark-surface-hover text-text-secondary'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-brand-text dark:text-dark-text">
                          {item.title}
                        </h4>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-primary" />}
                      </div>
                      <p className="text-xs text-text-secondary dark:text-dark-text-secondary mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border-light dark:border-dark-border">
              <Button variant="ghost" size="sm" onClick={() => setCurrentStep(1)}>
                <ArrowLeft className="w-4 h-4 mr-1" /> Back
              </Button>
              <Button variant="primary" size="md" onClick={() => setCurrentStep(3)}>
                Next Step <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </Card>
        )}

        {/* Step 3: Enter Monthly Income or Pocket Money */}
        {currentStep === 3 && (
          <Card className="p-8 shadow-lg">
            <h2 className="text-xl font-bold text-brand-text dark:text-dark-text mb-1">
              {role === 'student' ? 'Monthly Pocket Money / Allowance' : 'Monthly Income'}
            </h2>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary mb-6">
              Enter the average amount you receive each month (from parents, stipend, or salary).
            </p>

            <div className="mb-6">
              <Input
                label={role === 'student' ? 'Monthly Pocket Money (₹)' : 'Monthly Net Income (₹)'}
                type="number"
                icon={Wallet}
                value={monthlyIncome}
                onChange={(e) => handleIncomeChange(e.target.value)}
                min="0"
                step="500"
              />

              {/* Quick Preset Buttons */}
              <div className="mt-3 flex flex-wrap gap-2">
                {(role === 'student'
                  ? [2000, 3000, 5000, 8000, 12000]
                  : [25000, 35000, 50000, 75000, 100000]
                ).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleIncomeChange(preset)}
                    className={`px-3 py-1 text-xs rounded-lg border transition-colors ${
                      monthlyIncome === preset
                        ? 'bg-primary text-white border-primary'
                        : 'bg-slate-50 dark:bg-dark-surface-hover border-border-light dark:border-dark-border text-brand-text dark:text-dark-text hover:border-primary'
                    }`}
                  >
                    {formatCurrency(preset)}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-primary-light/50 dark:bg-primary-dark/20 text-xs text-primary-dark dark:text-slate-200 flex items-start gap-3 mb-6">
              <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <p>
                FinCoach AI keeps this strictly private. We use this figure only to calculate your spending limits and savings rates.
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border-light dark:border-dark-border">
              <Button variant="ghost" size="sm" onClick={() => setCurrentStep(2)}>
                <ArrowLeft className="w-4 h-4 mr-1" /> Back
              </Button>
              <Button variant="primary" size="md" onClick={() => setCurrentStep(4)}>
                Next Step <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </Card>
        )}

        {/* Step 4: Select Financial Goals */}
        {currentStep === 4 && (
          <Card className="p-8 shadow-lg">
            <h2 className="text-xl font-bold text-brand-text dark:text-dark-text mb-1">
              Select Your Financial Goals
            </h2>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary mb-6">
              What are you saving for? Choose one or more targets to track on your dashboard.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {GOAL_OPTIONS.map((g) => {
                const isSelected = selectedGoals.includes(g.id);
                return (
                  <div
                    key={g.id}
                    onClick={() => toggleGoal(g.id)}
                    className={`p-3 rounded-xl border cursor-pointer flex items-start gap-3 transition-all ${
                      isSelected
                        ? 'border-primary bg-primary-light/40 dark:bg-primary-dark/30 ring-2 ring-primary/20'
                        : 'border-border-light dark:border-dark-border hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <span className="text-2xl">{g.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-brand-text dark:text-dark-text truncate">
                          {g.label}
                        </p>
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-primary" />}
                      </div>
                      <p className="text-[10px] text-text-muted mt-0.5 truncate">{g.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border-light dark:border-dark-border">
              <Button variant="ghost" size="sm" onClick={() => setCurrentStep(3)}>
                <ArrowLeft className="w-4 h-4 mr-1" /> Back
              </Button>
              <Button variant="primary" size="md" onClick={() => setCurrentStep(5)}>
                Next Step <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </Card>
        )}

        {/* Step 5: Select Preferred Spending Categories */}
        {currentStep === 5 && (
          <Card className="p-8 shadow-lg">
            <h2 className="text-xl font-bold text-brand-text dark:text-dark-text mb-1">
              Where Does Your Money Usually Go?
            </h2>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary mb-6">
              Select your frequent spending categories for faster one-tap expense logging.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {CATEGORY_OPTIONS.map((c) => {
                const isSelected = selectedCategories.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggleCategory(c.id)}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      isSelected
                        ? 'border-primary bg-primary-light/50 dark:bg-primary-dark/30 ring-2 ring-primary/20'
                        : 'border-border-light dark:border-dark-border hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-dark-surface'
                    }`}
                  >
                    <span className="text-2xl block mb-1">{c.icon}</span>
                    <span className="text-xs font-semibold text-brand-text dark:text-dark-text">
                      {c.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border-light dark:border-dark-border">
              <Button variant="ghost" size="sm" onClick={() => setCurrentStep(4)}>
                <ArrowLeft className="w-4 h-4 mr-1" /> Back
              </Button>
              <Button variant="primary" size="md" onClick={() => setCurrentStep(6)}>
                Next Step <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </Card>
        )}

        {/* Step 6: Set an Initial Monthly Budget */}
        {currentStep === 6 && (
          <Card className="p-8 shadow-lg">
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-xl font-bold text-brand-text dark:text-dark-text">
                Smart Initial Budget
              </h2>
              <Badge variant="primary">
                Total Income: {formatCurrency(monthlyIncome)}
              </Badge>
            </div>
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary mb-6">
              Here is an AI-suggested category allocation. You can adjust any amount to fit your plan.
            </p>

            <div className="space-y-3 mb-6">
              {Object.entries(budgetAllocations).map(([category, amount]) => (
                <div key={category} className="flex items-center justify-between gap-4">
                  <span className="text-xs font-medium text-brand-text dark:text-dark-text capitalize w-28">
                    {category}
                  </span>
                  <div className="flex-1">
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) =>
                        setBudgetAllocations({
                          ...budgetAllocations,
                          [category]: Number(e.target.value) || 0,
                        })
                      }
                      className="w-full text-xs py-1.5 px-3 rounded-lg border border-border-light dark:border-dark-border bg-white dark:bg-dark-surface"
                      min="0"
                      step="50"
                    />
                  </div>
                  <span className="text-xs text-text-muted w-14 text-right">
                    {monthlyIncome > 0 ? `${Math.round((amount / monthlyIncome) * 100)}%` : '0%'}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border-light dark:border-dark-border">
              <Button variant="ghost" size="sm" onClick={() => setCurrentStep(5)}>
                <ArrowLeft className="w-4 h-4 mr-1" /> Back
              </Button>
              <Button variant="primary" size="md" onClick={() => setCurrentStep(7)}>
                Review Summary <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </Card>
        )}

        {/* Step 7: Personalized Dashboard Summary & Launch */}
        {currentStep === 7 && (
          <Card className="p-8 shadow-lg">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-center text-brand-text dark:text-dark-text mb-1">
              Your Financial Plan is Ready!
            </h2>
            <p className="text-xs text-center text-text-secondary dark:text-dark-text-secondary mb-6">
              Here is your personalized roadmap. You can tweak everything later from your settings.
            </p>

            <div className="space-y-4 mb-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-dark-surface-hover border border-border-light dark:border-dark-border text-center">
                  <p className="text-[10px] text-text-muted uppercase">Profile</p>
                  <p className="text-xs font-bold text-brand-text dark:text-dark-text capitalize mt-0.5">
                    {role}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-dark-surface-hover border border-border-light dark:border-dark-border text-center">
                  <p className="text-[10px] text-text-muted uppercase">Monthly Income</p>
                  <p className="text-xs font-bold text-primary mt-0.5">
                    {formatCurrency(monthlyIncome)}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-dark-surface-hover border border-border-light dark:border-dark-border text-center">
                  <p className="text-[10px] text-text-muted uppercase">Active Goals</p>
                  <p className="text-xs font-bold text-emerald-600 mt-0.5">
                    {selectedGoals.length} Target(s)
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-primary-light/40 dark:bg-primary-dark/20 border border-primary/20 space-y-1">
                <p className="text-xs font-bold text-primary">AI Coach First Tip:</p>
                <p className="text-xs text-brand-text dark:text-slate-300">
                  Aim to save at least 20% ({formatCurrency(monthlyIncome * 0.2)}) right after receiving your allowance/salary before discretionary spending!
                </p>
              </div>
            </div>

            <Button
              variant="primary"
              size="lg"
              fullWidth
              loading={loading}
              onClick={handleFinishOnboarding}
            >
              Launch My Dashboard <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
