import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Mail, Lock, ArrowRight, Eye, EyeOff, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Button, Input, Card } from '../../components/ui';
import { loginUser, clearError, setDemoAuth } from '../../store/authSlice';
import useToast from '../../hooks/useToast';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [formErrors, setFormErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { toast, error: toastError } = useToast();
  const { loading, error } = useSelector((state) => state.auth);

  const from = location.state?.from?.pathname || '/dashboard';

  const validate = () => {
    const errors = {};
    if (!email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Enter a valid email address';
    }
    if (!password) {
      errors.password = 'Password is required';
    } else if (password.length < 8) {
      errors.password = 'Password must be at least 8 characters';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    dispatch(clearError());
    const resultAction = await dispatch(loginUser({ email: email.trim().toLowerCase(), password }));

    if (loginUser.fulfilled.match(resultAction)) {
      toast({
        type: 'success',
        title: 'Welcome Back!',
        message: `Logged in as ${resultAction.payload.user?.name}`,
      });

      if (!resultAction.payload.user?.onboardingCompleted) {
        navigate('/onboarding', { replace: true });
      } else {
        navigate(from, { replace: true });
      }
    } else {
      toastError('Login Failed', resultAction.payload || 'Invalid email or password');
    }
  };

  const handleDemoLogin = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    dispatch(setDemoAuth());
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 bg-[#F7F8FC] dark:bg-[#0B0F19]">
      <div className="w-full max-w-md">
        {/* Brand header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#625BEE] flex items-center justify-center text-white shadow-xs">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-[#111827] dark:text-white">
              FinCoach<span className="text-[#625BEE]">AI</span>
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-[#111827] dark:text-white tracking-tight">
            Welcome back
          </h1>
          <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] mt-1">
            Access your financial dashboard and AI recommendations
          </p>
        </div>

        {/* Login Card */}
        <Card className="p-8 shadow-xs border-[#E5E7EB] dark:border-[#1F2937]">
          {error && (
            <div className="mb-5 p-3 rounded-xl bg-[#FEE2E2] dark:bg-[#DC2626]/15 border border-[#FECACA] dark:border-[#DC2626]/30 text-xs text-[#DC2626] dark:text-[#F87171]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Input
                label="Email Address"
                type="email"
                name="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (formErrors.email) setFormErrors({ ...formErrors, email: null });
                }}
                placeholder="name@example.com"
                icon={Mail}
                error={formErrors.email}
                autoComplete="email"
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-[#111827] dark:text-[#F9FAFB]">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs text-[#625BEE] hover:underline font-medium"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (formErrors.password) setFormErrors({ ...formErrors, password: null });
                  }}
                  placeholder="Enter your password"
                  icon={Lock}
                  error={formErrors.password}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-[#94A3B8] hover:text-[#64748B] dark:hover:text-[#CBD5E1] cursor-pointer"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-[#64748B] dark:text-[#9CA3AF]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-[#625BEE] accent-[#625BEE]"
                />
                <span>Remember me for 30 days</span>
              </label>
            </div>

            <Button
              type="submit"
              variant="primary"
              fullWidth
              loading={loading}
              className="mt-2"
            >
              Sign In <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-[#E5E7EB] dark:border-[#1F2937]" />
              <span className="flex-shrink mx-2 text-[10px] text-[#94A3B8] uppercase font-semibold">Or</span>
              <div className="flex-grow border-t border-[#E5E7EB] dark:border-[#1F2937]" />
            </div>

            <Button
              type="button"
              variant="outline"
              fullWidth
              onClick={handleDemoLogin}
              className="border-[#C7D2FE] text-[#625BEE] bg-[#EEF2FF] hover:bg-[#E0E7FF] dark:bg-[#625BEE]/20 dark:border-[#625BEE]/40 dark:text-[#817CF3]"
            >
              Explore as Demo Student <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-[#E5E7EB] dark:border-[#1F2937] text-center">
            <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
              Don't have an account?{' '}
              <Link to="/signup" className="text-[#625BEE] font-semibold hover:underline">
                Sign up free
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Login;
