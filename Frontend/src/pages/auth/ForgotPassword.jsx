import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, KeyRound, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button, Input, Card } from '../../components/ui';
import api from '../../services/api';
import useToast from '../../hooks/useToast';

export const ForgotPassword = () => {
  const [step, setStep] = useState(1); // 1 = request token, 2 = enter token & new password
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const navigate = useNavigate();
  const { success: toastSuccess, error: toastError } = useToast();

  const handleRequestReset = async (e) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg('Please enter a valid email address');
      return;
    }

    setErrorMsg('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/forgot-password', { email: email.trim().toLowerCase() });
      toastSuccess('Reset Instructions Sent', data.message || 'Check your inbox for reset details.');
      // If dev token was returned, prefill for convenience
      if (data.resetToken) {
        setToken(data.resetToken);
      }
      setStep(2);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to request password reset';
      setErrorMsg(msg);
      toastError('Request Failed', msg);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!token.trim()) {
      setErrorMsg('Reset token is required');
      return;
    }
    if (!password || password.length < 8) {
      setErrorMsg('Password must be at least 8 characters');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match');
      return;
    }

    setErrorMsg('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/reset-password', { token: token.trim(), password });
      toastSuccess('Password Reset', data.message);
      setResetSuccess(true);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to reset password';
      setErrorMsg(msg);
      toastError('Reset Failed', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background dark:bg-dark-bg transition-colors">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-3">
            <img
              src="/fincoach-logo.png"
              alt="FinCoach AI"
              className="w-10 h-10 rounded-xl object-contain"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <span className="text-2xl font-bold tracking-tight text-primary-dark dark:text-white">
              FinCoach<span className="text-primary">AI</span>
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-brand-text dark:text-dark-text">
            Reset Your Password
          </h1>
          <p className="text-xs text-text-secondary dark:text-dark-text-secondary mt-1">
            {step === 1
              ? 'Enter your registered email to receive reset instructions'
              : 'Enter your reset token and new secure password'}
          </p>
        </div>

        <Card className="p-8 shadow-md">
          {errorMsg && (
            <div className="mb-5 p-3 rounded-xl bg-danger-light border border-danger/20 text-danger text-xs font-medium">
              {errorMsg}
            </div>
          )}

          {resetSuccess ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 bg-success-light text-success rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-brand-text dark:text-dark-text">
                Password Successfully Reset!
              </h3>
              <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
                You can now log in using your newly updated credentials.
              </p>
              <Button as={Link} to="/login" variant="primary" fullWidth className="mt-4">
                Continue to Login
              </Button>
            </div>
          ) : step === 1 ? (
            <form onSubmit={handleRequestReset} className="space-y-4">
              <Input
                label="Registered Email"
                type="email"
                icon={Mail}
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />

              <Button
                type="submit"
                variant="primary"
                fullWidth
                loading={loading}
                className="mt-2"
              >
                Send Reset Code <ArrowRight className="w-4 h-4 ml-1" />
              </Button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-xs text-primary hover:underline"
                >
                  Already have a reset token? Click here
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <Input
                label="Reset Token"
                type="text"
                icon={KeyRound}
                placeholder="Enter reset token"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                required
              />

              <Input
                label="New Password (min 8 chars)"
                type="password"
                icon={Lock}
                placeholder="Enter new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <Input
                label="Confirm New Password"
                type="password"
                icon={Lock}
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />

              <Button
                type="submit"
                variant="primary"
                fullWidth
                loading={loading}
                className="mt-2"
              >
                Update Password <ArrowRight className="w-4 h-4 ml-1" />
              </Button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs text-text-secondary hover:text-brand-text"
                >
                  ← Request a new token
                </button>
              </div>
            </form>
          )}

          <div className="mt-6 pt-6 border-t border-border-light dark:border-dark-border text-center">
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Login
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ForgotPassword;
