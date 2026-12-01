import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Menu, X, Sun, Moon, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '../ui';
import { toggleDarkMode } from '../../store/uiSlice';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { darkMode } = useSelector((state) => state.ui);

  const navLinks = [
    { label: 'Features', path: '/features' },
    { label: 'About', path: '/about' },
    { label: 'How It Works', path: '/how-it-works' },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/90 dark:bg-[#111827]/90 border-b border-[#E5E7EB] dark:border-[#1F2937] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-[#625BEE] flex items-center justify-center text-white shadow-xs group-hover:bg-[#5046E5] transition-colors">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-[#111827] dark:text-white">
              FinCoach<span className="text-[#625BEE]">AI</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#625BEE] font-semibold'
                      : 'text-[#64748B] hover:text-[#111827] dark:text-[#9CA3AF] dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={() => dispatch(toggleDarkMode())}
              className="p-2 text-[#64748B] hover:text-[#111827] dark:text-[#9CA3AF] dark:hover:text-white rounded-lg hover:bg-[#F1F5F9] dark:hover:bg-[#1F2937] transition-colors cursor-pointer"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-4 h-4 text-[#F59E0B]" /> : <Moon className="w-4 h-4" />}
            </button>

            {isAuthenticated ? (
              <Button as={Link} to="/dashboard" variant="primary" size="sm">
                Go to Dashboard <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            ) : (
              <>
                <Button as={Link} to="/login" variant="ghost" size="sm">
                  Log in
                </Button>
                <Button as={Link} to="/signup" variant="primary" size="sm">
                  Get Started
                </Button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => dispatch(toggleDarkMode())}
              className="p-2 text-[#64748B] rounded-lg hover:bg-[#F1F5F9] dark:hover:bg-[#1F2937]"
            >
              {darkMode ? <Sun className="w-4 h-4 text-[#F59E0B]" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#64748B] rounded-lg hover:bg-[#F1F5F9] dark:hover:bg-[#1F2937]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#E5E7EB] dark:border-[#1F2937] bg-white dark:bg-[#111827] px-4 pt-3 pb-5 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium py-2 text-[#64748B] hover:text-[#111827] dark:text-[#9CA3AF] dark:hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-[#E5E7EB] dark:border-[#1F2937] flex flex-col gap-2">
            {isAuthenticated ? (
              <Button as={Link} to="/dashboard" variant="primary" fullWidth onClick={() => setMobileMenuOpen(false)}>
                Go to Dashboard
              </Button>
            ) : (
              <>
                <Button as={Link} to="/login" variant="outline" fullWidth onClick={() => setMobileMenuOpen(false)}>
                  Log in
                </Button>
                <Button as={Link} to="/signup" variant="primary" fullWidth onClick={() => setMobileMenuOpen(false)}>
                  Get Started
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
