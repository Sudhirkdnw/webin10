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
} from 'lucide-react';

export default function LandingCmsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [activeTab, setActiveTab] = useState<'hero' | 'metrics' | 'features' | 'services' | 'whyChoose' | 'testimonials' | 'pricing' | 'footer'>('hero');
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [data, setData] = useState<any>(null);

  const loadCmsData = async () => {
    setLoading(true);
    const res = await apiRequest('/super-admin/cms/landing');
    if (res.success && res.data?.content) {
      setData(res.data.content);
    } else {
      setNotice({ type: 'error', message: res.error || 'Failed to load CMS content.' });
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

  if (loading || !data) {
    return (
      <AdminShell>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
          <p className="text-sm text-slate-500">Loading Landing Page CMS content...</p>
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
            { id: 'hero', label: '1. Hero & Alert Bar', icon: Sparkles },
            { id: 'metrics', label: '2. Metrics Bar', icon: BarChart3 },
            { id: 'features', label: '3. Core Features', icon: Layers },
            { id: 'services', label: '4. Capabilities', icon: CheckCircle2 },
            { id: 'whyChoose', label: '5. Why Choose Us', icon: HelpCircle },
            { id: 'testimonials', label: '6. Reviews', icon: MessageSquare },
            { id: 'pricing', label: '7. Pricing Plans', icon: DollarSign },
            { id: 'footer', label: '8. Footer & Contact', icon: Building },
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

        {/* TAB 4: SERVICES */}
        {activeTab === 'services' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Platform Capabilities & Services</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Detailed breakdowns of WhatsApp automation, GST invoicing, and QR attendance.</p>
            </div>

            <div className="space-y-4">
              {(data.services?.items || []).map((srv: any, idx: number) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 space-y-3">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Capability #{idx + 1}</div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">Title</label>
                    <input
                      type="text"
                      value={srv.title}
                      onChange={(e) => {
                        const copy = [...data.services.items];
                        copy[idx].title = e.target.value;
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
                        copy[idx].description = e.target.value;
                        setData({ ...data, services: { ...data.services, items: copy } });
                      }}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">Bullet Points (comma separated)</label>
                    <input
                      type="text"
                      value={(srv.bulletPoints || []).join(' | ')}
                      onChange={(e) => {
                        const copy = [...data.services.items];
                        copy[idx].bulletPoints = e.target.value.split('|').map((s) => s.trim()).filter(Boolean);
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
            </div>
          </div>
        )}

        {/* TAB 6: TESTIMONIALS */}
        {activeTab === 'testimonials' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Customer Testimonials & Social Proof</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Authentic quotes from real gym founders and coaching academy directors.</p>
            </div>

            <div className="space-y-4">
              {(data.testimonials?.items || []).map((t: any, idx: number) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Review #{idx + 1}</span>
                    <span className="text-xs text-amber-500 font-bold">★ {t.rating || 5}.0 Stars</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 mb-1">Author Name</label>
                      <input
                        type="text"
                        value={t.name}
                        onChange={(e) => {
                          const copy = [...data.testimonials.items];
                          copy[idx].name = e.target.value;
                          setData({ ...data, testimonials: { ...data.testimonials, items: copy } });
                        }}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 mb-1">Role / Business / City</label>
                      <input
                        type="text"
                        value={t.role}
                        onChange={(e) => {
                          const copy = [...data.testimonials.items];
                          copy[idx].role = e.target.value;
                          setData({ ...data, testimonials: { ...data.testimonials, items: copy } });
                        }}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">Customer Quote</label>
                    <textarea
                      rows={3}
                      value={t.quote}
                      onChange={(e) => {
                        const copy = [...data.testimonials.items];
                        copy[idx].quote = e.target.value;
                        setData({ ...data, testimonials: { ...data.testimonials, items: copy } });
                      }}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 italic"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: PRICING */}
        {activeTab === 'pricing' && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Pricing Plans & Tiers</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Configure public subscription plans, price tags, and highlighted perks.</p>
            </div>

            <div className="space-y-4">
              {(data.pricing?.plans || []).map((p: any, idx: number) => (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl border transition-all space-y-3.5 ${
                    p.highlighted
                      ? 'border-emerald-500/50 bg-emerald-50/20 dark:bg-emerald-950/20 shadow-xs'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">{p.name}</span>
                      {p.badge && (
                        <span className="px-2 py-0.5 text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded font-semibold">
                          {p.badge}
                        </span>
                      )}
                    </div>
                    <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={!!p.highlighted}
                        onChange={(e) => {
                          const copy = [...data.pricing.plans];
                          copy[idx].highlighted = e.target.checked;
                          setData({ ...data, pricing: { ...data.pricing, plans: copy } });
                        }}
                        className="rounded text-emerald-600"
                      />
                      <span>Highlight as Recommended / Popular</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 mb-1">Price (e.g. ₹999)</label>
                      <input
                        type="text"
                        value={p.price}
                        onChange={(e) => {
                          const copy = [...data.pricing.plans];
                          copy[idx].price = e.target.value;
                          setData({ ...data, pricing: { ...data.pricing, plans: copy } });
                        }}
                        className="w-full px-3 py-1.5 text-xs font-bold text-slate-900 dark:text-white rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 mb-1">Billing Period</label>
                      <input
                        type="text"
                        value={p.period}
                        onChange={(e) => {
                          const copy = [...data.pricing.plans];
                          copy[idx].period = e.target.value;
                          setData({ ...data, pricing: { ...data.pricing, plans: copy } });
                        }}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 mb-1">Badge Tag</label>
                      <input
                        type="text"
                        value={p.badge || ''}
                        onChange={(e) => {
                          const copy = [...data.pricing.plans];
                          copy[idx].badge = e.target.value;
                          setData({ ...data, pricing: { ...data.pricing, plans: copy } });
                        }}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">Plan Pitch / Description</label>
                    <input
                      type="text"
                      value={p.description || ''}
                      onChange={(e) => {
                        const copy = [...data.pricing.plans];
                        copy[idx].description = e.target.value;
                        setData({ ...data, pricing: { ...data.pricing, plans: copy } });
                      }}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">
                      Included Features (One per line)
                    </label>
                    <textarea
                      rows={4}
                      value={(p.features || []).join('\n')}
                      onChange={(e) => {
                        const copy = [...data.pricing.plans];
                        copy[idx].features = e.target.value.split('\n').filter(Boolean);
                        setData({ ...data, pricing: { ...data.pricing, plans: copy } });
                      }}
                      className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 font-mono"
                    />
                  </div>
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
