'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { usePlatformSettings } from '@/lib/platform-settings-context';
import { apiRequest } from '@/lib/api';
import {
  ShieldCheck,
  Lock,
  Mail,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
  KeyRound,
  Eye,
  EyeOff,
} from 'lucide-react';

type AuthViewMode = 'login' | 'forgot-email' | 'forgot-otp' | 'forgot-new-password';

const RESET_STEPS: { mode: AuthViewMode; label: string }[] = [
  { mode: 'forgot-email', label: '1. Email' },
  { mode: 'forgot-otp', label: '2. Verify OTP' },
  { mode: 'forgot-new-password', label: '3. New Password' },
];

export default function LoginPage() {
  const { login } = useAuth();
  const { appName, logoUrl, primaryColor } = usePlatformSettings();
  const [mounted, setMounted] = useState(false);

  // Login state
  const [mode, setMode] = useState<AuthViewMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [mfaCode, setMfaCode] = useState('');
  const [mfaRequired, setMfaRequired] = useState(false);

  // Forgot-password state
  const [resetEmail, setResetEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  // Feedback state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const switchToMode = (nextMode: AuthViewMode, clearAlerts = true) => {
    if (clearAlerts) {
      setError(null);
      setSuccessMsg(null);
    }
    setMode(nextMode);
  };

  const openForgotPassword = () => {
    setResetEmail(email.trim());
    setOtp('');
    setResetToken('');
    setNewPassword('');
    setConfirmPassword('');
    switchToMode('forgot-email');
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      const res = await apiRequest('/auth/super-admin/login', {
        method: 'POST',
        body: JSON.stringify({
          email,
          password,
          mfaCode: mfaCode || undefined,
        }),
      });

      if (!res.success) {
        setError(res.error || 'Authentication failed');
        setLoading(false);
        return;
      }

      if (res.data.mfaRequired) {
        setMfaRequired(true);
        setLoading(false);
        return;
      }

      login(res.data.tokens.accessToken, res.data.admin);
    } catch (err: any) {
      setError(err.message || 'Network error');
      setLoading(false);
    }
  };

  const handleSendResetOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setLoading(true);

    try {
      const res = await apiRequest('/auth/super-admin/forgot-password/request-otp', {
        method: 'POST',
        body: JSON.stringify({ email: resetEmail.trim() }),
      });

      if (!res.success) {
        setError(res.error || 'Could not send verification OTP');
        setLoading(false);
        return;
      }

      setResendCooldown(45);
      setSuccessMsg(res.data?.message || `6-digit OTP sent to ${resetEmail.trim()}.`);
      setLoading(false);
      switchToMode('forgot-otp', false);
    } catch (err: any) {
      setError(err.message || 'Network error');
      setLoading(false);
    }
  };

  const handleVerifyResetOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    const cleanedOtp = otp.replace(/\D/g, '');
    if (cleanedOtp.length !== 6) {
      setError('Please enter the 6-digit OTP sent to your email.');
      return;
    }

    setLoading(true);
    try {
      const res = await apiRequest('/auth/super-admin/forgot-password/verify-otp', {
        method: 'POST',
        body: JSON.stringify({
          email: resetEmail.trim(),
          otp: cleanedOtp,
        }),
      });

      if (!res.success || !res.data?.resetToken) {
        setError(res.error || 'Invalid or expired OTP');
        setLoading(false);
        return;
      }

      setResetToken(res.data.resetToken);
      setSuccessMsg('OTP verified! Now enter your new password.');
      setLoading(false);
      switchToMode('forgot-new-password', false);
    } catch (err: any) {
      setError(err.message || 'Network error');
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match. Please re-enter carefully.');
      return;
    }

    setLoading(true);
    try {
      const res = await apiRequest('/auth/super-admin/forgot-password/reset-password', {
        method: 'POST',
        body: JSON.stringify({
          email: resetEmail.trim(),
          resetToken,
          newPassword,
        }),
      });

      if (!res.success) {
        setError(res.error || 'Failed to reset password');
        setLoading(false);
        return;
      }

      // Return to login screen with email prefilled and fresh password prompt
      setEmail(resetEmail.trim());
      setPassword('');
      setMfaCode('');
      setMfaRequired(false);
      setOtp('');
      setResetToken('');
      setNewPassword('');
      setConfirmPassword('');
      setLoading(false);
      setSuccessMsg(res.data?.message || 'Password reset successful! Please sign in with your new password.');
      switchToMode('login', false);
    } catch (err: any) {
      setError(err.message || 'Network error');
      setLoading(false);
    }
  };

  const activeStepIndex = RESET_STEPS.findIndex((s) => s.mode === mode);

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center items-center px-4">
      <div className="w-full max-w-md bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl p-8">
        <div className="flex items-center justify-center gap-3 mb-6" suppressHydrationWarning>
          {mounted && logoUrl ? (
            <div className="max-h-12 max-w-[180px] flex items-center justify-center overflow-hidden">
              <img
                src={logoUrl}
                alt={appName || 'Platform Logo'}
                className="max-h-12 max-w-full object-contain"
              />
            </div>
          ) : (
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-white shadow-lg text-xl"
              style={{ backgroundColor: primaryColor || '#00D09C' }}
            >
              {appName?.charAt(0) || 'W'}
            </div>
          )}
          <div>
            <h1 className="text-xl font-bold text-white leading-tight">{appName || 'Webin10'}</h1>
            <p className="text-xs text-slate-400 font-semibold tracking-wider uppercase">Platform Control Center</p>
          </div>
        </div>

        <div className="mb-5 text-center">
          <h2 className="text-lg font-bold text-slate-100">
            {mode === 'login' && 'Super Admin Authentication'}
            {mode === 'forgot-email' && 'Reset Super Admin Password'}
            {mode === 'forgot-otp' && 'Verify Email OTP'}
            {mode === 'forgot-new-password' && 'Set New Password'}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {mode === 'login' && 'Please enter your authorized credentials to proceed'}
            {mode === 'forgot-email' && 'Enter your registered Super Admin email to receive a 6-digit OTP'}
            {mode === 'forgot-otp' && `Enter the 6-digit verification OTP sent to ${resetEmail}`}
            {mode === 'forgot-new-password' && 'OTP verified. Create a strong new password to sign in'}
          </p>
        </div>

        {mode !== 'login' && (
          <div className="grid grid-cols-3 gap-1.5 mb-5">
            {RESET_STEPS.map((step, idx) => {
              const isDone = idx < activeStepIndex;
              const isCurrent = idx === activeStepIndex;
              return (
                <div
                  key={step.mode}
                  className={`text-center py-1.5 px-2 rounded-md text-[11px] font-medium border transition-colors ${
                    isCurrent
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                      : isDone
                        ? 'bg-slate-800/80 border-emerald-500/20 text-emerald-400'
                        : 'bg-slate-900 border-slate-800 text-slate-500'
                  }`}
                >
                  {step.label}
                </div>
              );
            })}
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {mode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Admin Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  placeholder="superadmin@webin10.in"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-medium text-slate-300">Password</label>
                <button
                  type="button"
                  onClick={openForgotPassword}
                  className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-10 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  placeholder="••••••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-300"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {mfaRequired && (
              <div>
                <label className="block text-xs font-medium text-indigo-300 mb-1.5">MFA Verification Code</label>
                <div className="relative">
                  <ShieldCheck className="w-4 h-4 text-indigo-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={mfaCode}
                    onChange={(e) => setMfaCode(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-indigo-500 rounded-lg text-sm text-slate-100 focus:outline-none"
                    placeholder="6-digit code"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{ backgroundColor: primaryColor || '#00D09C' }}
              className="w-full mt-2 py-2.5 px-4 text-white font-semibold text-sm rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 hover:brightness-110 active:scale-[0.99]"
            >
              <span>{loading ? 'Authenticating...' : 'Sign In to Platform'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {mode === 'forgot-email' && (
          <form onSubmit={handleSendResetOtp} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Registered Admin Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="superadmin@webin10.in"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{ backgroundColor: primaryColor || '#00D09C' }}
              className="w-full py-2.5 px-4 text-white font-semibold text-sm rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 hover:brightness-110"
            >
              <span>{loading ? 'Sending OTP...' : 'Send OTP to Email'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => switchToMode('login')}
              className="w-full py-2 text-xs text-slate-400 hover:text-slate-200 flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Sign In
            </button>
          </form>
        )}

        {mode === 'forgot-otp' && (
          <form onSubmit={handleVerifyResetOtp} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">6-Digit Verification OTP</label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="text"
                  inputMode="numeric"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm tracking-[0.35em] font-mono text-slate-100 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="123456"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{ backgroundColor: primaryColor || '#00D09C' }}
              className="w-full py-2.5 px-4 text-white font-semibold text-sm rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 hover:brightness-110"
            >
              <span>{loading ? 'Verifying OTP...' : 'Verify OTP'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-between text-xs pt-1">
              <button
                type="button"
                onClick={() => switchToMode('forgot-email')}
                className="text-slate-400 hover:text-slate-200 flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Change Email
              </button>
              <button
                type="button"
                disabled={loading || resendCooldown > 0}
                onClick={() => handleSendResetOtp()}
                className="text-emerald-400 hover:text-emerald-300 disabled:text-slate-500 disabled:cursor-not-allowed font-semibold"
              >
                {resendCooldown > 0 ? `Resend OTP in ${resendCooldown}s` : 'Resend OTP'}
              </button>
            </div>
          </form>
        )}

        {mode === 'forgot-new-password' && (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">New Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full pl-9 pr-10 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="Minimum 8 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword((prev) => !prev)}
                  className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-300"
                  aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                >
                  {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Confirm New Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  placeholder="Re-enter new password"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{ backgroundColor: primaryColor || '#00D09C' }}
              className="w-full py-2.5 px-4 text-white font-semibold text-sm rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 hover:brightness-110"
            >
              <span>{loading ? 'Updating Password...' : 'Save New Password & Sign In'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => switchToMode('login')}
              className="w-full py-2 text-xs text-slate-400 hover:text-slate-200 flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Cancel & Back to Sign In
            </button>
          </form>
        )}

        <div className="mt-6 pt-4 border-t border-slate-800 text-center">
          <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            Protected by Dual-Domain RBAC & Session Rotation
          </p>
        </div>
      </div>
    </div>
  );
}
