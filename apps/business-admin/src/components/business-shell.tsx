'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  CreditCard,
  CalendarCheck,
  Settings,
  Bell,
  Search,
  ChevronDown,
  Building2,
  Sparkles,
  Zap,
  Menu,
  X,
  ShieldAlert,
  LogOut,
  Mail,
  UserCheck,
  QrCode,
  BookOpen,
  Calendar,
  Pill,
  Receipt,
  Boxes,
  Package,
  Truck,
  DollarSign,
  Clock,
  ShoppingBag,
  CheckCheck,
  Plus,
  Camera,
  Loader2,
} from 'lucide-react';
import { useActiveTenant } from '@/lib/tenant';
import { useTenantModules } from '@/lib/modules';
import { getApiBaseUrl } from '@/lib/api';
import { AnnouncementBanner } from './announcement-banner';

interface BusinessShellProps {
  children: React.ReactNode;
}

export function BusinessShell({ children }: BusinessShellProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { tenantId, tenantName, logoUrl, isImpersonating, isReady, exitImpersonation, updateLogo } = useActiveTenant();
  const { activeKeys, crmLabel, categoryName } = useTenantModules(tenantId);
  const [subInfo, setSubInfo] = useState<{ planName: string; status: string; daysRemaining: number } | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [isHeaderUploading, setIsHeaderUploading] = useState(false);

  const handleHeaderLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !tenantId) return;
    try {
      setIsHeaderUploading(true);
      const formData = new FormData();
      formData.append('file', file);
      const API_BASE = getApiBaseUrl();
      const res = await fetch(`${API_BASE}/uploads/image?folder=tenant-logos`, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      const newUrl = data.url || data.data?.url;
      if (newUrl) {
        updateLogo(newUrl);
        await fetch(`${API_BASE}/tenants/${tenantId}/profile`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ logoUrl: newUrl }),
        });
      }
    } catch (err) {
      console.error('Failed to upload logo from header:', err);
    } finally {
      setIsHeaderUploading(false);
      if (e.target) e.target.value = '';
    }
  };

  useEffect(() => {
    if (!tenantId) return;
    const API_BASE = getApiBaseUrl();
    fetch(`${API_BASE}/tenants/${tenantId}/subscription`)
      .then((r) => r.json())
      .then((d) => {
        if (d.success && d.data?.currentSubscription) {
          setSubInfo(d.data.currentSubscription);
        }
      })
      .catch(() => {});
  }, [tenantId]);

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('webin10_active_tenant_id');
      localStorage.removeItem('webin10_active_tenant_name');
      localStorage.removeItem('webin10_is_support_mode');
      localStorage.removeItem('webin10_impersonate_tenant_id');
      localStorage.removeItem('webin10_impersonate_tenant_name');
      localStorage.removeItem('webin10_auth_token');
      localStorage.removeItem('webin10_refresh_token');

      if (isImpersonating) {
        exitImpersonation();
      } else {
        window.location.href = '/login';
      }
    }
  };

  const initials = tenantName
    ? tenantName
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase())
        .join('')
    : 'BZ';

  // If no tenant is active or if the tenant was deleted from the database:
  if (isReady && !tenantId) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center shadow-2xl space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/30 flex items-center justify-center mx-auto">
            <Building2 className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white">No Active Business Workspace</h2>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              This workspace has been deleted or expired in the database. Please sign in with your active business credentials or register a new workspace.
            </p>
          </div>
          <div className="space-y-3 pt-2">
            <Link
              href="/login"
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>Sign In to Your Business</span>
            </Link>
            <Link
              href="/register"
              className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-xs transition-all border border-slate-700 flex items-center justify-center gap-2"
            >
              <span>Register New Business (14-Day Free Trial)</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

interface NavItem {
  name: string;
  href: string;
  icon: any;
  highlight?: boolean;
  badge?: string;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

  // Grouped Navigation for Clean, Modern SaaS UX
  const navGroups: NavGroup[] = [
    {
      title: 'CORE',
      items: [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { name: crmLabel || 'Customers & CRM', href: '/customers', icon: Users },
        ...(activeKeys?.includes('attendance_qr')
          ? [{ name: 'Attendance & QR', href: '/attendance', icon: QrCode }]
          : []),
      ],
    },
    {
      title: 'MARKETING & AUTOMATION',
      items: [
        {
          name: 'WhatsApp Hub',
          href: '/whatsapp',
          icon: MessageSquare,
          highlight: true,
          badge: 'Auto',
        },
        {
          name: 'Email Hub',
          href: '/email',
          icon: Mail,
        },
      ],
    },
    {
      title: 'OPERATIONS',
      items: [
        ...(activeKeys?.includes('courses_batches')
          ? [{ name: 'Batches & Courses', href: '/batches', icon: BookOpen }]
          : []),
        ...(activeKeys?.includes('appointments')
          ? [{ name: 'Appointments', href: '/appointments', icon: Calendar }]
          : []),
        ...(activeKeys?.includes('inventory')
          ? [{ name: 'Inventory & Stock', href: '/inventory', icon: Package }]
          : []),
        ...(activeKeys?.includes('procurement')
          ? [{ name: 'Purchase & Vendors', href: '/procurement', icon: Truck }]
          : []),
        ...(activeKeys?.includes('catalogue')
          ? [{ name: 'Price Catalogue', href: '/catalogue', icon: ShoppingBag }]
          : []),
        ...(activeKeys?.includes('workforce')
          ? [{ name: 'Staff Rosters', href: '/workforce', icon: Clock }]
          : []),
        ...(activeKeys?.includes('medicine_refill')
          ? [{ name: 'Prescriptions', href: '/refills', icon: Pill }]
          : []),
      ],
    },
    {
      title: 'FINANCE & BILLING',
      items: [
        { name: 'Plan & Billing', href: '/billing', icon: CreditCard },
        ...(activeKeys?.includes('udhar_khata')
          ? [{ name: 'Udhar Khata & Ledger', href: '/khata', icon: Receipt }]
          : []),
        ...(activeKeys?.includes('expenses')
          ? [{ name: 'Expenses & Cashbook', href: '/expenses', icon: DollarSign }]
          : []),
        ...(activeKeys?.includes('reconciliation')
          ? [{ name: 'Reconciliation', href: '/reconciliation', icon: CheckCheck }]
          : []),
      ],
    },
    {
      title: 'WORKSPACE',
      items: [
        { name: 'Team & Staff', href: '/team', icon: UserCheck },
        { name: 'Feature Modules', href: '/modules', icon: Boxes, badge: 'Apps' },
        { name: 'Setup Wizard 🪄', href: '/onboarding', icon: Sparkles },
        { name: 'Settings', href: '/settings', icon: Settings },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans">
      {/* ⚠️ SUPER ADMIN IMPERSONATION RED BAR */}
      {isImpersonating && (
        <div className="bg-red-600 text-white font-medium px-4 py-2.5 text-xs sm:text-sm flex flex-wrap items-center justify-between gap-3 shadow-md sticky top-0 z-50 border-b border-red-700">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="relative flex h-3 w-3 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
            </span>
            <div className="truncate">
              <span>
                ⚠️ You are viewing <strong>{tenantName}</strong> in Super Admin Support Mode (Audited)
              </span>
            </div>
          </div>
          <button
            onClick={exitImpersonation}
            className="px-3.5 py-1.5 bg-white hover:bg-red-50 text-red-700 rounded-full text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 shrink-0 cursor-pointer"
            title="Exit Support Mode and Return to Super Admin"
          >
            <LogOut className="w-3.5 h-3.5 text-red-700" />
            <span>Exit Support Mode</span>
          </button>
        </div>
      )}

      {/* Global Hidden File Input for instant 1-click brand logo / avatar upload */}
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        className="hidden"
        onChange={handleHeaderLogoUpload}
      />

      <div className="flex-1 flex">
        {/* SIDEBAR (Desktop) */}
        <aside className={`hidden lg:flex lg:flex-col lg:w-64 bg-white border-r border-slate-200/80 fixed z-30 ${isImpersonating ? 'top-10 bottom-0' : 'inset-y-0'}`}>
          {/* Brand Header */}
          <div className="h-16 flex items-center justify-between px-5 border-b border-slate-100 bg-white">
            <div className="flex items-center gap-2.5 min-w-0">
              {/* Click to Upload Brand Logo */}
              <div className="relative group shrink-0">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isHeaderUploading}
                  className="relative cursor-pointer block rounded-xl focus:outline-none"
                  title="Click to upload/change brand logo instantly"
                >
                  {isHeaderUploading ? (
                    <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs">
                      <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                    </div>
                  ) : logoUrl ? (
                    <img
                      src={logoUrl}
                      alt={tenantName || 'Brand Logo'}
                      className="w-9 h-9 rounded-xl object-contain bg-white border border-slate-200/80 shadow-xs shrink-0 group-hover:scale-105 group-hover:ring-2 group-hover:ring-emerald-500 transition-all p-0.5"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-slate-950 font-black text-lg shadow-md shadow-emerald-500/20 shrink-0 group-hover:scale-105 group-hover:ring-2 group-hover:ring-emerald-500 transition-all">
                      {(tenantName || 'W').charAt(0).toUpperCase()}
                    </div>
                  )}
                  <span className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-xs border border-slate-200 text-slate-500 group-hover:text-emerald-600 transition-colors">
                    <Camera className="w-2.5 h-2.5" />
                  </span>
                </button>
              </div>

              <Link href="/dashboard" className="min-w-0 group hover:opacity-85 transition-opacity">
                <span className="font-extrabold text-slate-900 tracking-tight text-sm block leading-tight truncate group-hover:text-emerald-600 transition-colors">
                  {tenantName || 'Webin10'}
                </span>
                <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>{categoryName || 'Business OS'}</span>
                </span>
              </Link>
            </div>
          </div>

          {/* Plan Pill */}
          <div className="px-4 pt-3 pb-2">
            <div className="p-2.5 bg-gradient-to-br from-indigo-50/70 via-purple-50/40 to-sky-50/60 border border-indigo-100/80 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0 shadow-2xs">
                  <Sparkles className="w-3 h-3" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-extrabold text-slate-900 truncate">
                    {subInfo?.planName || 'Active Plan'}
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium">
                    {subInfo?.daysRemaining !== undefined ? `${subInfo.daysRemaining} days left` : 'Live Workspace'}
                  </p>
                </div>
              </div>
              <Link
                href="/billing"
                className="text-[10px] font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 px-2.5 py-1 rounded-full shadow-xs shrink-0 transition-transform active:scale-95"
              >
                Upgrade
              </Link>
            </div>
          </div>

          {/* Grouped Navigation Links */}
          <nav className="flex-1 px-3 py-2 space-y-4 sidebar-scroll overscroll-contain">
            {navGroups.map((group) => {
              if (group.items.length === 0) return null;

              return (
                <div key={group.title} className="space-y-1">
                  <p className="px-3 text-[10px] font-black tracking-wider text-slate-400 uppercase mb-1">
                    {group.title}
                  </p>
                  {group.items.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-150 ${
                          isActive
                            ? 'bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white shadow-md shadow-slate-950/20 font-bold border-l-[3px] border-cyan-400 pl-2.5'
                            : item.highlight
                            ? 'text-indigo-700 hover:bg-indigo-50/70 font-semibold'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 font-medium'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              isActive
                                ? 'text-cyan-400'
                                : item.highlight
                                ? 'text-indigo-600'
                                : 'text-slate-400'
                            }`}
                          />
                          <span className="truncate">{item.name}</span>
                        </div>

                        {item.badge && (
                          <span
                            className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider shrink-0 ${
                              isActive
                                ? 'bg-cyan-400/20 text-cyan-300 border border-cyan-400/30'
                                : item.highlight
                                ? 'bg-indigo-100 text-indigo-700 font-extrabold'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              );
            })}
          </nav>

          {/* Footer User Profile & Logout */}
          <div className="p-3 border-t border-slate-100 bg-slate-50/60">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                {logoUrl ? (
                  <img
                    src={logoUrl}
                    alt={tenantName || 'Profile'}
                    className="w-8 h-8 rounded-full object-cover bg-white border border-slate-200 shadow-2xs shrink-0"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-[#0f172a] text-white font-bold flex items-center justify-center text-xs shrink-0 shadow-2xs">
                    {initials}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">{tenantName}</p>
                  <p className="text-[10px] text-slate-500 truncate">
                    {isImpersonating ? 'Support Mode' : 'Owner'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all cursor-pointer"
                title="Log Out of Workspace"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT AREA */}
        <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
          {/* Top Header */}
          <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-20 flex items-center justify-between px-4 sm:px-8">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-all"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-slate-400">
                <span className="text-slate-900 font-bold">{tenantName}</span>
                <span>/</span>
                <span className="text-slate-500 capitalize">{pathname.replace('/', '') || 'Dashboard'}</span>
              </div>
            </div>

            {/* Header Right Actions */}
            <div className="flex items-center gap-3">
              <Link
                href="/customers"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0f172a] hover:bg-slate-800 text-white rounded-full text-xs font-bold transition-all shadow-sm hover:shadow-md border border-slate-700/50"
              >
                <Plus className="w-3.5 h-3.5 text-cyan-400" />
                <span>+ New {crmLabel?.includes('Student') ? 'Student' : 'Member'}</span>
              </Link>

              <div className="relative">
                <button className="p-2 rounded-full text-slate-500 hover:bg-slate-100 transition-all relative">
                  <Bell className="w-4 h-4" />
                  <span className="w-2 h-2 rounded-full bg-emerald-500 absolute top-1.5 right-1.5 ring-2 ring-white"></span>
                </button>
              </div>

              <div className="h-4 w-px bg-slate-200"></div>

              <div className="flex items-center gap-2">
                <div className="relative group">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isHeaderUploading}
                    className="relative cursor-pointer block rounded-full focus:outline-none"
                    title="Click to change logo/avatar instantly"
                  >
                    {isHeaderUploading ? (
                      <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center shadow-xs">
                        <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                      </div>
                    ) : logoUrl ? (
                      <img
                        src={logoUrl}
                        alt={tenantName || 'Account Avatar'}
                        className="w-8 h-8 rounded-full object-cover bg-white border border-slate-200 shadow-xs shrink-0 group-hover:ring-2 group-hover:ring-indigo-500 transition-all"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-600 text-white text-xs font-bold flex items-center justify-center shadow-xs group-hover:ring-2 group-hover:ring-indigo-500 transition-all">
                        {initials}
                      </div>
                    )}
                    <span className="absolute -bottom-0.5 -right-0.5 bg-white rounded-full p-0.5 shadow-xs border border-slate-200 text-slate-500 group-hover:text-indigo-600 transition-colors">
                      <Camera className="w-2.5 h-2.5" />
                    </span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-3 py-1.5 text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-full transition-all flex items-center gap-1.5 text-xs font-bold border border-slate-200/80 cursor-pointer shadow-2xs"
                  title="Log out of Business Workspace"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">Logout</span>
                </button>
              </div>
            </div>
          </header>

          {/* Mobile Backdrop Overlay */}
          <div
            className={`fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs transition-opacity duration-300 lg:hidden ${
              mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Mobile Slide-Over Sidebar Drawer */}
          <aside
            className={`fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out lg:hidden ${
              mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            {/* Header with Close Button */}
            <div className="h-16 flex items-center justify-between px-5 border-b border-slate-100 bg-white shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isHeaderUploading}
                  className="relative cursor-pointer block rounded-xl focus:outline-none shrink-0"
                  title="Click to change brand logo"
                >
                  {logoUrl ? (
                    <img
                      src={logoUrl}
                      alt={tenantName || 'Brand Logo'}
                      className="w-9 h-9 rounded-xl object-contain bg-white border border-slate-200 shadow-xs shrink-0 p-0.5"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-slate-950 font-black text-lg shadow-sm">
                      {(tenantName || 'W').charAt(0).toUpperCase()}
                    </div>
                  )}
                  <span className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-xs border border-slate-200 text-slate-500">
                    <Camera className="w-2.5 h-2.5" />
                  </span>
                </button>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-w-0"
                >
                  <span className="font-extrabold text-slate-900 tracking-tight text-sm block leading-tight truncate">
                    {tenantName || 'Webin10'}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>{categoryName || 'Business OS'}</span>
                  </span>
                </Link>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Links inside Drawer */}
            <nav className="flex-1 px-3 py-3 space-y-4 sidebar-scroll overscroll-contain">
              {navGroups.map((group) => {
                if (group.items.length === 0) return null;
                return (
                  <div key={group.title} className="space-y-1">
                    <p className="px-3 text-[10px] font-black tracking-wider text-slate-400 uppercase mb-1">
                      {group.title}
                    </p>
                    {group.items.map((item) => {
                      const isActive = pathname === item.href;
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-150 ${
                            isActive
                              ? 'bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 text-white shadow-md font-bold border-l-[3px] border-cyan-400 pl-2.5'
                              : item.highlight
                              ? 'text-indigo-700 hover:bg-indigo-50 font-semibold'
                              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 font-medium'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                            <span className="truncate">{item.name}</span>
                          </div>
                          {item.badge && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider bg-indigo-100 text-indigo-700">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                );
              })}
            </nav>

            {/* Drawer Footer with Logout */}
            <div className="p-3 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                {logoUrl ? (
                  <img
                    src={logoUrl}
                    alt={tenantName || 'Profile'}
                    className="w-8 h-8 rounded-full object-cover bg-white border border-slate-200 shadow-2xs shrink-0"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-slate-900 text-white font-bold flex items-center justify-center text-xs shrink-0">
                    {initials}
                  </div>
                )}
                <span className="text-xs font-bold text-slate-800 truncate">{tenantName}</span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                title="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </aside>

          {/* Platform-Wide Announcement Banner */}
          <AnnouncementBanner tenantId={tenantId} />

          {/* Page Container */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
