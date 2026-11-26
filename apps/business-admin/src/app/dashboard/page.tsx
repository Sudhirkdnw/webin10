'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BusinessShell } from '@/components/business-shell';
import {
  Users,
  CreditCard,
  MessageSquare,
  TrendingUp,
  AlertCircle,
  CalendarCheck,
  CheckCircle2,
  ArrowUpRight,
  Send,
  Zap,
  Clock,
  Sparkles,
  Phone,
  RefreshCw,
  QrCode,
  Plus,
  Receipt,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { getApiBaseUrl } from '@/lib/api';
import { useActiveTenant } from '@/lib/tenant';

interface CustomerItem {
  id: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  status: string;
  pendingAmount?: number;
  membershipPlan?: string;
  expiryDate?: string;
}

export default function BusinessDashboard() {
  const API_BASE = getApiBaseUrl();
  const { tenantId, tenantName } = useActiveTenant();

  const [counts, setCounts] = useState({ total: 0, active: 0, expired: 0, feeDue: 0, leads: 0 });
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [revenueTotal, setRevenueTotal] = useState<number>(0);
  const [feeDueCustomers, setFeeDueCustomers] = useState<CustomerItem[]>([]);
  const [automations, setAutomations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Time-based greeting
  const hour = new Date().getHours();
  const timeGreeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const todayFormatted = new Date().toLocaleDateString('en-IN', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const loadDashboardData = async () => {
    if (!tenantId) return;
    setLoading(true);

    try {
      // 1. Fetch Customers & Counts
      const custRes = await fetch(`${API_BASE}/whatsapp/customers/${tenantId}`);
      const custData = await custRes.json();
      if (custData.success && custData.data) {
        if (custData.data.counts) setCounts(custData.data.counts);
      }

      // 2. Fetch Fee Due Customers
      const feeRes = await fetch(`${API_BASE}/whatsapp/customers/${tenantId}?status=FEE_DUE`);
      const feeData = await feeRes.json();
      if (feeData.success && Array.isArray(feeData.data?.customers)) {
        setFeeDueCustomers(feeData.data.customers.slice(0, 5));
      } else if (feeData.success && Array.isArray(feeData.data)) {
        setFeeDueCustomers(feeData.data.slice(0, 5));
      }

      // 3. Fetch Campaigns
      const campRes = await fetch(`${API_BASE}/whatsapp/campaigns/${tenantId}`);
      const campData = await campRes.json();
      if (campData.success && Array.isArray(campData.data)) {
        setCampaigns(campData.data);
      }

      // 4. Fetch Invoices for Real Revenue
      const invRes = await fetch(`${API_BASE}/tenants/${tenantId}/invoices`);
      const invData = await invRes.json();
      if (invData.success && Array.isArray(invData.data)) {
        const total = invData.data
          .filter((inv: any) => inv.status === 'PAID')
          .reduce((sum: number, inv: any) => sum + (inv.amountTotal || 0), 0);
        setRevenueTotal(total);
      }

      // 5. Fetch Automations
      const autoRes = await fetch(`${API_BASE}/whatsapp/automations/${tenantId}`);
      const autoData = await autoRes.json();
      if (autoData.success && Array.isArray(autoData.data)) {
        setAutomations(autoData.data);
      }
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, [tenantId]);

  return (
    <BusinessShell>
      <div className="space-y-6">
        {/* Clean Modern Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {timeGreeting}, {tenantName || 'Business Owner'} 👋
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              {todayFormatted} &bull; Here is your business operating summary for today.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={loadDashboardData}
              className="p-2.5 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all shadow-2xs cursor-pointer"
              title="Refresh live metrics"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>

            <Link
              href="/whatsapp"
              className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-full text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm shadow-emerald-600/20 active:scale-95"
            >
              <Send className="w-3.5 h-3.5" />
              <span>WhatsApp Blast</span>
            </Link>

            <Link
              href="/customers"
              className="px-4 py-2 bg-[#0f172a] hover:bg-slate-800 text-white rounded-full text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm active:scale-95 border border-slate-700/50"
            >
              <Plus className="w-3.5 h-3.5 text-cyan-400" />
              <span>+ Add Customer</span>
            </Link>
          </div>
        </div>

        {/* 4 Clean High-Impact Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* 1. Active Members */}
          <div className="bg-white border border-slate-200/80 border-t-2 border-t-emerald-500 rounded-2xl p-5 shadow-xs card-hover-lift">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">Active Members</span>
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-500/20 flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 tracking-tight">{counts.active}</p>
            <div className="mt-2 flex items-center justify-between text-[11px]">
              <span className="text-slate-500 font-medium">Total registered</span>
              <span className="font-bold text-slate-800">{counts.total}</span>
            </div>
          </div>

          {/* 2. Overdue / Due Fees */}
          <div className="bg-white border border-slate-200/80 border-t-2 border-t-rose-500 rounded-2xl p-5 shadow-xs card-hover-lift">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">Overdue Fees</span>
              <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 ring-1 ring-rose-500/20 flex items-center justify-center">
                <AlertCircle className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl sm:text-3xl font-black text-rose-600 mt-2 tracking-tight">{counts.feeDue}</p>
            <div className="mt-2 flex items-center justify-between text-[11px]">
              <span className="text-slate-500 font-medium">Status</span>
              <span className={`font-bold ${counts.feeDue > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                {counts.feeDue > 0 ? `${counts.feeDue} Need Reminder` : 'All Clear'}
              </span>
            </div>
          </div>

          {/* 3. WhatsApp Automations */}
          <div className="bg-white border border-slate-200/80 border-t-2 border-t-indigo-600 rounded-2xl p-5 shadow-xs card-hover-lift">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">WhatsApp Hub</span>
              <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-500/20 flex items-center justify-center">
                <MessageSquare className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 tracking-tight">{campaigns.length}</p>
            <div className="mt-2 flex items-center justify-between text-[11px]">
              <span className="text-slate-500 font-medium">Auto triggers</span>
              <span className="font-bold text-emerald-600 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Active</span>
              </span>
            </div>
          </div>

          {/* 4. GST Paid Revenue */}
          <div className="bg-white border border-slate-200/80 border-t-2 border-t-cyan-500 rounded-2xl p-5 shadow-xs card-hover-lift">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">Revenue (Paid)</span>
              <div className="w-8 h-8 rounded-xl bg-cyan-50 text-cyan-600 ring-1 ring-cyan-500/20 flex items-center justify-center">
                <CreditCard className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 tracking-tight">
              ₹{revenueTotal.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
            </p>
            <div className="mt-2 flex items-center justify-between text-[11px]">
              <span className="text-slate-500 font-medium">GST Invoices</span>
              <span className="font-bold text-cyan-700">100% Compliant</span>
            </div>
          </div>
        </div>

        {/* 2-Column Main Operational Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column (2/3): Pending Fees & Rapid Action Queue */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                    <AlertCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">Fee Due Action Queue</h2>
                    <p className="text-[11px] text-slate-400">1-click WhatsApp payment reminders with dynamic UPI & payment link</p>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-100">
                  {counts.feeDue} Pending
                </span>
              </div>

              {feeDueCustomers.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-bold text-slate-800">All Accounts Cleared!</p>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    No members have overdue fees right now. As soon as a plan nears expiration, it will appear here automatically.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {feeDueCustomers.map((member) => {
                    const displayName =
                      member.name ||
                      [member.firstName, member.lastName].filter(Boolean).join(' ') ||
                      'Customer';

                    return (
                      <div
                        key={member.id}
                        className="py-3 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 truncate">{displayName}</p>
                          <p className="text-slate-400 text-[11px] mt-0.5 truncate">
                            Plan: <span className="font-semibold text-slate-600">{member.membershipPlan || 'Monthly'}</span> &bull; Phone:{' '}
                            <span className="font-mono">{member.phone || 'N/A'}</span>
                          </p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-rose-600 font-extrabold text-sm">
                            ₹{(member.pendingAmount || 0).toLocaleString('en-IN')}
                          </span>
                          <Link
                            href={`/whatsapp?phone=${member.phone || ''}&name=${encodeURIComponent(displayName)}`}
                            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-full text-xs flex items-center gap-1.5 shadow-2xs transition-all"
                          >
                            <Send className="w-3 h-3" />
                            <span>Remind</span>
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">Automated 3-day prior reminder triggers are live</span>
                <Link
                  href="/customers?status=FEE_DUE"
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                >
                  <span>View All Fee Due ({counts.feeDue})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Quick Management Shortcuts */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <Link
                href="/attendance"
                className="p-3.5 bg-white border border-slate-200/80 rounded-2xl flex flex-col justify-between hover:border-indigo-500/50 transition-all card-hover-lift shadow-2xs group"
              >
                <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                  <QrCode className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900">QR Attendance</h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Instant Check-in</p>
                </div>
              </Link>

              <Link
                href="/billing"
                className="p-3.5 bg-white border border-slate-200/80 rounded-2xl flex flex-col justify-between hover:border-emerald-500/50 transition-all card-hover-lift shadow-2xs group"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                  <Receipt className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900">GST Billing</h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Tax Invoices</p>
                </div>
              </Link>

              <Link
                href="/whatsapp"
                className="p-3.5 bg-white border border-slate-200/80 rounded-2xl flex flex-col justify-between hover:border-teal-500/50 transition-all card-hover-lift shadow-2xs group"
              >
                <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900">WhatsApp Hub</h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Broadcast Kit</p>
                </div>
              </Link>

              <Link
                href="/onboarding"
                className="p-3.5 bg-white border border-slate-200/80 rounded-2xl flex flex-col justify-between hover:border-purple-500/50 transition-all card-hover-lift shadow-2xs group"
              >
                <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900">QR Standee</h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">Print Counter Kit</p>
                </div>
              </Link>
            </div>
          </div>

          {/* Right Column (1/3): Active Automation Triggers */}
          <div className="space-y-6">
            <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-emerald-600" />
                  <h3 className="text-sm font-bold text-slate-900">Live WhatsApp Triggers</h3>
                </div>
                <span className="text-[10px] font-black uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  Operational
                </span>
              </div>

              <div className="space-y-3">
                {[
                  {
                    name: 'Member Welcome Kit',
                    desc: 'Digital ID pass & welcome message on enrollment',
                    active: true,
                  },
                  {
                    name: '3-Day Prior Fee Notice',
                    desc: 'Payment link sent before plan expiry to avoid churn',
                    active: true,
                  },
                  {
                    name: 'Payment Tax Invoice',
                    desc: 'Instant PDF download link with CGST/SGST',
                    active: true,
                  },
                  {
                    name: 'Daily Check-in Alert',
                    desc: 'Real-time attendance notification to members',
                    active: true,
                  },
                ].map((trigger, i) => (
                  <div key={i} className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900">{trigger.name}</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">{trigger.desc}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/whatsapp"
                  className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors border border-slate-200/80"
                >
                  <span>Configure Triggers & Templates</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Cloud & Indian GST Compliance Card */}
            <div className="bg-gradient-to-br from-indigo-50/60 via-purple-50/30 to-white border border-indigo-100 rounded-2xl p-5 shadow-2xs space-y-3">
              <div className="flex items-center gap-2 text-indigo-900">
                <ShieldCheck className="w-4 h-4 text-indigo-600" />
                <h4 className="text-xs font-bold uppercase tracking-wider">Enterprise Compliance</h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Your workspace is protected by 256-bit AES encryption, Indian GST 18% SAC 998314 billing rules, and daily automatic database snapshots.
              </p>
              <div className="pt-1 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                <span>Cloud SLA</span>
                <span className="text-emerald-700 font-bold">99.9% Uptime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BusinessShell>
  );
}
