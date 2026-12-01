'use client';

import React, { useState, useEffect } from 'react';
import { AdminShell } from '@/components/admin-shell';
import { apiRequest } from '@/lib/api';
import {
  Globe,
  Save,
  RotateCcw,
  ExternalLink,
  Sparkles,
  Layers,
  BarChart3,
  CheckCircle2,
  DollarSign,
  MessageSquare,
  Building,
  HelpCircle,
  AlertCircle,
  Plus,
  Trash2,
  Loader2,
  Check,
  BookOpen,
  ArrowRight,
  Users,
  ImageIcon,
  Briefcase,
  ChevronDown,
  Search,
} from 'lucide-react';
import Link from 'next/link';
import { ImageUploader } from '@/components/image-uploader';

export default function LandingCmsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<
    | 'branding'
    | 'seo'
    | 'hero'
    | 'metrics'
    | 'features'
    | 'about'
    | 'services'
    | 'industries'
    | 'whyChoose'
    | 'team'
    | 'testimonials'
    | 'pricing'
    | 'faqs'
    | 'footer'
  >('branding');
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [data, setData] = useState<any>(null);

  const loadCmsData = async () => {
    setLoading(true);
    setLoadError(null);
    let res = await apiRequest('/super-admin/cms/landing');

    // Fallback via same-origin Next.js proxy if external API domain fails
    if (!res.success && typeof window !== 'undefined') {
      try {
        const token = localStorage.getItem('webin10_admin_token');
        const proxyRes = await fetch('/api/cms/landing', {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          cache: 'no-store',
        });
        const json = await proxyRes.json();
        if (proxyRes.ok && (json.data?.content || json.content)) {
          res = { success: true, data: json.data || json };
        } else {
          res = {
            success: false,
            data: null,
            error: json.error?.message || json.error || `HTTP ${proxyRes.status} (${res.error || 'Proxy failed'})`,
          };
        }
      } catch (err: any) {
        res = {
          success: false,
          data: null,
          error: `${res.error || 'API failed'} | Proxy: ${err.message}`,
        };
      }
    }

    if (res.success && res.data?.content) {
      setData(res.data.content);
    } else {
      const msg = res.error || 'Failed to load CMS content from backend API.';
      setLoadError(msg);
      setNotice({ type: 'error', message: msg });
    }
    setLoading(false);
  };

  useEffect(() => {
    loadCmsData();
  }, []);

  const handleSave = async () => {
    if (!data) return;
    setSaving(true);
    setNotice(null);

    const res = await apiRequest('/super-admin/cms/landing', {
      method: 'PUT',
      body: JSON.stringify(data),
    });

    if (res.success) {
      setNotice({ type: 'success', message: 'Landing page CMS content published live successfully!' });
    } else {
      setNotice({ type: 'error', message: res.error || 'Failed to save CMS changes.' });
    }
    setSaving(false);
  };

  const handleReset = async () => {
    if (!confirm('Are you sure you want to reset the landing page to factory default contents? Any custom edits will be reverted.')) {
      return;
    }
    setResetting(true);
    setNotice(null);

    const res = await apiRequest('/super-admin/cms/landing/reset', {
      method: 'POST',
    });

    if (res.success) {
      setData(res.data.content);
      setNotice({ type: 'success', message: 'Landing page has been reset to factory defaults.' });
    } else {
      setNotice({ type: 'error', message: res.error || 'Failed to reset CMS defaults.' });
    }
    setResetting(false);
  };

  if (loading) {
    return (
      <AdminShell>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
          <p className="text-sm text-slate-500">Loading Landing Page CMS content...</p>
        </div>
      </AdminShell>
    );
  }

  if (!data) {
    return (
      <AdminShell>
        <div className="max-w-xl mx-auto mt-16 bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900 rounded-2xl p-8 text-center space-y-4 shadow-sm">
          <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Unable to Load Landing Page CMS
          </h2>
          <p className="text-xs font-mono text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 p-3 rounded-xl break-words">
            {loadError || 'Backend API did not return CMS data. Verify webin10-backend is running on port 4000.'}
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={loadCmsData}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retry Loading CMS</span>
            </button>
          </div>
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        {/* Top Header Card */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Landing Page CMS</h1>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded-full border border-emerald-200 dark:border-emerald-800 uppercase tracking-wider">
                  Live Dynamic
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Manage hero text, metrics, feature pillars, pricing tiers, and footer info on the public landing page in real-time.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <a
              href="http://localhost:3002/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live Site Preview</span>
            </a>

            <button
              type="button"
              onClick={handleReset}
              disabled={resetting || saving}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors disabled:opacity-50"
            >
              <RotateCcw className={`w-3.5 h-3.5 ${resetting ? 'animate-spin' : ''}`} />
              <span>Reset Defaults</span>
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all cursor-pointer disabled:opacity-50"
            >
              {saving ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Publishing...</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>Publish Changes</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Notice alert */}
        {notice && (
          <div
            className={`p-4 rounded-xl border flex items-center justify-between gap-3 text-xs font-medium animate-in fade-in duration-200 ${
              notice.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300'
            }`}
          >
            <div className="flex items-center gap-2">
              {notice.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
              <span>{notice.message}</span>
            </div>
            <button
              onClick={() => setNotice(null)}
              className="hover:opacity-75 cursor-pointer font-bold"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Tab Navigation Navigation Bar */}
        <div className="flex items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-slate-900/60 rounded-2xl overflow-x-auto border border-slate-200/70 dark:border-slate-800">
          {[
            { id: 'branding', label: '0. Branding & Logos', icon: ImageIcon },
            { id: 'seo', label: '1. SEO & Google Rank', icon: Search },
            { id: 'hero', label: '2. Hero & Pillars', icon: Sparkles },
            { id: 'metrics', label: '3. Metrics Bar', icon: BarChart3 },
            { id: 'features', label: '4. Core Features', icon: Layers },
            { id: 'about', label: '5. About Us', icon: BookOpen },
            { id: 'services', label: '6. Live Showcases', icon: CheckCircle2 },
            { id: 'industries', label: '7. Industries', icon: Briefcase },
            { id: 'whyChoose', label: '8. Impact & Results', icon: HelpCircle },
            { id: 'team', label: '9. Team Members', icon: Users },
            { id: 'testimonials', label: '10. Reviews & Ratings', icon: MessageSquare },
            { id: 'pricing', label: '11. Pricing Plans', icon: DollarSign },
            { id: 'faqs', label: '12. FAQs', icon: ChevronDown },
            { id: 'footer', label: '13. Footer & Contact', icon: Building },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${active ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 0: BRANDING & LOGOS */}
        {activeTab === 'branding' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Brand Logos & Identity</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Upload official logos shown across landing page navbar, footer, and browser favicon.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Header Navigation Logo
                </label>
                <ImageUploader
                  value={data.branding?.logoUrl || ''}
                  onChange={(url) =>
                    setData({
                      ...data,
                      branding: { ...(data.branding || {}), logoUrl: url },
                    })
                  }
                  folder="branding"
                  aspect="square"
                  placeholderText="Upload Navbar Logo (PNG/SVG)"
                />
                <p className="text-[11px] text-slate-400">Replaces default 'W' emblem on public header.</p>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Footer Brand Logo
                </label>
                <ImageUploader
                  value={data.branding?.footerLogoUrl || ''}
                  onChange={(url) =>
                    setData({
                      ...data,
                      branding: { ...(data.branding || {}), footerLogoUrl: url },
                    })
                  }
                  folder="branding"
                  aspect="square"
                  placeholderText="Upload Footer Logo"
                />
                <p className="text-[11px] text-slate-400">Appears next to Webin10 company credentials.</p>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Browser Favicon
                </label>
                <ImageUploader
                  value={data.branding?.faviconUrl || ''}
                  onChange={(url) =>
                    setData({
                      ...data,
                      branding: { ...(data.branding || {}), faviconUrl: url },
                    })
                  }
                  folder="branding"
                  aspect="circle"
                  placeholderText="Upload Favicon (32x32 / 64x64)"
                />
                <p className="text-[11px] text-slate-400">Browser tab icon shown to visitors.</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 1: SEO & GOOGLE SEARCH RANKING */}
        {activeTab === 'seo' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Search Engine Optimization (Google / Bing / WhatsApp Preview)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Optimize Meta Title, Description, Target Keywords, Canonical URL &amp; Rich Schema for top Google Search rankings.
              </p>
            </div>

            {/* Live Google Search Snippet Simulator */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                Live Google Search Preview
              </div>
              <div className="text-[11px] text-emerald-700 dark:text-emerald-400 truncate">
                {data.seo?.canonicalBaseUrl || 'https://webin10.in'}
              </div>
              <div className="text-base font-semibold text-blue-700 dark:text-blue-400 leading-snug line-clamp-1">
                {data.seo?.metaTitle || 'Webin10 — Business OS'}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                {data.seo?.metaDescription || ''}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    SEO Meta Title (Optimal: 50–70 chars)
                  </label>
                  <span className="text-[11px] text-slate-400">
                    {(data.seo?.metaTitle || '').length} chars
                  </span>
                </div>
                <input
                  type="text"
                  value={data.seo?.metaTitle || ''}
                  onChange={(e) =>
                    setData({ ...data, seo: { ...(data.seo || {}), metaTitle: e.target.value } })
                  }
                  placeholder="Webin10 — Best Business Management Software for Indian Gyms, Coaching & Retail"
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    SEO Meta Description (Optimal: 140–160 chars)
                  </label>
                  <span className="text-[11px] text-slate-400">
                    {(data.seo?.metaDescription || '').length} chars
                  </span>
                </div>
                <textarea
                  rows={3}
                  value={data.seo?.metaDescription || ''}
                  onChange={(e) =>
                    setData({ ...data, seo: { ...(data.seo || {}), metaDescription: e.target.value } })
                  }
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Target Search Keywords (comma-separated)
                </label>
                <textarea
                  rows={2}
                  value={data.seo?.keywords || ''}
                  onChange={(e) =>
                    setData({ ...data, seo: { ...(data.seo || {}), keywords: e.target.value } })
                  }
                  placeholder="gym software india, coaching crm, salon booking app, udhar khata, gst billing..."
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Canonical Public Website URL
                  </label>
                  <input
                    type="url"
                    value={data.seo?.canonicalBaseUrl || ''}
                    onChange={(e) =>
                      setData({ ...data, seo: { ...(data.seo || {}), canonicalBaseUrl: e.target.value } })
                    }
                    placeholder="https://webin10.in"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Google Search Console Verification Code
                  </label>
                  <input
                    type="text"
                    value={data.seo?.googleVerificationCode || ''}
                    onChange={(e) =>
                      setData({ ...data, seo: { ...(data.seo || {}), googleVerificationCode: e.target.value } })
                    }
                    placeholder="Paste google-site-verification token"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Social / WhatsApp / OpenGraph Share Image (1200×630 recommended, optional auto-generated fallback)
                </label>
                <ImageUploader
                  value={data.seo?.ogImageUrl || ''}
                  onChange={(url) =>
                    setData({ ...data, seo: { ...(data.seo || {}), ogImageUrl: url } })
                  }
                  folder="seo"
                  aspect="video"
                  placeholderText="Upload OpenGraph Share Banner"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 1: HERO */}
        {activeTab === 'hero' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Hero Section & Announcement Bar</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">First impression when a visitor lands on the homepage.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Top Launch Announcement Bar (Optional)
                </label>
                <input
                  type="text"
                  value={data.hero?.noticeBannerText || ''}
                  onChange={(e) =>
                    setData({ ...data, hero: { ...data.hero, noticeBannerText: e.target.value } })
                  }
                  placeholder="e.g. 🔥 Special Launch Offer: 14-Day Full Access Free Trial..."
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Main Headline (First Line) *
                  </label>
                  <input
                    type="text"
                    value={data.hero?.badge || ''}
                    onChange={(e) =>
                      setData({ ...data, hero: { ...data.hero, badge: e.target.value } })
                    }
                    placeholder="e.g. Run Your Gym & Academy"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Gradient Accent Headline (Second Line) *
                  </label>
                  <input
                    type="text"
                    value={data.hero?.gradientText || ''}
                    onChange={(e) =>
                      setData({ ...data, hero: { ...data.hero, gradientText: e.target.value } })
                    }
                    placeholder="e.g. On 100% Autopilot"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Sub-heading / Product Tagline
                </label>
                <input
                  type="text"
                  value={data.hero?.osLabel || ''}
                  onChange={(e) =>
                    setData({ ...data, hero: { ...data.hero, osLabel: e.target.value } })
                  }
                  placeholder="e.g. Webin10 Business OS"
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Hero Paragraph Description *
                </label>
                <textarea
                  rows={3}
                  value={data.hero?.description || ''}
                  onChange={(e) =>
                    setData({ ...data, hero: { ...data.hero, description: e.target.value } })
                  }
                  placeholder="Detailed description of what the platform solves..."
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="space-y-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Primary CTA Button</div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">Button Text</label>
                    <input
                      type="text"
                      value={data.hero?.primaryCtaText || ''}
                      onChange={(e) =>
                        setData({ ...data, hero: { ...data.hero, primaryCtaText: e.target.value } })
                      }
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">Destination URL / Anchor</label>
                    <input
                      type="text"
                      value={data.hero?.primaryCtaLink || ''}
                      onChange={(e) =>
                        setData({ ...data, hero: { ...data.hero, primaryCtaLink: e.target.value } })
                      }
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                  </div>
                </div>

                <div className="space-y-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Secondary Nav / Button</div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">Button Text</label>
                    <input
                      type="text"
                      value={data.hero?.secondaryCtaText || ''}
                      onChange={(e) =>
                        setData({ ...data, hero: { ...data.hero, secondaryCtaText: e.target.value } })
                      }
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">Destination URL</label>
                    <input
                      type="text"
                      value={data.hero?.secondaryCtaLink || ''}
                      onChange={(e) =>
                        setData({ ...data, hero: { ...data.hero, secondaryCtaLink: e.target.value } })
                      }
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Hero Trust Pill Text (Above Headline)
                </label>
                <input
                  type="text"
                  value={data.hero?.trustBadgeText || ''}
                  onChange={(e) =>
                    setData({ ...data, hero: { ...data.hero, trustBadgeText: e.target.value } })
                  }
                  placeholder="e.g. Trusted by 500+ Indian Gyms, Academies, Salons & Stores"
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>

              {/* Hero Pillar Cards (Grexa-style quick feature cards) */}
              <div className="pt-2 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      Hero Feature Selector Cards
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Quick highlight cards inside the Hero linking to your live platform showcases.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(data.hero?.pillars || []).map((pillar: any, idx: number) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 space-y-2"
                    >
                      <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 dark:text-slate-400">
                        <span>Pillar Card #{idx + 1}</span>
                        <span className="px-2 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800 text-[10px]">
                          {pillar.badge || 'Module'}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={pillar.title || ''}
                          onChange={(e) => {
                            const copy = [...(data.hero?.pillars || [])];
                            copy[idx] = { ...copy[idx], title: e.target.value };
                            setData({ ...data, hero: { ...data.hero, pillars: copy } });
                          }}
                          placeholder="Title"
                          className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                        />
                        <input
                          type="text"
                          value={pillar.badge || ''}
                          onChange={(e) => {
                            const copy = [...(data.hero?.pillars || [])];
                            copy[idx] = { ...copy[idx], badge: e.target.value };
                            setData({ ...data, hero: { ...data.hero, pillars: copy } });
                          }}
                          placeholder="Badge (e.g. Meta API)"
                          className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                        />
                      </div>
                      <input
                        type="text"
                        value={pillar.subtitle || ''}
                        onChange={(e) => {
                          const copy = [...(data.hero?.pillars || [])];
                          copy[idx] = { ...copy[idx], subtitle: e.target.value };
                          setData({ ...data, hero: { ...data.hero, pillars: copy } });
                        }}
                        placeholder="Short action subtitle"
                        className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Hero Section Visual Graphic / Screenshot
                </label>
                <ImageUploader
                  value={data.hero?.heroImage || ''}
                  onChange={(url) =>
                    setData({ ...data, hero: { ...data.hero, heroImage: url } })
                  }
                  folder="landing-hero"
                  aspect="video"
                  placeholderText="Upload Hero illustration or platform screenshot"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: METRICS */}
        {activeTab === 'metrics' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Platform Fun Factor & Metrics Bar</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Highlighted achievement numbers displayed across the homepage.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(data.metrics || []).map((m: any, idx: number) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 space-y-3">
                  <div className="text-xs font-bold text-slate-700 dark:text-slate-300">Metric Card #{idx + 1}</div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">Display Value (e.g. 99.4%)</label>
                    <input
                      type="text"
                      value={m.value}
                      onChange={(e) => {
                        const copy = [...data.metrics];
                        copy[idx].value = e.target.value;
                        setData({ ...data, metrics: copy });
                      }}
                      className="w-full px-3 py-1.5 text-xs font-bold text-emerald-600 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">Metric Description Label</label>
                    <input
                      type="text"
                      value={m.label}
                      onChange={(e) => {
                        const copy = [...data.metrics];
                        copy[idx].label = e.target.value;
                        setData({ ...data, metrics: copy });
                      }}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: FEATURES */}
        {activeTab === 'features' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Core Feature Pillars</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">The 4 primary value pillars under 'Everything Your Gym Or Studio Needs To Scale'.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Section Sub-title</label>
                <input
                  type="text"
                  value={data.features?.subTitle || ''}
                  onChange={(e) =>
                    setData({ ...data, features: { ...data.features, subTitle: e.target.value } })
                  }
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Main Heading</label>
                <input
                  type="text"
                  value={data.features?.title || ''}
                  onChange={(e) =>
                    setData({ ...data, features: { ...data.features, title: e.target.value } })
                  }
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                />
              </div>
            </div>

            <div className="space-y-4 pt-2">
              {(data.features?.items || []).map((feat: any, idx: number) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Feature Pillar #{idx + 1}</span>
                    <span className="px-2 py-0.5 text-[10px] bg-slate-200 dark:bg-slate-800 rounded font-semibold">{feat.badge || 'Active'}</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 mb-1">Feature Name</label>
                      <input
                        type="text"
                        value={feat.title}
                        onChange={(e) => {
                          const copy = [...data.features.items];
                          copy[idx].title = e.target.value;
                          setData({ ...data, features: { ...data.features, items: copy } });
                        }}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 mb-1">Badge Tag</label>
                      <input
                        type="text"
                        value={feat.badge || ''}
                        onChange={(e) => {
                          const copy = [...data.features.items];
                          copy[idx].badge = e.target.value;
                          setData({ ...data, features: { ...data.features, items: copy } });
                        }}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">Feature Description</label>
                    <textarea
                      rows={2}
                      value={feat.description}
                      onChange={(e) => {
                        const copy = [...data.features.items];
                        copy[idx].description = e.target.value;
                        setData({ ...data, features: { ...data.features, items: copy } });
                      }}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: ABOUT US */}
        {activeTab === 'about' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">About Webin10 Section</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Detailed company pitch, value proposition bullets, and secondary call to action.</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Section Sub-title
                  </label>
                  <input
                    type="text"
                    value={data.about?.subTitle || ''}
                    onChange={(e) =>
                      setData({ ...data, about: { ...data.about, subTitle: e.target.value } })
                    }
                    placeholder="e.g. ABOUT WEBIN10"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Main Heading
                  </label>
                  <input
                    type="text"
                    value={data.about?.title || ''}
                    onChange={(e) =>
                      setData({ ...data, about: { ...data.about, title: e.target.value } })
                    }
                    placeholder="e.g. Operate your club with Webin10 OS"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Detailed Description Paragraph
                </label>
                <textarea
                  rows={4}
                  value={data.about?.description || ''}
                  onChange={(e) =>
                    setData({ ...data, about: { ...data.about, description: e.target.value } })
                  }
                  placeholder="Explain why Webin10 is built specifically for Indian service entrepreneurs..."
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Highlight Bullet Point #1
                  </label>
                  <input
                    type="text"
                    value={data.about?.bullet1 || ''}
                    onChange={(e) =>
                      setData({ ...data, about: { ...data.about, bullet1: e.target.value } })
                    }
                    placeholder="e.g. Instant Dual-OTP (Email + Phone) Onboarding"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Highlight Bullet Point #2
                  </label>
                  <input
                    type="text"
                    value={data.about?.bullet2 || ''}
                    onChange={(e) =>
                      setData({ ...data, about: { ...data.about, bullet2: e.target.value } })
                    }
                    placeholder="e.g. Multi-Branch & Multi-Role Staff Security with Granular Permissions"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    CTA Button Text
                  </label>
                  <input
                    type="text"
                    value={data.about?.ctaText || ''}
                    onChange={(e) =>
                      setData({ ...data, about: { ...data.about, ctaText: e.target.value } })
                    }
                    placeholder="e.g. START 14-DAY FREE TRIAL"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    CTA Destination Link
                  </label>
                  <input
                    type="text"
                    value={data.about?.ctaLink || ''}
                    onChange={(e) =>
                      setData({ ...data, about: { ...data.about, ctaLink: e.target.value } })
                    }
                    placeholder="e.g. /register"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="pt-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  About Us Section Illustration / Graphic
                </label>
                <ImageUploader
                  value={data.about?.image || ''}
                  onChange={(url) =>
                    setData({ ...data, about: { ...data.about, image: url } })
                  }
                  folder="landing-about"
                  aspect="video"
                  placeholderText="Upload About Us illustration or graphic"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: SERVICES */}
        {activeTab === 'services' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Live Interactive Product Showcases</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Manage each showcase container (paired with live animated storyboards on the landing page).
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const copy = [...(data.services?.items || [])];
                  copy.push({
                    id: `pillar-custom-${copy.length + 1}`,
                    eyebrow: 'NEW CAPABILITY',
                    title: 'New Platform Pillar',
                    headline: 'Automate your daily business operations.',
                    description: 'Detailed explanation of how this module saves time and boosts revenue.',
                    bulletPoints: ['Feature highlight 1', 'Feature highlight 2', 'Feature highlight 3', 'Feature highlight 4'],
                    tone: 'amber',
                    mockupType: 'operations',
                    ctaText: 'Start 14-Day Free Trial',
                    ctaLink: '/register',
                  });
                  setData({ ...data, services: { ...(data.services || {}), items: copy } });
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-2xs self-start cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Add Showcase Pillar</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Section Sub-title</label>
                <input
                  type="text"
                  value={data.services?.subTitle || ''}
                  onChange={(e) =>
                    setData({ ...data, services: { ...(data.services || {}), subTitle: e.target.value } })
                  }
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Section Title</label>
                <input
                  type="text"
                  value={data.services?.title || ''}
                  onChange={(e) =>
                    setData({ ...data, services: { ...(data.services || {}), title: e.target.value } })
                  }
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                />
              </div>
            </div>

            <div className="space-y-4">
              {(data.services?.items || []).map((srv: any, idx: number) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Showcase #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const copy = [...(data.services?.items || [])];
                        copy.splice(idx, 1);
                        setData({ ...data, services: { ...(data.services || {}), items: copy } });
                      }}
                      className="text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 p-1.5 rounded-lg flex items-center gap-1 font-semibold cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 mb-1">Pillar Badge Title</label>
                      <input
                        type="text"
                        value={srv.title || ''}
                        onChange={(e) => {
                          const copy = [...data.services.items];
                          copy[idx] = { ...copy[idx], title: e.target.value };
                          setData({ ...data, services: { ...data.services, items: copy } });
                        }}
                        className="w-full px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 mb-1">Interactive Demo Type</label>
                      <select
                        value={srv.mockupType || 'whatsapp'}
                        onChange={(e) => {
                          const copy = [...data.services.items];
                          copy[idx] = { ...copy[idx], mockupType: e.target.value };
                          setData({ ...data, services: { ...data.services, items: copy } });
                        }}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                      >
                        <option value="whatsapp">WhatsApp &amp; Email Storyboard</option>
                        <option value="billing">GST Invoicing &amp; Khata</option>
                        <option value="attendance">QR Kiosk &amp; Check-In</option>
                        <option value="operations">Industry Modules Suite</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 mb-1">Card Theme Color</label>
                      <select
                        value={srv.tone || 'emerald'}
                        onChange={(e) => {
                          const copy = [...data.services.items];
                          copy[idx] = { ...copy[idx], tone: e.target.value };
                          setData({ ...data, services: { ...data.services, items: copy } });
                        }}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                      >
                        <option value="emerald">Mint Green</option>
                        <option value="blue">Ice Blue</option>
                        <option value="purple">Lavender Purple</option>
                        <option value="amber">Warm Amber</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">Big Showcase Headline</label>
                    <input
                      type="text"
                      value={srv.headline || srv.title || ''}
                      onChange={(e) => {
                        const copy = [...data.services.items];
                        copy[idx] = { ...copy[idx], headline: e.target.value };
                        setData({ ...data, services: { ...data.services, items: copy } });
                      }}
                      className="w-full px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={srv.description}
                      onChange={(e) => {
                        const copy = [...data.services.items];
                        copy[idx] = { ...copy[idx], description: e.target.value };
                        setData({ ...data, services: { ...data.services, items: copy } });
                      }}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">Bullet Points (pipe `|` separated)</label>
                    <input
                      type="text"
                      value={(srv.bulletPoints || []).join(' | ')}
                      onChange={(e) => {
                        const copy = [...data.services.items];
                        copy[idx] = {
                          ...copy[idx],
                          bulletPoints: e.target.value.split('|').map((s) => s.trim()).filter(Boolean),
                        };
                        setData({ ...data, services: { ...data.services, items: copy } });
                      }}
                      placeholder="Bullet 1 | Bullet 2 | Bullet 3"
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: WHY CHOOSE */}
        {activeTab === 'whyChoose' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Why Choose Webin10 Section</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Enterprise reliability pitch & regional value proposition.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Section Sub-title</label>
                <input
                  type="text"
                  value={data.whyChoose?.subTitle || ''}
                  onChange={(e) =>
                    setData({ ...data, whyChoose: { ...data.whyChoose, subTitle: e.target.value } })
                  }
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Headline</label>
                <input
                  type="text"
                  value={data.whyChoose?.title || ''}
                  onChange={(e) =>
                    setData({ ...data, whyChoose: { ...data.whyChoose, title: e.target.value } })
                  }
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Value Pitch Description</label>
                <textarea
                  rows={3}
                  value={data.whyChoose?.description || ''}
                  onChange={(e) =>
                    setData({ ...data, whyChoose: { ...data.whyChoose, description: e.target.value } })
                  }
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                {(data.whyChoose?.stats || []).map((st: any, idx: number) => (
                  <div key={idx} className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 space-y-2">
                    <label className="block text-[11px] font-medium text-slate-500">Counter #{idx + 1}</label>
                    <input
                      type="text"
                      value={st.value}
                      onChange={(e) => {
                        const copy = [...data.whyChoose.stats];
                        copy[idx].value = e.target.value;
                        setData({ ...data, whyChoose: { ...data.whyChoose, stats: copy } });
                      }}
                      className="w-full px-3 py-1.5 text-xs font-bold rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                    <input
                      type="text"
                      value={st.label}
                      onChange={(e) => {
                        const copy = [...data.whyChoose.stats];
                        copy[idx].label = e.target.value;
                        setData({ ...data, whyChoose: { ...data.whyChoose, stats: copy } });
                      }}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Why Choose Us Graphic / Illustration
                </label>
                <ImageUploader
                  value={data.whyChoose?.image || ''}
                  onChange={(url) =>
                    setData({ ...data, whyChoose: { ...data.whyChoose, image: url } })
                  }
                  folder="landing-whychoose"
                  aspect="video"
                  placeholderText="Upload Why Choose Us graphic"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: INDUSTRIES */}
        {activeTab === 'industries' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Built For Business Verticals (All 6+ Trades)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Manage every business type card displayed on the landing page with uploaded photos and included modules.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const copy = [...(data.industries?.items || [])];
                  copy.push({
                    slug: `vertical-${copy.length + 1}`,
                    name: 'New Business Category',
                    tagline: 'Automate customers, billing, and reminders seamlessly.',
                    badge: 'All-in-One OS',
                    modules: ['CRM Ledger', 'WhatsApp Alerts', 'GST Billing'],
                    image: '',
                    ctaLink: '/register',
                  });
                  setData({
                    ...data,
                    industries: { ...(data.industries || {}), items: copy },
                  });
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-2xs self-start cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Add Business Category</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Section Sub-title
                </label>
                <input
                  type="text"
                  value={data.industries?.subTitle || ''}
                  onChange={(e) =>
                    setData({ ...data, industries: { ...(data.industries || {}), subTitle: e.target.value } })
                  }
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Section Headline
                </label>
                <input
                  type="text"
                  value={data.industries?.title || ''}
                  onChange={(e) =>
                    setData({ ...data, industries: { ...(data.industries || {}), title: e.target.value } })
                  }
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Intro Description
              </label>
              <textarea
                rows={2}
                value={data.industries?.description || ''}
                onChange={(e) =>
                  setData({ ...data, industries: { ...(data.industries || {}), description: e.target.value } })
                }
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
              />
            </div>

            <div className="space-y-4">
              {(data.industries?.items || []).map((ind: any, idx: number) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800/60 pb-3">
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      Industry Card #{idx + 1} — {ind.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const copy = [...(data.industries?.items || [])];
                        copy.splice(idx, 1);
                        setData({ ...data, industries: { ...(data.industries || {}), items: copy } });
                      }}
                      className="text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 p-1.5 rounded-lg transition-colors flex items-center gap-1 font-semibold cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                        Industry Image / Portrait
                      </label>
                      <ImageUploader
                        value={ind.image || ''}
                        onChange={(url) => {
                          const copy = [...(data.industries?.items || [])];
                          copy[idx] = { ...copy[idx], image: url };
                          setData({ ...data, industries: { ...(data.industries || {}), items: copy } });
                        }}
                        folder="industries"
                        aspect="square"
                        placeholderText="Upload Category Image"
                      />
                    </div>
                    <div className="md:col-span-2 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-medium text-slate-500 mb-1">Business Type Name *</label>
                          <input
                            type="text"
                            value={ind.name || ''}
                            onChange={(e) => {
                              const copy = [...(data.industries?.items || [])];
                              copy[idx] = { ...copy[idx], name: e.target.value };
                              setData({ ...data, industries: { ...(data.industries || {}), items: copy } });
                            }}
                            className="w-full px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-medium text-slate-500 mb-1">CRM Mode Badge</label>
                          <input
                            type="text"
                            value={ind.badge || ''}
                            onChange={(e) => {
                              const copy = [...(data.industries?.items || [])];
                              copy[idx] = { ...copy[idx], badge: e.target.value };
                              setData({ ...data, industries: { ...(data.industries || {}), items: copy } });
                            }}
                            className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-500 mb-1">Tagline Description</label>
                        <input
                          type="text"
                          value={ind.tagline || ''}
                          onChange={(e) => {
                            const copy = [...(data.industries?.items || [])];
                            copy[idx] = { ...copy[idx], tagline: e.target.value };
                            setData({ ...data, industries: { ...(data.industries || {}), items: copy } });
                          }}
                          className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-500 mb-1">
                          Active Modules (pipe `|` separated)
                        </label>
                        <input
                          type="text"
                          value={(ind.modules || []).join(' | ')}
                          onChange={(e) => {
                            const copy = [...(data.industries?.items || [])];
                            copy[idx] = {
                              ...copy[idx],
                              modules: e.target.value.split('|').map((s) => s.trim()).filter(Boolean),
                            };
                            setData({ ...data, industries: { ...(data.industries || {}), items: copy } });
                          }}
                          className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: TEAM MEMBERS */}
        {activeTab === 'team' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Leadership & Support Team</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Introduce your founders, engineers, and customer onboarding specialists with photos and bios.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const copy = [...(data.team?.members || [])];
                  copy.push({
                    name: 'New Team Member',
                    role: 'Product Specialist',
                    bio: 'Passionate about customer success and business automation.',
                    photo: '',
                    linkedin: 'https://linkedin.com',
                    instagram: '',
                    facebook: '',
                    twitter: '',
                    portfolio: '',
                    socialLink: 'https://linkedin.com',
                  });
                  setData({
                    ...data,
                    team: { ...(data.team || {}), members: copy },
                  });
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-2xs self-start"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Add Team Member</span>
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Section Sub-title
                  </label>
                  <input
                    type="text"
                    value={data.team?.subTitle || ''}
                    onChange={(e) =>
                      setData({ ...data, team: { ...(data.team || {}), subTitle: e.target.value } })
                    }
                    placeholder="e.g. EXPERT LEADERSHIP"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Headline Title
                  </label>
                  <input
                    type="text"
                    value={data.team?.title || ''}
                    onChange={(e) =>
                      setData({ ...data, team: { ...(data.team || {}), title: e.target.value } })
                    }
                    placeholder="e.g. Meet The Team Driving Webin10"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Team Introduction Pitch
                </label>
                <textarea
                  rows={2}
                  value={data.team?.description || ''}
                  onChange={(e) =>
                    setData({ ...data, team: { ...(data.team || {}), description: e.target.value } })
                  }
                  placeholder="Short introductory message about the team..."
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>

              {/* Members List */}
              <div className="space-y-4 pt-2">
                {(data.team?.members || []).map((m: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800/60 pb-3">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        Team Member #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const copy = [...(data.team?.members || [])];
                          copy.splice(idx, 1);
                          setData({ ...data, team: { ...(data.team || {}), members: copy } });
                        }}
                        className="text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40 p-1.5 rounded-lg transition-colors flex items-center gap-1 font-semibold"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                          Member Photo
                        </label>
                        <ImageUploader
                          value={m.photo || ''}
                          onChange={(url) => {
                            const copy = [...(data.team?.members || [])];
                            copy[idx].photo = url;
                            setData({ ...data, team: { ...(data.team || {}), members: copy } });
                          }}
                          folder="team"
                          aspect="square"
                          placeholderText="Upload Member Photo"
                        />
                      </div>

                      <div className="md:col-span-2 space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-medium text-slate-500 mb-1">Full Name *</label>
                            <input
                              type="text"
                              value={m.name || ''}
                              onChange={(e) => {
                                const copy = [...(data.team?.members || [])];
                                copy[idx].name = e.target.value;
                                setData({ ...data, team: { ...(data.team || {}), members: copy } });
                              }}
                              placeholder="e.g. Rajesh Kumar"
                              className="w-full px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-medium text-slate-500 mb-1">Role / Designation *</label>
                            <input
                              type="text"
                              value={m.role || ''}
                              onChange={(e) => {
                                const copy = [...(data.team?.members || [])];
                                copy[idx].role = e.target.value;
                                setData({ ...data, team: { ...(data.team || {}), members: copy } });
                              }}
                              placeholder="e.g. Lead WhatsApp Engineer"
                              className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-medium text-slate-500 mb-1">Short Bio</label>
                          <textarea
                            rows={2}
                            value={m.bio || ''}
                            onChange={(e) => {
                              const copy = [...(data.team?.members || [])];
                              copy[idx].bio = e.target.value;
                              setData({ ...data, team: { ...(data.team || {}), members: copy } });
                            }}
                            placeholder="Brief description of expertise and responsibilities..."
                            className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                          />
                        </div>

                        <div className="pt-1">
                          <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-2">
                            Social &amp; Portfolio Links
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {(
                              [
                                {
                                  key: 'linkedin',
                                  label: 'LinkedIn',
                                  placeholder: 'https://linkedin.com/in/...',
                                },
                                {
                                  key: 'instagram',
                                  label: 'Instagram',
                                  placeholder: 'https://instagram.com/...',
                                },
                                {
                                  key: 'facebook',
                                  label: 'Facebook',
                                  placeholder: 'https://facebook.com/...',
                                },
                                {
                                  key: 'twitter',
                                  label: 'Twitter / X',
                                  placeholder: 'https://x.com/...',
                                },
                                {
                                  key: 'portfolio',
                                  label: 'Personal Portfolio / Website',
                                  placeholder: 'https://yourportfolio.com',
                                },
                              ] as const
                            ).map((field) => {
                              const value =
                                field.key === 'linkedin'
                                  ? (m.linkedin ?? m.socialLink ?? '')
                                  : (m[field.key] || '');
                              return (
                                <div key={field.key}>
                                  <label className="block text-[10px] font-medium text-slate-500 mb-1">
                                    {field.label}
                                  </label>
                                  <input
                                    type="url"
                                    value={value}
                                    onChange={(e) => {
                                      const copy = [...(data.team?.members || [])];
                                      copy[idx] = {
                                        ...copy[idx],
                                        [field.key]: e.target.value,
                                        ...(field.key === 'linkedin' ? { socialLink: e.target.value } : {}),
                                      };
                                      setData({ ...data, team: { ...(data.team || {}), members: copy } });
                                    }}
                                    placeholder={field.placeholder}
                                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                                  />
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {(data.team?.members || []).length === 0 && (
                  <div className="text-center py-8 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                    <p className="text-xs text-slate-400">No team members added yet.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 8: TESTIMONIALS */}
        {activeTab === 'testimonials' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Customer Testimonials & Social Proof</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Authentic reviews, star ratings, and founder quotes with photo uploads. Add as many reviews as needed.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const copy = [...(data.testimonials?.items || [])];
                  copy.push({
                    name: 'Customer Name',
                    role: 'Founder, Business Name (City)',
                    avatar: '',
                    quote: '“Webin10 automated our entire customer management and fee collection flawlessly.”',
                    rating: 5,
                  });
                  setData({
                    ...data,
                    testimonials: { ...(data.testimonials || {}), items: copy },
                  });
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-2xs self-start"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Add Review / Testimonial</span>
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Section Sub-title
                  </label>
                  <input
                    type="text"
                    value={data.testimonials?.subTitle || ''}
                    onChange={(e) =>
                      setData({ ...data, testimonials: { ...(data.testimonials || {}), subTitle: e.target.value } })
                    }
                    placeholder="e.g. TESTIMONIALS"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Section Title
                  </label>
                  <input
                    type="text"
                    value={data.testimonials?.title || ''}
                    onChange={(e) =>
                      setData({ ...data, testimonials: { ...(data.testimonials || {}), title: e.target.value } })
                    }
                    placeholder="e.g. Loved By 500+ Fitness & Coaching Leaders"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              {/* Reviews List */}
              <div className="space-y-4 pt-2">
                {(data.testimonials?.items || []).map((t: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800/60 pb-3">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        Review #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const copy = [...(data.testimonials?.items || [])];
                          copy.splice(idx, 1);
                          setData({ ...data, testimonials: { ...(data.testimonials || {}), items: copy } });
                        }}
                        className="text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40 p-1.5 rounded-lg transition-colors flex items-center gap-1 font-semibold"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                          Reviewer Avatar
                        </label>
                        <ImageUploader
                          value={t.avatar || ''}
                          onChange={(url) => {
                            const copy = [...(data.testimonials?.items || [])];
                            copy[idx].avatar = url;
                            setData({ ...data, testimonials: { ...(data.testimonials || {}), items: copy } });
                          }}
                          folder="testimonials"
                          aspect="circle"
                          placeholderText="Upload Avatar"
                        />
                      </div>

                      <div className="md:col-span-3 space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <label className="block text-[11px] font-medium text-slate-500 mb-1">Author Name *</label>
                            <input
                              type="text"
                              value={t.name || ''}
                              onChange={(e) => {
                                const copy = [...(data.testimonials?.items || [])];
                                copy[idx].name = e.target.value;
                                setData({ ...data, testimonials: { ...(data.testimonials || {}), items: copy } });
                              }}
                              className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-semibold"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-medium text-slate-500 mb-1">Role / Business / City *</label>
                            <input
                              type="text"
                              value={t.role || ''}
                              onChange={(e) => {
                                const copy = [...(data.testimonials?.items || [])];
                                copy[idx].role = e.target.value;
                                setData({ ...data, testimonials: { ...(data.testimonials || {}), items: copy } });
                              }}
                              className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-medium text-slate-500 mb-1">Star Rating</label>
                            <select
                              value={t.rating || 5}
                              onChange={(e) => {
                                const copy = [...(data.testimonials?.items || [])];
                                copy[idx].rating = parseInt(e.target.value, 10);
                                setData({ ...data, testimonials: { ...(data.testimonials || {}), items: copy } });
                              }}
                              className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-bold text-amber-500"
                            >
                              <option value={5}>★★★★★ (5 Stars)</option>
                              <option value={4}>★★★★☆ (4 Stars)</option>
                              <option value={3}>★★★☆☆ (3 Stars)</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-medium text-slate-500 mb-1">Customer Quote *</label>
                          <textarea
                            rows={3}
                            value={t.quote || ''}
                            onChange={(e) => {
                              const copy = [...(data.testimonials?.items || [])];
                              copy[idx].quote = e.target.value;
                              setData({ ...data, testimonials: { ...(data.testimonials || {}), items: copy } });
                            }}
                            className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 italic"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {(data.testimonials?.items || []).length === 0 && (
                  <div className="text-center py-8 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                    <p className="text-xs text-slate-400">No testimonials added yet.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 8: PRICING */}
        {activeTab === 'pricing' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Pricing Plans & Tiers</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Headings, trial notes, and live subscription packages from your database.</p>
              </div>
              <Link
                href="/plans"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 rounded-xl text-xs font-semibold transition-colors"
              >
                <span>Manage Plans & Quotas in /plans</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Live Database Sync Callout */}
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div className="text-xs text-emerald-900 dark:text-emerald-200 space-y-0.5">
                <div className="font-bold">Live Database Synced from Subscription Plans</div>
                <div className="text-emerald-700 dark:text-emerald-300">
                  Plan prices, active member caps, staff accounts, and custom quotas are automatically pulled from your <strong>Subscription Plans</strong> database model. When you update plans in <code>/plans</code>, the landing page updates automatically!
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Section Sub-title
                  </label>
                  <input
                    type="text"
                    value={data.pricing?.subTitle || ''}
                    onChange={(e) =>
                      setData({ ...data, pricing: { ...data.pricing, subTitle: e.target.value } })
                    }
                    placeholder="e.g. PRICING PLANS"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Main Heading
                  </label>
                  <input
                    type="text"
                    value={data.pricing?.title || ''}
                    onChange={(e) =>
                      setData({ ...data, pricing: { ...data.pricing, title: e.target.value } })
                    }
                    placeholder="e.g. Start Free. Upgrade As You Scale."
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Trial Guarantee / Note Text
                </label>
                <input
                  type="text"
                  value={data.pricing?.note || ''}
                  onChange={(e) =>
                    setData({ ...data, pricing: { ...data.pricing, note: e.target.value } })
                  }
                  placeholder="e.g. 14-Day Free Trial on all plans. Zero setup fees. Cancel anytime."
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>

              <div className="pt-2">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">Live Synced Tier Cards (Preview)</div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {(data.pricing?.plans || []).map((p: any, idx: number) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-xl border space-y-2 ${
                        p.highlighted
                          ? 'border-emerald-500 bg-emerald-50/30 dark:bg-emerald-950/30'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-900 dark:text-white">{p.name}</span>
                        {p.badge && (
                          <span className="px-2 py-0.5 text-[9px] bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold rounded">
                            {p.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-lg font-black text-slate-900 dark:text-white">
                        {p.price} <span className="text-[11px] font-normal text-slate-500">{p.period}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-2">{p.description}</p>
                      <ul className="text-[10px] text-slate-600 dark:text-slate-400 space-y-1 pt-1 border-t border-slate-200/50 dark:border-slate-800">
                        {(p.features || []).slice(0, 4).map((f: string, fIdx: number) => (
                          <li key={fIdx} className="flex items-center gap-1.5 truncate">
                            <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 11: FAQS */}
        {activeTab === 'faqs' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Frequently Asked Questions (FAQ)</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Manage common questions & answers shown in the interactive accordion on the landing page.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const copy = [...(data.faqs?.items || [])];
                  copy.push({
                    question: 'New question about Webin10?',
                    answer: 'Detailed, transparent answer for Indian business owners.',
                  });
                  setData({
                    ...data,
                    faqs: { ...(data.faqs || {}), items: copy },
                  });
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-2xs self-start cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Add FAQ</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Section Sub-title
                </label>
                <input
                  type="text"
                  value={data.faqs?.subTitle || ''}
                  onChange={(e) =>
                    setData({ ...data, faqs: { ...(data.faqs || {}), subTitle: e.target.value } })
                  }
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Section Headline
                </label>
                <input
                  type="text"
                  value={data.faqs?.title || ''}
                  onChange={(e) =>
                    setData({ ...data, faqs: { ...(data.faqs || {}), title: e.target.value } })
                  }
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
                />
              </div>
            </div>

            <div className="space-y-3">
              {(data.faqs?.items || []).map((faq: any, idx: number) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">FAQ #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const copy = [...(data.faqs?.items || [])];
                        copy.splice(idx, 1);
                        setData({ ...data, faqs: { ...(data.faqs || {}), items: copy } });
                      }}
                      className="text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 p-1.5 rounded-lg transition-colors flex items-center gap-1 font-semibold cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                  <input
                    type="text"
                    value={faq.question || ''}
                    onChange={(e) => {
                      const copy = [...(data.faqs?.items || [])];
                      copy[idx] = { ...copy[idx], question: e.target.value };
                      setData({ ...data, faqs: { ...(data.faqs || {}), items: copy } });
                    }}
                    placeholder="Question"
                    className="w-full px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                  />
                  <textarea
                    rows={2}
                    value={faq.answer || ''}
                    onChange={(e) => {
                      const copy = [...(data.faqs?.items || [])];
                      copy[idx] = { ...copy[idx], answer: e.target.value };
                      setData({ ...data, faqs: { ...(data.faqs || {}), items: copy } });
                    }}
                    placeholder="Answer"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 8: FOOTER */}
        {activeTab === 'footer' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Footer & Contact Details</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Headquarters address, support hotline, contact email and legal copyright.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Company Registered Address</label>
                <input
                  type="text"
                  value={data.footer?.address || ''}
                  onChange={(e) =>
                    setData({ ...data, footer: { ...data.footer, address: e.target.value } })
                  }
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Support Phone Hotline</label>
                  <input
                    type="text"
                    value={data.footer?.phone || ''}
                    onChange={(e) =>
                      setData({ ...data, footer: { ...data.footer, phone: e.target.value } })
                    }
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Official Support Email</label>
                  <input
                    type="email"
                    value={data.footer?.email || ''}
                    onChange={(e) =>
                      setData({ ...data, footer: { ...data.footer, email: e.target.value } })
                    }
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Copyright Notice Text</label>
                <input
                  type="text"
                  value={data.footer?.copyright || ''}
                  onChange={(e) =>
                    setData({ ...data, footer: { ...data.footer, copyright: e.target.value } })
                  }
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
