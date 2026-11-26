'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Lock,
  Mail,
  ArrowRight,
  Sparkles,
  AlertCircle,
  RefreshCw,
  Eye,
  EyeOff,
  Building2,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { getApiBaseUrl } from '@/lib/api';

export default function BusinessLoginPage() {
  const router = useRouter();
  const API_BASE = getApiBaseUrl();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/public/tenants/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identifier: identifier.trim(),
          password,
        }),
      });

      const json = await res.json();
      const payload = json.data || json;

      if ((json.success || payload.success) && payload.tenant) {
        // Save tenant info to localStorage (Normal business login, NOT Super Admin support mode)
        localStorage.setItem('webin10_active_tenant_id', payload.tenant.id);
        localStorage.setItem('webin10_active_tenant_name', payload.tenant.name);
        localStorage.setItem('webin10_is_support_mode', 'false');
        localStorage.removeItem('webin10_impersonate_tenant_id');
        localStorage.removeItem('webin10_impersonate_tenant_name');
        router.push('/dashboard');
      } else {
        setErrorMsg(payload.message || json.message || json.error?.message || 'Invalid email or password.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Error connecting to authentication service.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickFillDemo = () => {
    setIdentifier('vikram@spartanfit.com');
    setPassword('Password@123');
  };

  return (
    <div className="min-h-screen bg-slate-50 relative flex flex-col justify-between selection:bg-indigo-500 selection:text-white font-sans overflow-hidden">
      {/* Ambient background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-indigo-500/10 via-purple-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Top Navbar */}
      <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur-md sticky top-0 z-40 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center font-black text-slate-950 text-xl shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              W
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-slate-900 text-lg tracking-tight">Webin10</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 uppercase tracking-wider">
                  OS
                </span>
              </div>
              <span className="text-[11px] text-slate-500 font-medium block">
                Smart Business Platform
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500 hidden sm:inline font-semibold">
              Don&apos;t have an account?
            </span>
            <Link
              href="/register"
              className="px-5 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 rounded-full text-xs font-black transition-all shadow-md shadow-emerald-500/20 flex items-center gap-1.5 card-hover-lift"
            >
              <Sparkles className="w-3.5 h-3.5 text-slate-950" />
              <span>Start Free Trial</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Card */}
      <main className="flex-1 max-w-md w-full mx-auto p-4 sm:p-6 flex flex-col justify-center my-8 relative z-10">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-bold mb-3 shadow-2xs">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Secure Business Workspace Sign In</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Welcome to Webin10
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
            Enter your business credentials to manage members, WhatsApp automation, and GST tax billing.
          </p>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="mb-5 p-4 bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl flex items-center gap-3 text-xs sm:text-sm shadow-sm animate-shake">
            <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
            <span className="font-semibold">{errorMsg}</span>
          </div>
        )}

        {/* Login Box */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-200/50 space-y-5">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <span>Email or Mobile Number</span>
              </label>
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="e.g. rahul@fitzone.com or 9876543210"
                className="w-full px-4 py-3 bg-slate-50/70 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 focus:bg-white transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Password</span>
                </label>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-slate-50/70 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 focus:bg-white transition-all pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded text-indigo-600 border-slate-300 focus:ring-indigo-500"
                />
                <span className="text-xs font-medium text-slate-600">Remember session</span>
              </label>

              <span className="text-xs font-bold text-indigo-600 hover:text-indigo-700 cursor-pointer">
                Forgot password?
              </span>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-[#0f172a] hover:bg-slate-800 text-white font-bold rounded-full text-sm transition-all shadow-md shadow-slate-900/15 flex items-center justify-center gap-2 card-hover-lift cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                    <span>Signing in to workspace...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In to Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Quick Demo Credentials */}
          <div className="pt-3 border-t border-slate-100">
            <div className="p-3.5 bg-slate-50/80 rounded-2xl border border-dashed border-slate-200 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="text-[10px] font-black uppercase text-indigo-600 block tracking-wider">
                  Quick Demo Access
                </span>
                <span className="text-xs font-semibold text-slate-600 truncate block">
                  vikram@spartanfit.com
                </span>
              </div>
              <button
                type="button"
                onClick={handleQuickFillDemo}
                className="px-3 py-1 bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200/80 rounded-full text-[11px] font-bold transition-all shadow-2xs shrink-0 cursor-pointer"
              >
                Auto-Fill Demo
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Register Prompt */}
        <div className="text-center mt-6">
          <p className="text-xs font-medium text-slate-500">
            New business?{' '}
            <Link
              href="/register"
              className="font-bold text-indigo-600 hover:text-indigo-700 underline underline-offset-2"
            >
              Start 14-Day Free Trial (No Card Needed) &rarr;
            </Link>
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 py-4 text-center text-xs text-slate-500 relative z-10 bg-white/50 backdrop-blur-sm">
        &copy; {new Date().getFullYear()} Webin10 Business OS &bull; 100% Indian GST & MSME Registered &bull; 256-bit SSL Secure
      </footer>
    </div>
  );
}
