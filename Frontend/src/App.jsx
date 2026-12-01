import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from './components/ui';
import { PublicLayout, DashboardLayout, ProtectedRoute } from './components/layout';
import { Login, Signup, ForgotPassword, Onboarding } from './pages/auth';
import {
  LandingPage,
  Features,
  About,
  HowItWorks,
  Contact,
  PrivacyPolicy,
  Terms,
} from './pages/public';
import DashboardOverview from './pages/dashboard/DashboardOverview';
import Expenses from './pages/dashboard/Expenses';
import Income from './pages/dashboard/Income';
import BudgetPlanner from './pages/dashboard/BudgetPlanner';
import SavingsGoals from './pages/dashboard/SavingsGoals';
import Analytics from './pages/dashboard/Analytics';
import Investments from './pages/dashboard/Investments';
import AIFinanceCoach from './pages/dashboard/AIFinanceCoach';
import BillScanner from './pages/dashboard/BillScanner';
import FinanceLearning from './pages/dashboard/FinanceLearning';
import Challenges from './pages/dashboard/Challenges';
import WhatIfSimulator from './pages/dashboard/WhatIfSimulator';
import ParentPortal from './pages/dashboard/ParentPortal';
import UserProfile from './pages/dashboard/UserProfile';
import Settings from './pages/dashboard/Settings';

function App() {
  return (
    <>
      <Routes>
        {/* Public Website Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/features" element={<Features />} />
          <Route path="/about" element={<About />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
        </Route>

        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/onboarding" element={<Onboarding />} />

        {/* Protected Dashboard Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardOverview />} />
            <Route path="/dashboard/expenses" element={<Expenses />} />
            <Route path="/dashboard/income" element={<Income />} />
            <Route path="/dashboard/budget" element={<BudgetPlanner />} />
            <Route path="/dashboard/savings" element={<SavingsGoals />} />
            <Route path="/dashboard/analytics" element={<Analytics />} />
            <Route path="/dashboard/investments" element={<Investments />} />
            <Route path="/dashboard/ai-coach" element={<AIFinanceCoach />} />
            <Route path="/dashboard/scan" element={<BillScanner />} />
            <Route path="/dashboard/learn" element={<FinanceLearning />} />
            <Route path="/dashboard/challenges" element={<Challenges />} />
            <Route path="/dashboard/simulator" element={<WhatIfSimulator />} />
            <Route path="/dashboard/parent" element={<ParentPortal />} />
            <Route path="/dashboard/profile" element={<UserProfile />} />
            <Route path="/dashboard/settings" element={<Settings />} />
          </Route>
        </Route>

        {/* 404 Catch-All */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Global Toast Notification Container */}
      <ToastContainer />
    </>
  );
}

export default App;
