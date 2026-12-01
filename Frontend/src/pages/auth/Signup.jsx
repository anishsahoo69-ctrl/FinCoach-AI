import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Mail, Lock, User, Phone, GraduationCap, Briefcase, Users, ArrowRight, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { Button, Input, Card } from '../../components/ui';
import { registerUser, clearError } from '../../store/authSlice';
import useToast from '../../hooks/useToast';

const roles = [
  {
    id: 'student',
    title: 'Student',
    desc: 'Pocket money, studies & budget',
    icon: GraduationCap,
  },
  {
    id: 'professional',
    title: 'Professional',
    desc: 'Salary, SIPs & investments',
    icon: Briefcase,
  },
  {
    id: 'parent',
    title: 'Parent',
    desc: 'Family monitoring & allowances',
    icon: Users,
  },
];

export const Signup = () => {
  const [role, setRole] = useState('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [termsAgreed, setTermsAgreed] = useState(true);
  const [formErrors, setFormErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast, error: toastError } = useToast();
  const { loading, error } = useSelector((state) => state.auth);

  const validate = () => {
    const errors = {};
    if (!name.trim()) errors.name = 'Full name is required';
    if (!email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Enter a valid email address';
    }
    if (!password) {
      errors.password = 'Password is required';
    } else if (password.length < 8) {
      errors.password = 'Password must be at least 8 characters';
    }
    if (!termsAgreed) {
      errors.terms = 'You must agree to the Terms and Privacy Policy';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    dispatch(clearError());
    const payload = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role,
      phone: phone.trim(),
    };

    const resultAction = await dispatch(registerUser(payload));

    if (registerUser.fulfilled.match(resultAction)) {
      toast({
        type: 'success',
        title: 'Account Created!',
        message: 'Welcome to FinCoach AI. Let us personalize your experience.',
      });
      navigate('/onboarding', { replace: true });
    } else {
      toastError('Registration Failed', resultAction.payload || 'Failed to create account.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 bg-[#F7F8FC] dark:bg-[#0B0F19]">
      <div className="w-full max-w-lg">
        {/* Brand header */}
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-2">
            <div className="w-10 h-10 rounded-xl bg-[#625BEE] flex items-center justify-center text-white shadow-xs">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-[#111827] dark:text-white">
              FinCoach<span className="text-[#625BEE]">AI</span>
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-[#111827] dark:text-white tracking-tight">
            Create your account
          </h1>
          <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] mt-1">
            Free forever for students. No credit card required.
          </p>
        </div>

        <Card className="p-6 sm:p-8 shadow-xs border-[#E5E7EB] dark:border-[#1F2937]">
          {error && (
            <div className="mb-5 p-3 rounded-xl bg-[#FEE2E2] dark:bg-[#DC2626]/15 border border-[#FECACA] dark:border-[#DC2626]/30 text-xs text-[#DC2626] dark:text-[#F87171]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Account Type Selector */}
            <div>
              <label className="block text-xs font-semibold text-[#111827] dark:text-[#F9FAFB] mb-2">
                I am a
              </label>
              <div className="grid grid-cols-3 gap-2">
                {roles.map((r) => {
                  const Icon = r.icon;
                  const isSelected = role === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRole(r.id)}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#625BEE] bg-[#EEF2FF] text-[#625BEE] dark:bg-[#625BEE]/20 shadow-xs'
                          : 'border-[#E5E7EB] dark:border-[#1F2937] hover:border-[#D1D5DB] text-[#64748B] dark:text-[#9CA3AF]'
                      }`}
                    >
                      <Icon className="w-5 h-5 mx-auto mb-1" />
                      <div className="text-xs font-bold">{r.title}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Full Name"
                name="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (formErrors.name) setFormErrors({ ...formErrors, name: null });
                }}
                placeholder="Priya Sharma"
                icon={User}
                error={formErrors.name}
                required
              />
              <Input
                label="Phone (Optional)"
                name="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 9876543210"
                icon={Phone}
              />
            </div>

            <Input
              label="Email Address"
              type="email"
              name="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (formErrors.email) setFormErrors({ ...formErrors, email: null });
              }}
              placeholder="priya@example.com"
              icon={Mail}
              error={formErrors.email}
              required
            />

            <div>
              <label className="block text-xs font-semibold text-[#111827] dark:text-[#F9FAFB] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (formErrors.password) setFormErrors({ ...formErrors, password: null });
                  }}
                  placeholder="At least 8 characters"
                  icon={Lock}
                  error={formErrors.password}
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

            <div className="pt-1">
              <label className="flex items-start gap-2 cursor-pointer text-xs text-[#64748B] dark:text-[#9CA3AF]">
                <input
                  type="checkbox"
                  checked={termsAgreed}
                  onChange={(e) => setTermsAgreed(e.target.checked)}
                  className="w-4 h-4 rounded text-[#625BEE] accent-[#625BEE] mt-0.5"
                />
                <span>
                  I agree to the{' '}
                  <Link to="/terms" className="text-[#625BEE] underline">Terms of Service</Link>{' '}
                  and{' '}
                  <Link to="/privacy" className="text-[#625BEE] underline">Privacy Policy</Link>.
                </span>
              </label>
              {formErrors.terms && (
                <p className="text-xs text-[#DC2626] mt-1">{formErrors.terms}</p>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              fullWidth
              loading={loading}
              className="mt-2"
            >
              Create Account <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-[#E5E7EB] dark:border-[#1F2937] text-center">
            <p className="text-xs text-[#64748B] dark:text-[#9CA3AF]">
              Already have an account?{' '}
              <Link to="/login" className="text-[#625BEE] font-semibold hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Signup;
