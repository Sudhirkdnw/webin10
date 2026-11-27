'use client';

import React, { useEffect, useState } from 'react';
import { AdminShell } from '@/components/admin-shell';
import { apiRequest } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { ImageUploader } from '@/components/image-uploader';
import {
  User,
  ShieldCheck,
  Lock,
  Laptop,
  Check,
  AlertCircle,
  KeyRound,
  ShieldAlert,
  Mail,
  Send,
  RefreshCw,
  Edit3,
  Loader2,
  Clock,
  ArrowRight,
} from 'lucide-react';

export default function ProfilePage() {
  const { user: authUser, updateUser } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Profile Form
  const [name, setName] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [savingName, setSavingName] = useState(false);
  const [nameSuccess, setNameSuccess] = useState(false);

  // Password Form
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  // Email Change with OTP Form
  const [isChangingEmail, setIsChangingEmail] = useState(false);
  const [emailStep, setEmailStep] = useState<'input' | 'otp'>('input');
  const [newEmail, setNewEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [emailSuccess, setEmailSuccess] = useState<string | null>(null);
  const [resendCountdown, setResendCountdown] = useState(0);
  const [devOtpHint, setDevOtpHint] = useState<string | null>(null);

  // Timer for OTP resend countdown
  useEffect(() => {
    if (resendCountdown <= 0) return;
    const timer = setInterval(() => {
      setResendCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCountdown]);

  const fetchProfile = async () => {
    setLoading(true);
    const [pRes, sRes] = await Promise.all([
      apiRequest('/auth/super-admin/me'),
      apiRequest('/auth/super-admin/sessions'),
    ]);

    if (pRes.success) {
      setProfile(pRes.data);
      setName(pRes.data.name);
      setAvatarUrl(pRes.data.avatarUrl || '');
    }
    if (sRes.success) {
      setSessions(sRes.data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleUpdateName = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingName(true);
    setNameSuccess(false);

    const res = await apiRequest('/auth/super-admin/me', {
      method: 'PATCH',
      body: JSON.stringify({ name, avatarUrl }),
    });

    if (res.success) {
      setNameSuccess(true);
      if (res.data?.name) {
        updateUser({ name: res.data.name, avatarUrl: res.data.avatarUrl || avatarUrl });
      }
      setTimeout(() => setNameSuccess(false), 3000);
    } else {
      alert(res.error || 'Failed to update profile');
    }
    setSavingName(false);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    setPasswordSuccess(false);

    if (newPassword !== confirmPassword) {
      setPasswordError('New password and confirmation do not match');
      return;
    }

    setSavingPassword(true);
    const res = await apiRequest('/auth/super-admin/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword }),
    });

    if (res.success) {
      setPasswordSuccess(true);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => setPasswordSuccess(false), 4000);
      fetchProfile();
    } else {
      setPasswordError(res.error || 'Failed to change password');
    }
    setSavingPassword(false);
  };

  const handleRevokeSession = async (sessionId: string) => {
    const res = await apiRequest(`/auth/super-admin/sessions/${sessionId}`, {
      method: 'DELETE',
    });

    if (res.success) {
      fetchProfile();
    } else {
      alert(res.error || 'Failed to revoke session');
    }
  };

  const handleRequestEmailOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setEmailError(null);
    setEmailSuccess(null);
    setDevOtpHint(null);

    const trimmed = newEmail.trim().toLowerCase();
    if (!trimmed || !trimmed.includes('@')) {
      setEmailError('Please enter a valid email address');
      return;
    }

    if (profile?.email && trimmed === profile.email.toLowerCase().trim()) {
      setEmailError('New email cannot be the same as your current email address');
      return;
    }

    setSendingOtp(true);
    const res = await apiRequest('/auth/super-admin/email/request-otp', {
      method: 'POST',
      body: JSON.stringify({ newEmail: trimmed }),
    });

    if (res.success) {
      setEmailStep('otp');
      setResendCountdown(60);
      if (res.data?.devOtp) {
        setDevOtpHint(res.data.devOtp);
      }
      setEmailSuccess(`Verification code dispatched to ${trimmed}!`);
    } else {
      setEmailError(res.error || 'Failed to send verification code. Please try again.');
    }
    setSendingOtp(false);
  };

  const handleVerifyEmailOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError(null);
    setEmailSuccess(null);

    const trimmedOtp = otpCode.trim();
    if (trimmedOtp.length !== 6) {
      setEmailError('Verification code must be exactly 6 digits');
      return;
    }

    setVerifyingOtp(true);
    const res = await apiRequest('/auth/super-admin/email/verify-otp', {
      method: 'POST',
      body: JSON.stringify({
        newEmail: newEmail.trim().toLowerCase(),
        otp: trimmedOtp,
      }),
    });

    if (res.success) {
      const updatedEmail = res.data?.newEmail || newEmail.trim().toLowerCase();
      // Update local context and storage
      updateUser({ email: updatedEmail });
      if (res.data?.tokens?.accessToken) {
        localStorage.setItem('webin10_admin_token', res.data.tokens.accessToken);
      }
      setProfile((prev: any) => ({ ...prev, email: updatedEmail }));
      setEmailSuccess(`Email successfully updated to ${updatedEmail}!`);

      // Reset form states
      setIsChangingEmail(false);
      setEmailStep('input');
      setNewEmail('');
      setOtpCode('');
      setDevOtpHint(null);
      setTimeout(() => setEmailSuccess(null), 5000);
    } else {
      setEmailError(res.error || 'Failed to verify code. Please check and try again.');
    }
    setVerifyingOtp(false);
  };

  const handleCancelEmailChange = () => {
    setIsChangingEmail(false);
    setEmailStep('input');
    setNewEmail('');
    setOtpCode('');
    setEmailError(null);
    setDevOtpHint(null);
  };

  return (
    <AdminShell>
      <div className="space-y-8 max-w-4xl">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Admin Profile & Security</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage your personal credentials, password, platform authority role, and active device sessions
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-200 overflow-hidden flex items-center justify-center text-indigo-700 text-2xl font-bold shrink-0">
              {avatarUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={avatarUrl} alt={profile?.name} className="w-full h-full object-cover" />
              ) : profile?.name ? (
                profile.name.slice(0, 2).toUpperCase()
              ) : (
                'SA'
              )}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-bold text-slate-900">{profile?.name || 'Super Admin'}</h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {profile?.role || 'PLATFORM_OWNER'}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono mt-0.5">{profile?.email}</p>
              <p className="text-[11px] text-slate-400 mt-1">
                Account registered: {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : 'N/A'}
              </p>
            </div>
          </div>

          <form onSubmit={handleUpdateName} className="space-y-4 pt-4 border-t border-slate-100 max-w-md">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Display Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <ImageUploader
                label="Profile Photo (Cloudinary)"
                value={avatarUrl}
                onChange={setAvatarUrl}
                folder="profiles"
                aspect="circle"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={savingName}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium shadow-sm transition-colors disabled:opacity-50"
              >
                {savingName ? 'Saving...' : 'Save Profile Changes'}
              </button>
              {nameSuccess && (
                <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Updated successfully!
                </span>
              )}
            </div>
          </form>
        </div>

        {/* Email Address & Security Verification Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4 mb-1">
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-indigo-600" />
              <h2 className="text-base font-bold text-slate-900">Administrator Email & Verification</h2>
            </div>
            {!isChangingEmail && (
              <button
                type="button"
                onClick={() => {
                  setIsChangingEmail(true);
                  setEmailStep('input');
                  setNewEmail('');
                  setOtpCode('');
                  setEmailError(null);
                  setEmailSuccess(null);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-lg transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Change Email</span>
              </button>
            )}
          </div>
          <p className="text-xs text-slate-500 mb-5">
            Your official email address is used for Super Admin authentication and security alerts. Any email change requires verification via a 6-digit OTP code.
          </p>

          {/* Success Banner */}
          {emailSuccess && (
            <div className="mb-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2.5">
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-semibold">{emailSuccess}</span>
            </div>
          )}

          {/* Error Banner */}
          {emailError && (
            <div className="mb-4 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span className="font-semibold">{emailError}</span>
            </div>
          )}

          {!isChangingEmail ? (
            /* Current Verified Email Banner */
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-slate-500">Current Active Email:</span>
                    <span className="text-xs font-bold text-slate-900 font-mono">{profile?.email}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 mt-0.5">
                    <Check className="w-3 h-3" /> Verified Platform Administrator
                  </span>
                </div>
              </div>
            </div>
          ) : (
            /* Email Change Workflow */
            <div className="p-5 rounded-2xl border border-indigo-100 bg-indigo-50/30 space-y-4">
              {emailStep === 'input' ? (
                /* Step 1: Request OTP Form */
                <form onSubmit={handleRequestEmailOtp} className="space-y-4 max-w-lg">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      New Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      placeholder="e.g. admin.new@webin10.com"
                      className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                    />
                    <p className="text-[11px] text-slate-500 mt-1">
                      A 6-digit confirmation code (OTP) will be sent to this email to verify ownership.
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 pt-1">
                    <button
                      type="submit"
                      disabled={sendingOtp || !newEmail.trim()}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all disabled:opacity-50 cursor-pointer"
                    >
                      {sendingOtp ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Sending Verification Code...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Send Verification OTP</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelEmailChange}
                      disabled={sendingOtp}
                      className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 rounded-xl hover:bg-slate-200/60 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                /* Step 2: Verify OTP Form */
                <form onSubmit={handleVerifyEmailOtp} className="space-y-4 max-w-lg">
                  <div className="p-3 bg-white rounded-xl border border-indigo-200 text-xs text-slate-700 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-500 uppercase">Verifying Target Email:</span>
                      <button
                        type="button"
                        onClick={() => setEmailStep('input')}
                        className="text-xs text-indigo-600 hover:underline font-semibold"
                      >
                        Change Email
                      </button>
                    </div>
                    <div className="font-bold text-slate-900 font-mono text-sm">{newEmail}</div>
                    <p className="text-[11px] text-slate-500">
                      Please check your inbox (and spam folder) for the 6-digit verification code.
                    </p>
                  </div>

                  {devOtpHint && (
                    <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 font-mono flex items-center justify-between">
                      <span>Dev Simulation Code: <strong>{devOtpHint}</strong></span>
                      <button
                        type="button"
                        onClick={() => setOtpCode(devOtpHint)}
                        className="text-[11px] text-amber-700 font-bold underline cursor-pointer"
                      >
                        Auto-Fill
                      </button>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Enter 6-Digit Verification Code (OTP) *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                      placeholder="123456"
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-lg font-mono tracking-widest text-center font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-2.5">
                      <button
                        type="submit"
                        disabled={verifyingOtp || otpCode.trim().length !== 6}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all disabled:opacity-50 cursor-pointer"
                      >
                        {verifyingOtp ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>Verifying Code...</span>
                          </>
                        ) : (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Verify OTP & Update Email</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleCancelEmailChange}
                        disabled={verifyingOtp}
                        className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 rounded-xl hover:bg-slate-200/60 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>

                    <div>
                      {resendCountdown > 0 ? (
                        <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> Resend in {resendCountdown}s
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleRequestEmailOtp()}
                          disabled={sendingOtp}
                          className="text-xs text-indigo-600 hover:text-indigo-700 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${sendingOtp ? 'animate-spin' : ''}`} />
                          <span>Resend OTP</span>
                        </button>
                      )}
                    </div>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Change Password Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            <KeyRound className="w-5 h-5 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-900">Change Password</h2>
          </div>
          <p className="text-xs text-slate-500 mb-5">
            Changing password will automatically invalidate all other remote login sessions
          </p>

          {passwordError && (
            <div className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{passwordError}</span>
            </div>
          )}

          {passwordSuccess && (
            <div className="mb-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2">
              <Check className="w-4 h-4 shrink-0" />
              <span>Password updated successfully! Other sessions have been revoked.</span>
            </div>
          )}

          <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Current Password</label>
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">New Password (min 8 characters)</label>
              <input
                type="password"
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Confirm New Password</label>
              <input
                type="password"
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              disabled={savingPassword}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-medium shadow-sm transition-colors disabled:opacity-50"
            >
              {savingPassword ? 'Updating Password...' : 'Save New Password'}
            </button>
          </form>
        </div>

        {/* Active Sessions Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            <Laptop className="w-5 h-5 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-900">Active Login Sessions</h2>
          </div>
          <p className="text-xs text-slate-500 mb-4">
            List of devices currently authenticated with your administrator account
          </p>

          <div className="divide-y divide-slate-100">
            {sessions.map((s, idx) => (
              <div key={s.id} className="py-3 flex items-center justify-between text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-800">
                      {idx === 0 ? 'Current Active Session' : 'Device Session'}
                    </span>
                    {idx === 0 && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        This Device
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5 truncate max-w-md">
                    {s.userAgent || 'Web Browser'} • IP: {s.ipAddress || 'localhost'}
                  </p>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                    Logged in: {new Date(s.createdAt).toLocaleString()}
                  </p>
                </div>

                {idx !== 0 && (
                  <button
                    onClick={() => handleRevokeSession(s.id)}
                    className="px-2.5 py-1 text-xs text-rose-700 hover:bg-rose-50 border border-rose-200 rounded-lg"
                  >
                    Revoke
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
