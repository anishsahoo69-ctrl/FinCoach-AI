import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  LayoutDashboard,
  Receipt,
  PieChart,
  BarChart3,
  Bot,
  Briefcase,
  Target,
  User,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Camera,
  BookOpen,
  Trophy,
  SlidersHorizontal,
  ShieldCheck,
  Shield,
  X,
} from 'lucide-react';
import { logout } from '../../store/authSlice';
import { toggleSidebar } from '../../store/uiSlice';

// Main Sidebar Navigation requested by user:
// 1. Dashboard
// 2. Budget Planner
// 3. Expense Tracker
// 4. Analytics
// 5. AI Finance Coach
// 6. Investments
// 7. Financial Goals
// 8. Profile
const primaryNavItems = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Budget Planner', path: '/dashboard/budget', icon: PieChart },
  { label: 'Expense Tracker', path: '/dashboard/expenses', icon: Receipt },
  { label: 'Analytics', path: '/dashboard/analytics', icon: BarChart3 },
  { label: 'AI Finance Coach', path: '/dashboard/ai-coach', icon: Bot, badge: 'AI' },
  { label: 'Investments', path: '/dashboard/investments', icon: Briefcase },
  { label: 'Financial Goals', path: '/dashboard/savings', icon: Target },
];

const secondaryNavItems = [
  { label: 'Scan Bills', path: '/dashboard/scan', icon: Camera },
  { label: 'Learning Center', path: '/dashboard/learn', icon: BookOpen },
  { label: 'Challenges', path: '/dashboard/challenges', icon: Trophy },
  { label: 'Simulator', path: '/dashboard/simulator', icon: SlidersHorizontal },
];

export const Sidebar = ({ mobileOpen = false, onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { sidebarOpen } = useSelector((state) => state.ui);

  const handleLogout = () => {
    onClose?.();
    dispatch(logout());
    navigate('/login');
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 backdrop-blur-xs lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed top-0 left-0 z-30 h-screen transition-all duration-300 bg-white dark:bg-[#111827] border-r border-[#E5E7EB] dark:border-[#1F2937] flex flex-col ${
          sidebarOpen ? 'w-64' : 'lg:w-20 w-64'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Sidebar Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-[#E5E7EB] dark:border-[#1F2937]">
          <NavLink to="/dashboard" onClick={onClose} className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-[#625BEE] flex items-center justify-center text-white shrink-0 shadow-xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            {(sidebarOpen || mobileOpen) && (
              <span className="text-base font-bold tracking-tight text-[#111827] dark:text-white truncate">
                FinCoach<span className="text-[#625BEE]">AI</span>
              </span>
            )}
          </NavLink>

          <button
            type="button"
            onClick={() => dispatch(toggleSidebar())}
            className="hidden lg:inline-flex p-1.5 rounded-lg text-[#94A3B8] hover:text-[#111827] dark:hover:text-white hover:bg-[#F1F5F9] dark:hover:bg-[#1F2937] cursor-pointer"
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-[#94A3B8] hover:text-[#111827] dark:hover:text-white hover:bg-[#F1F5F9] dark:hover:bg-[#1F2937] cursor-pointer"
            aria-label="Close navigation menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

      {/* Main Navigation Items */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-4">
        <div>
          {sidebarOpen && (
            <span className="px-3 text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider block mb-2">
              Main Menu
            </span>
          )}
          <nav className="space-y-1">
            {primaryNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/dashboard'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-[#625BEE] text-white font-semibold shadow-xs'
                        : 'text-[#64748B] dark:text-[#9CA3AF] hover:bg-[#F1F5F9] dark:hover:bg-[#1F2937] hover:text-[#111827] dark:hover:text-white'
                    } ${!sidebarOpen ? 'justify-center' : ''}`
                  }
                  title={!sidebarOpen ? item.label : undefined}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {sidebarOpen && <span className="truncate">{item.label}</span>}
                  {sidebarOpen && item.badge && (
                    <span className="ml-auto px-1.5 py-0.5 text-[10px] font-bold rounded-md bg-white/20 text-white">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Secondary Tools */}
        <div>
          {sidebarOpen && (
            <span className="px-3 text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider block mb-2">
              Financial Tools
            </span>
          )}
          <nav className="space-y-1">
            {secondaryNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-[#625BEE] text-white font-semibold shadow-xs'
                        : 'text-[#64748B] dark:text-[#9CA3AF] hover:bg-[#F1F5F9] dark:hover:bg-[#1F2937] hover:text-[#111827] dark:hover:text-white'
                    } ${!sidebarOpen ? 'justify-center' : ''}`
                  }
                  title={!sidebarOpen ? item.label : undefined}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {sidebarOpen && <span className="truncate">{item.label}</span>}
                </NavLink>
              );
            })}

            {user?.role === 'parent' && (
              <NavLink
                to="/dashboard/parent"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-[#625BEE] text-white'
                      : 'text-[#64748B] dark:text-[#9CA3AF] hover:bg-[#F1F5F9] dark:hover:bg-[#1F2937]'
                  } ${!sidebarOpen ? 'justify-center' : ''}`
                }
              >
                <Shield className="w-4 h-4 shrink-0 text-[#F59E0B]" />
                {sidebarOpen && <span>Parent Portal</span>}
              </NavLink>
            )}
          </nav>
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="p-3 border-t border-[#E5E7EB] dark:border-[#1F2937] space-y-1">
        <NavLink
          to="/dashboard/profile"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
              isActive
                ? 'bg-[#EEF2FF] text-[#625BEE] font-semibold dark:bg-[#625BEE]/20'
                : 'text-[#64748B] dark:text-[#9CA3AF] hover:bg-[#F1F5F9] dark:hover:bg-[#1F2937]'
            } ${!sidebarOpen ? 'justify-center' : ''}`
          }
          title={!sidebarOpen ? 'Profile' : undefined}
        >
          <User className="w-4 h-4 shrink-0" />
          {sidebarOpen && <span className="truncate">Profile</span>}
        </NavLink>

        <NavLink
          to="/dashboard/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
              isActive
                ? 'bg-[#EEF2FF] text-[#625BEE] font-semibold dark:bg-[#625BEE]/20'
                : 'text-[#64748B] dark:text-[#9CA3AF] hover:bg-[#F1F5F9] dark:hover:bg-[#1F2937]'
            } ${!sidebarOpen ? 'justify-center' : ''}`
          }
          title={!sidebarOpen ? 'Settings' : undefined}
        >
          <Settings className="w-4 h-4 shrink-0" />
          {sidebarOpen && <span className="truncate">Settings</span>}
        </NavLink>

        <button
          type="button"
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-[#DC2626] hover:bg-[#FEE2E2] dark:hover:bg-[#DC2626]/20 transition-colors cursor-pointer ${
            !sidebarOpen ? 'justify-center' : ''
          }`}
          title={!sidebarOpen ? 'Log Out' : undefined}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {sidebarOpen && <span>Log Out</span>}
        </button>
      </div>
    </aside>
    </>
  );
};

export default Sidebar;
