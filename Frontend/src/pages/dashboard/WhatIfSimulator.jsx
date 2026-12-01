import React, { useState, useMemo } from 'react';
import { Calculator, TrendingUp, DollarSign, Calendar, AlertCircle, Info, RefreshCw } from 'lucide-react';
import { Card, Button, Input, Badge } from '../../components/ui';
import formatCurrency from '../../utils/formatCurrency';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

export default function WhatIfSimulator() {
  const [monthlyAmount, setMonthlyAmount] = useState(2000);
  const [years, setYears] = useState(5);
  const [returnRate, setReturnRate] = useState(12); // Expected annual return in %
  const [inflationRate, setInflationRate] = useState(6); // Inflation in %

  // Calculate projected growth over time (month-by-month or year-by-year)
  const projectionData = useMemo(() => {
    const data = [];
    const monthlyRate = returnRate / 100 / 12;
    const monthlyInflation = inflationRate / 100 / 12;

    let totalInvested = 0;
    let compoundValue = 0;
    let simpleSavings = 0;
    let inflationAdjustedValue = 0;

    const totalMonths = years * 12;

    for (let m = 1; m <= totalMonths; m++) {
      totalInvested += monthlyAmount;
      simpleSavings += monthlyAmount;

      // Compound interest on regular monthly deposits (SIP)
      compoundValue = (compoundValue + monthlyAmount) * (1 + monthlyRate);

      // Real value adjusted for inflation
      inflationAdjustedValue = compoundValue / Math.pow(1 + monthlyInflation, m);

      // Sample points (yearly or bi-monthly depending on span)
      if (m % 12 === 0 || m === totalMonths) {
        data.push({
          year: `Yr ${m / 12}`,
          invested: Math.round(totalInvested),
          simple: Math.round(simpleSavings),
          compound: Math.round(compoundValue),
          realValue: Math.round(inflationAdjustedValue),
        });
      }
    }
    return data;
  }, [monthlyAmount, years, returnRate, inflationRate]);

  const finalResult = projectionData[projectionData.length - 1] || {
    invested: 0,
    compound: 0,
    realValue: 0,
  };

  const wealthGain = finalResult.compound - finalResult.invested;

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-brand-text dark:text-dark-text">What-If Financial Simulator</h1>
        <p className="text-sm text-text-secondary dark:text-dark-text-secondary mt-1">
          Explore the magic of compound interest and visualize how disciplined monthly savings grow into substantial wealth over time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls Column */}
        <Card className="p-6 space-y-5 lg:col-span-1">
          <div className="flex items-center gap-2 pb-3 border-b border-border dark:border-dark-border">
            <Calculator className="w-5 h-5 text-primary" />
            <h2 className="font-semibold text-brand-text dark:text-dark-text">Parameters</h2>
          </div>

          {/* Monthly Investment */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-text-secondary dark:text-dark-text-secondary">Monthly Savings:</span>
              <span className="font-bold text-primary">{formatCurrency(monthlyAmount)}</span>
            </div>
            <input
              type="range"
              min="500"
              max="50000"
              step="500"
              value={monthlyAmount}
              onChange={(e) => setMonthlyAmount(Number(e.target.value))}
              className="w-full accent-primary cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-text-muted dark:text-dark-text-muted">
              <span>₹500</span>
              <span>₹25k</span>
              <span>₹50k</span>
            </div>
          </div>

          {/* Time Horizon */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-text-secondary dark:text-dark-text-secondary">Duration:</span>
              <span className="font-bold text-primary">{years} Years</span>
            </div>
            <input
              type="range"
              min="1"
              max="25"
              step="1"
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full accent-primary cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-text-muted dark:text-dark-text-muted">
              <span>1 Yr</span>
              <span>10 Yrs</span>
              <span>25 Yrs</span>
            </div>
          </div>

          {/* Return Rate */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-text-secondary dark:text-dark-text-secondary">Expected Return (p.a.):</span>
              <span className="font-bold text-success">{returnRate}%</span>
            </div>
            <input
              type="range"
              min="4"
              max="20"
              step="0.5"
              value={returnRate}
              onChange={(e) => setReturnRate(Number(e.target.value))}
              className="w-full accent-success cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-text-muted dark:text-dark-text-muted">
              <span>4% (Savings)</span>
              <span>12% (Index/Mutual)</span>
              <span>20% (Equity)</span>
            </div>
          </div>

          {/* Presets */}
          <div className="pt-2">
            <label className="text-xs font-semibold text-text-secondary dark:text-dark-text-secondary uppercase tracking-wider block mb-2">
              Quick Scenarios
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { setMonthlyAmount(1000); setYears(3); setReturnRate(7); }}
                className="p-2 text-xs text-left rounded-lg bg-surface-secondary dark:bg-dark-surface-secondary hover:bg-primary/10 hover:text-primary transition-colors border border-border dark:border-dark-border"
              >
                <div className="font-semibold">Student Emergency</div>
                <div className="text-[10px] text-text-muted dark:text-dark-text-muted">₹1k/mo · 3 yrs @ 7%</div>
              </button>
              <button
                onClick={() => { setMonthlyAmount(3000); setYears(5); setReturnRate(12); }}
                className="p-2 text-xs text-left rounded-lg bg-surface-secondary dark:bg-dark-surface-secondary hover:bg-primary/10 hover:text-primary transition-colors border border-border dark:border-dark-border"
              >
                <div className="font-semibold">First SIP Fund</div>
                <div className="text-[10px] text-text-muted dark:text-dark-text-muted">₹3k/mo · 5 yrs @ 12%</div>
              </button>
              <button
                onClick={() => { setMonthlyAmount(5000); setYears(10); setReturnRate(14); }}
                className="p-2 text-xs text-left rounded-lg bg-surface-secondary dark:bg-dark-surface-secondary hover:bg-primary/10 hover:text-primary transition-colors border border-border dark:border-dark-border"
              >
                <div className="font-semibold">Career Booster</div>
                <div className="text-[10px] text-text-muted dark:text-dark-text-muted">₹5k/mo · 10 yrs @ 14%</div>
              </button>
              <button
                onClick={() => { setMonthlyAmount(10000); setYears(15); setReturnRate(12); }}
                className="p-2 text-xs text-left rounded-lg bg-surface-secondary dark:bg-dark-surface-secondary hover:bg-primary/10 hover:text-primary transition-colors border border-border dark:border-dark-border"
              >
                <div className="font-semibold">Long-Term Wealth</div>
                <div className="text-[10px] text-text-muted dark:text-dark-text-muted">₹10k/mo · 15 yrs @ 12%</div>
              </button>
            </div>
          </div>
        </Card>

        {/* Projection Chart & Summary */}
        <div className="space-y-6 lg:col-span-2">
          {/* Key Stat Cards */}
          <div className="grid grid-cols-3 gap-3">
            <Card className="p-4 text-center">
              <span className="text-xs text-text-secondary dark:text-dark-text-secondary">Total Invested</span>
              <p className="text-lg font-bold text-brand-text dark:text-dark-text mt-1">
                {formatCurrency(finalResult.invested)}
              </p>
            </Card>
            <Card className="p-4 text-center border-l-4 border-l-success">
              <span className="text-xs text-text-secondary dark:text-dark-text-secondary">Expected Wealth</span>
              <p className="text-lg font-bold text-success mt-1">
                {formatCurrency(finalResult.compound)}
              </p>
            </Card>
            <Card className="p-4 text-center border-l-4 border-l-primary">
              <span className="text-xs text-text-secondary dark:text-dark-text-secondary">Wealth Created</span>
              <p className="text-lg font-bold text-primary mt-1">
                +{formatCurrency(wealthGain)}
              </p>
            </Card>
          </div>

          {/* Area Chart */}
          <Card className="p-6">
            <h3 className="font-bold text-brand-text dark:text-dark-text mb-4">
              Growth Trajectory: Invested vs Compounded
            </h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={projectionData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCompound" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#20C997" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#20C997" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0866D5" stopOpacity={0.6} />
                      <stop offset="95%" stopColor="#0866D5" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="year" stroke="#888888" fontSize={12} tickLine={false} />
                  <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    tickFormatter={(val) => `₹${(val / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    formatter={(val) => [formatCurrency(val), '']}
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    }}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="compound"
                    name="Compounded Value"
                    stroke="#20C997"
                    fillOpacity={1}
                    fill="url(#colorCompound)"
                  />
                  <Area
                    type="monotone"
                    dataKey="invested"
                    name="Total Invested"
                    stroke="#0866D5"
                    fillOpacity={1}
                    fill="url(#colorInvested)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Educational Insight Banner */}
          <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 flex items-start gap-3">
            <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="text-xs text-brand-text dark:text-dark-text space-y-1">
              <span className="font-semibold block">Key Takeaway for Students:</span>
              <p>
                In {years} years, by investing just {formatCurrency(monthlyAmount)}/month, your personal contributions of{' '}
                <strong>{formatCurrency(finalResult.invested)}</strong> generate an estimated extra{' '}
                <strong className="text-success">{formatCurrency(wealthGain)}</strong> purely through compounding interest.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
