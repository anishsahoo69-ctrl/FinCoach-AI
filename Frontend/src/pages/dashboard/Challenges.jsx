import React, { useState } from 'react';
import { Trophy, Zap, Calendar, CheckCircle, Lock, Clock, Star, Gift, Flame } from 'lucide-react';
import { Card, Badge, ProgressBar } from '../../components/ui';

const STORAGE_KEY = 'fincoach_challenges';

const CHALLENGES = [
  // Daily
  {
    id: 'daily-log',
    type: 'Daily',
    icon: '📝',
    title: 'Log Today\'s Expenses',
    description: 'Record at least one expense today to keep your log up to date.',
    xp: 20,
    target: 1,
    unit: 'entry',
    difficulty: 'Easy',
    badge: '📓',
  },
  {
    id: 'daily-no-impulse',
    type: 'Daily',
    icon: '🛑',
    title: 'No Impulse Buy Today',
    description: 'Complete the day without an unplanned "want" purchase.',
    xp: 30,
    target: 1,
    unit: 'day',
    difficulty: 'Medium',
    badge: '🧘',
  },
  {
    id: 'daily-coffee',
    type: 'Daily',
    icon: '☕',
    title: 'Skip the Café',
    description: 'Make tea/coffee at home instead of buying outside today.',
    xp: 25,
    target: 1,
    unit: 'day',
    difficulty: 'Easy',
    badge: '🏡',
  },

  // Weekly
  {
    id: 'weekly-budget',
    type: 'Weekly',
    icon: '📊',
    title: 'Stay Under Weekly Budget',
    description: 'Keep total spending under your weekly budget allocation for all 7 days.',
    xp: 100,
    target: 7,
    unit: 'days',
    difficulty: 'Medium',
    badge: '🏆',
  },
  {
    id: 'weekly-savings',
    type: 'Weekly',
    icon: '🏦',
    title: 'Contribute to a Savings Goal',
    description: 'Make at least one contribution to any active savings goal this week.',
    xp: 80,
    target: 1,
    unit: 'contribution',
    difficulty: 'Easy',
    badge: '💰',
  },
  {
    id: 'weekly-learn',
    type: 'Weekly',
    icon: '📚',
    title: 'Complete 2 Lessons',
    description: 'Finish any 2 lessons in the Financial Learning Center.',
    xp: 90,
    target: 2,
    unit: 'lessons',
    difficulty: 'Medium',
    badge: '🎓',
  },

  // Monthly
  {
    id: 'monthly-track',
    type: 'Monthly',
    icon: '📅',
    title: '30-Day Streak',
    description: 'Log expenses every single day for a full month.',
    xp: 500,
    target: 30,
    unit: 'days',
    difficulty: 'Hard',
    badge: '🔥',
  },
  {
    id: 'monthly-save-20',
    type: 'Monthly',
    icon: '💎',
    title: 'Save 20% of Income',
    description: 'Ensure your monthly savings reach at least 20% of your total income.',
    xp: 400,
    target: 1,
    unit: 'month',
    difficulty: 'Hard',
    badge: '👑',
  },
  {
    id: 'monthly-no-debt',
    type: 'Monthly',
    icon: '✅',
    title: 'Zero Debt Month',
    description: 'Complete the month without taking any new loans or credit card debt.',
    xp: 300,
    target: 1,
    unit: 'month',
    difficulty: 'Medium',
    badge: '🛡️',
  },
];

const DIFFICULTY_COLORS = { Easy: 'success', Medium: 'warning', Hard: 'danger' };
const TYPE_COLORS = { Daily: 'primary', Weekly: 'warning', Monthly: 'danger' };

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function ChallengeCard({ challenge, prog, onClaim }) {
  const { id, icon, title, description, xp, target, unit, difficulty, badge, type } = challenge;
  const claimed = prog?.claimed;
  const current = prog?.current || 0;
  const pct = Math.min(100, Math.round((current / target) * 100));
  const isComplete = current >= target && !claimed;

  return (
    <Card className={`p-5 transition-all ${claimed ? 'opacity-70 ring-1 ring-success/40' : isComplete ? 'ring-2 ring-success shadow-md' : ''}`}>
      <div className="flex items-start gap-4">
        <div className="text-3xl flex-shrink-0">{icon}</div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-sm font-bold text-brand-text dark:text-dark-text">{title}</span>
            {claimed && <CheckCircle className="w-4 h-4 text-success" />}
          </div>
          <p className="text-xs text-text-secondary dark:text-dark-text-secondary mb-3">{description}</p>

          {/* Progress */}
          <div className="mb-3">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-text-secondary dark:text-dark-text-secondary">
                {current} / {target} {unit}
              </span>
              <span className="font-semibold text-primary">{pct}%</span>
            </div>
            <ProgressBar value={pct} color={claimed ? 'success' : isComplete ? 'success' : 'primary'} />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={TYPE_COLORS[type]} size="sm">{type}</Badge>
            <Badge variant={DIFFICULTY_COLORS[difficulty]} size="sm">{difficulty}</Badge>
            <span className="flex items-center gap-1 text-xs text-warning font-semibold">
              <Zap className="w-3 h-3" />+{xp} XP
            </span>
            {claimed && (
              <span className="text-xs font-medium text-success flex items-center gap-1">
                <Gift className="w-3 h-3" />Badge earned: {badge}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Action */}
      <div className="mt-4">
        {claimed ? (
          <div className="text-center py-2 text-xs font-medium text-success">
            ✓ Challenge Complete · Badge: {badge}
          </div>
        ) : isComplete ? (
          <button
            onClick={() => onClaim(id, xp)}
            className="w-full py-2 rounded-lg bg-success text-white text-sm font-semibold hover:bg-success/90 flex items-center justify-center gap-2"
          >
            <Gift className="w-4 h-4" />
            Claim Reward (+{xp} XP · {badge})
          </button>
        ) : (
          <button
            onClick={() => onClaim(id, xp, true)} // simulate progress
            className="w-full py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20"
          >
            Mark Progress (+1 {unit})
          </button>
        )}
      </div>
    </Card>
  );
}

export default function Challenges() {
  const [progressMap, setProgressMap] = useState(getProgress);
  const [filter, setFilter] = useState('All');
  const [notification, setNotification] = useState('');

  const totalXP = Object.entries(progressMap)
    .filter(([, v]) => v?.claimed)
    .reduce((sum, [id]) => {
      const ch = CHALLENGES.find((c) => c.id === id);
      return sum + (ch?.xp || 0);
    }, 0);

  const totalBadges = Object.values(progressMap).filter((v) => v?.claimed).length;
  const streak = 7; // Static for demo — would come from backend in production

  const handleClaim = (id, xp, incrementOnly = false) => {
    setProgressMap((prev) => {
      const ch = CHALLENGES.find((c) => c.id === id);
      const current = prev[id]?.current || 0;
      const newCurrent = incrementOnly ? current + 1 : current;
      const claimed = !incrementOnly && newCurrent >= (ch?.target || 1) ? true : (prev[id]?.claimed || false);
      const updated = { ...prev, [id]: { current: newCurrent, claimed } };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

      if (claimed && !prev[id]?.claimed) {
        setNotification(`🎉 Badge earned! +${xp} XP added to your profile!`);
        setTimeout(() => setNotification(''), 4000);
      }
      return updated;
    });
  };

  const types = ['All', 'Daily', 'Weekly', 'Monthly'];
  const filtered = filter === 'All' ? CHALLENGES : CHALLENGES.filter((c) => c.type === filter);

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-brand-text dark:text-dark-text">Challenges & Streaks</h1>
        <p className="text-sm text-text-secondary dark:text-dark-text-secondary mt-1">
          Complete financial missions to earn XP, badges, and bragging rights!
        </p>
      </div>

      {/* Notification */}
      {notification && (
        <div className="p-4 bg-success/10 border border-success/30 rounded-xl text-success text-sm font-medium flex items-center gap-2">
          <Trophy className="w-4 h-4" /> {notification}
        </div>
      )}

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 text-center">
          <div className="flex items-center justify-center mb-1">
            <Zap className="w-5 h-5 text-warning mr-1" />
          </div>
          <p className="text-2xl font-bold text-brand-text dark:text-dark-text">{totalXP}</p>
          <p className="text-xs text-text-secondary dark:text-dark-text-secondary">Total XP</p>
        </Card>
        <Card className="p-4 text-center">
          <div className="flex items-center justify-center mb-1">
            <Star className="w-5 h-5 text-warning mr-1" />
          </div>
          <p className="text-2xl font-bold text-brand-text dark:text-dark-text">{totalBadges}</p>
          <p className="text-xs text-text-secondary dark:text-dark-text-secondary">Badges Earned</p>
        </Card>
        <Card className="p-4 text-center">
          <div className="flex items-center justify-center mb-1">
            <Flame className="w-5 h-5 text-danger mr-1" />
          </div>
          <p className="text-2xl font-bold text-brand-text dark:text-dark-text">{streak}</p>
          <p className="text-xs text-text-secondary dark:text-dark-text-secondary">Day Streak</p>
        </Card>
      </div>

      {/* Level Progress */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-brand-text dark:text-dark-text flex items-center gap-2">
            <Trophy className="w-4 h-4 text-warning" />
            {totalXP < 200 ? 'Rookie' : totalXP < 500 ? 'Apprentice' : totalXP < 1000 ? 'Saver' : totalXP < 2000 ? 'Investor' : 'FinCoach Pro'}
          </span>
          <span className="text-xs text-text-secondary dark:text-dark-text-secondary">
            {totalXP} / {totalXP < 200 ? 200 : totalXP < 500 ? 500 : totalXP < 1000 ? 1000 : 2000} XP to next level
          </span>
        </div>
        <ProgressBar
          value={totalXP < 200 ? (totalXP / 200) * 100 : totalXP < 500 ? ((totalXP - 200) / 300) * 100 : totalXP < 1000 ? ((totalXP - 500) / 500) * 100 : ((totalXP - 1000) / 1000) * 100}
          color="warning"
        />
      </Card>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {types.map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              filter === t ? 'bg-primary text-white' : 'bg-surface-secondary dark:bg-dark-surface-secondary text-text-secondary dark:text-dark-text-secondary hover:bg-primary/10 hover:text-primary'
            }`}
          >
            {t === 'Daily' && <Calendar className="w-3 h-3" />}
            {t === 'Weekly' && <Clock className="w-3 h-3" />}
            {t === 'Monthly' && <Trophy className="w-3 h-3" />}
            {t}
          </button>
        ))}
      </div>

      {/* Challenges Grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((challenge) => (
          <ChallengeCard
            key={challenge.id}
            challenge={challenge}
            prog={progressMap[challenge.id]}
            onClaim={handleClaim}
          />
        ))}
      </div>

      <p className="text-xs text-center text-text-muted dark:text-dark-text-muted">
        💡 Challenge progress resets daily/weekly/monthly. Complete them consistently to maximize XP and unlock special badges.
      </p>
    </div>
  );
}
