import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Bell, Sun, Moon, Search, Calendar, ChevronDown, CheckCircle, ShieldCheck } from 'lucide-react';
import Sidebar from './Sidebar';
import { Avatar, Badge } from '../ui';
import { toggleDarkMode } from '../../store/uiSlice';

const titleMap = {
  '/dashboard': 'Dashboard Overview',
  '/dashboard/expenses': 'Expense Tracker',
  '/dashboard/income': 'Income Management',
  '/dashboard/budget': 'Weekly & Monthly Budget Planner',
  '/dashboard/savings': 'Financial & Savings Goals',
  '/dashboard/analytics': 'Financial Analytics',
  '/dashboard/ai-coach': 'AI Finance Coach',
  '/dashboard/investments': 'Investment Portfolio',
  '/dashboard/scan': 'Bill & Receipt Scanner',
  '/dashboard/learn': 'Financial Learning Center',
  '/dashboard/challenges': 'Gamified Challenges & Streaks',
  '/dashboard/simulator': 'What-If Financial Simulator',
  '/dashboard/profile': 'User Profile & Settings',
  '/dashboard/settings': 'Preferences & Settings',
  '/dashboard/parent': 'Parent Monitoring Portal',
};

export const DashboardLayout = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { sidebarOpen, darkMode } = useSelector((state) => state.ui);
  const [showNotifications, setShowNotifications] = useState(false);

  const currentTitle = titleMap[location.pathname] || 'Dashboard';

  // Format current date nicely
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  // Time-based greeting
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="min-h-screen bg-[#F7F8FC] dark:bg-[#0B0F19] text-[#111827] dark:text-[#F9FAFB] transition-colors duration-200">
      <Sidebar />

      {/* Main Container */}
      <div
        className={`transition-all duration-300 min-h-screen flex flex-col ${
          sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'
        }`}
      >
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-20 h-16 bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md border-b border-[#E5E7EB] dark:border-[#1F2937] px-4 sm:px-6 flex items-center justify-between">
          {/* Left Title & Personalized Greeting */}
          <div className="flex flex-col">
            <h1 className="text-base sm:text-lg font-bold text-[#111827] dark:text-white leading-tight">
              {currentTitle}
            </h1>
            <div className="flex items-center gap-2 text-[11px] text-[#64748B] dark:text-[#9CA3AF]">
              <span>{greeting}, {user?.name?.split(' ')[0] || 'Member'}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#94A3B8]" />
                {currentDate}
              </span>
            </div>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3">
            {/* Quick Search */}
            <div className="hidden md:flex items-center relative">
              <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 pointer-events-none" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-9 pr-3 py-1.5 text-xs rounded-xl bg-[#F1F5F9] dark:bg-[#1F2937] border border-transparent focus:border-[#625BEE] focus:bg-white dark:focus:bg-[#111827] focus:outline-none w-48 transition-all"
              />
            </div>

            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={() => dispatch(toggleDarkMode())}
              className="p-2 text-[#64748B] hover:text-[#111827] dark:text-[#9CA3AF] dark:hover:text-white rounded-xl hover:bg-[#F1F5F9] dark:hover:bg-[#1F2937] transition-colors cursor-pointer"
              title="Toggle theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-[#F59E0B]" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Notifications with Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 text-[#64748B] hover:text-[#111827] dark:text-[#9CA3AF] dark:hover:text-white rounded-xl hover:bg-[#F1F5F9] dark:hover:bg-[#1F2937] relative transition-colors cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#625BEE] ring-2 ring-white dark:ring-[#111827]" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-[#1F2937] shadow-xl p-4 z-50 space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-[#E5E7EB] dark:border-[#1F2937]">
                    <span className="text-xs font-bold text-[#111827] dark:text-white">Notifications</span>
                    <span className="text-[10px] text-[#625BEE] font-semibold cursor-pointer">Mark all as read</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-[#EEF2FF] dark:bg-[#625BEE]/15 border border-[#C7D2FE] dark:border-[#625BEE]/30">
                      <p className="font-semibold text-[#111827] dark:text-white text-[11px]">AI Insight Ready</p>
                      <p className="text-[11px] text-[#64748B] dark:text-[#9CA3AF]">You saved ₹650 on food this week!</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#1F2937]/50 border border-[#E5E7EB] dark:border-[#1F2937]">
                      <p className="font-semibold text-[#111827] dark:text-white text-[11px]">Budget On Track</p>
                      <p className="text-[11px] text-[#64748B] dark:text-[#9CA3AF]">You've spent 42% of your monthly budget.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Avatar */}
            <div className="flex items-center gap-2 pl-2 border-l border-[#E5E7EB] dark:border-[#1F2937]">
              <Avatar name={user?.name || 'User'} size="sm" className="bg-[#625BEE] text-white" />
              <div className="hidden sm:block text-left">
                <span className="text-xs font-semibold text-[#111827] dark:text-white block leading-tight">
                  {user?.name || 'FinCoach User'}
                </span>
                <span className="text-[10px] text-[#64748B] dark:text-[#9CA3AF] capitalize block">
                  {user?.role || 'Student'}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
