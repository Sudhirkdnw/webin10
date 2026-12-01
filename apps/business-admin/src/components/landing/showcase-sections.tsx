'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  MessageSquare,
  Receipt,
  QrCode,
  Boxes,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { LandingCmsData, ServiceShowcaseItem } from './types';
import { InteractiveProductPreview } from './interactive-previews';

export function CapabilitiesSection({ cms }: { cms: LandingCmsData }) {
  const icons = [MessageSquare, Receipt, QrCode, Boxes];

  return (
    <section id="features" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <p className="text-[11px] font-black tracking-[0.16em] text-[#3B5BFF] uppercase">
            {cms.features?.subTitle}
          </p>
          <h2 className="text-3xl sm:text-[42px] font-bold text-[#17223B] tracking-tight leading-tight">
            {cms.features?.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {(cms.features?.items || []).map((feat, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={idx}
                className="rounded-[22px] border border-slate-200/90 bg-slate-50/60 hover:bg-white p-6 space-y-4 transition-all hover:shadow-lg hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-[#3B5BFF]/10 text-[#3B5BFF] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  {feat.badge && (
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                      {feat.badge}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[#17223B]">{feat.title}</h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-1.5">
                    {feat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const CONTAINER_THEMES: Record<
  string,
  { outer: string; eyebrow: string; badge: string; btn: string; dot: string }
> = {
  emerald: {
    outer: 'bg-gradient-to-br from-[#EEFCF5] via-[#F5FFFA] to-white border-[#CBEFE0]',
    eyebrow: 'text-[#0C7A57]',
    badge: 'bg-[#DCFCEB] text-[#065F46]',
    btn: 'bg-[#0C7A57] hover:bg-[#096145] text-white',
    dot: 'bg-[#0C7A57]',
  },
  blue: {
    outer: 'bg-gradient-to-br from-[#F0F7FF] via-[#F7FBFF] to-white border-[#CFE2F7]',
    eyebrow: 'text-[#0B74DE]',
    badge: 'bg-[#E1EFFE] text-[#1E40AF]',
    btn: 'bg-[#3B5BFF] hover:bg-[#2E4BE0] text-white',
    dot: 'bg-[#3B5BFF]',
  },
  purple: {
    outer: 'bg-gradient-to-br from-[#F5F1FF] via-[#FAF7FF] to-white border-[#DDD3FA]',
    eyebrow: 'text-[#5B35D5]',
    badge: 'bg-[#EDE9FE] text-[#5B21B6]',
    btn: 'bg-[#5B35D5] hover:bg-[#4927B8] text-white',
    dot: 'bg-[#5B35D5]',
  },
  amber: {
    outer: 'bg-gradient-to-br from-[#FFF9EB] via-[#FFFDF5] to-white border-[#F6E2B3]',
    eyebrow: 'text-[#B45309]',
    badge: 'bg-[#FEF3C7] text-[#92400E]',
    btn: 'bg-[#17223B] hover:bg-slate-800 text-white',
    dot: 'bg-[#D97706]',
  },
};

const DEFAULT_TONES: Array<'emerald' | 'blue' | 'purple' | 'amber'> = [
  'emerald',
  'blue',
  'purple',
  'amber',
];

const DEFAULT_MOCKUPS: Array<'whatsapp' | 'billing' | 'attendance' | 'operations'> = [
  'whatsapp',
  'billing',
  'attendance',
  'operations',
];

export function PillarsShowcaseSection({ cms }: { cms: LandingCmsData }) {
  const items: ServiceShowcaseItem[] = cms.services?.items || [];

  return (
    <section
      id="pillars"
      className="py-16 sm:py-24"
      style={{
        background:
          'linear-gradient(120deg, rgb(247, 245, 255) 0%, rgb(244, 248, 255) 52%, rgb(239, 250, 248) 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-[11px] font-black tracking-[0.16em] text-[#3B5BFF] uppercase">
            {cms.services?.subTitle}
          </p>
          <h2 className="text-3xl sm:text-[42px] font-bold text-[#17223B] tracking-tight leading-tight">
            {cms.services?.title}
          </h2>
          {cms.services?.description && (
            <p className="text-sm sm:text-base text-slate-600">{cms.services.description}</p>
          )}
        </div>

        {/* Grexa-Style Large 32px Pastel Showcase Cards */}
        <div className="space-y-8">
          {items.map((srv, idx) => {
            const toneKey = srv.tone || DEFAULT_TONES[idx % DEFAULT_TONES.length];
            const theme = CONTAINER_THEMES[toneKey] || CONTAINER_THEMES.blue;
            const mockupType = srv.mockupType || DEFAULT_MOCKUPS[idx % DEFAULT_MOCKUPS.length];

            return (
              <div
                key={idx}
                id={srv.id || `pillar-item-${idx}`}
                className={`rounded-[32px] border p-6 sm:p-10 lg:p-12 shadow-sm transition-all ${theme.outer}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Left Details Column */}
                  <div className="lg:col-span-6 space-y-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className={`text-[11px] font-black tracking-[0.15em] uppercase ${theme.eyebrow}`}>
                        {srv.eyebrow || `PILLAR 0${idx + 1}`}
                      </span>
                      <span className={`px-3 py-0.5 rounded-full text-[11px] font-bold ${theme.badge}`}>
                        {srv.title}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-4xl font-bold text-[#17223B] tracking-tight leading-[1.15]">
                      {srv.headline || srv.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {srv.description}
                    </p>

                    {/* Micro Capability Grid (like Grexa's 2x2 capability tiles) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {(srv.bulletPoints || []).map((bp, bIdx) => (
                        <div
                          key={bIdx}
                          className="flex items-start gap-2.5 bg-white/80 backdrop-blur-xs border border-slate-200/70 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 shadow-2xs"
                        >
                          <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${theme.eyebrow}`} />
                          <span>{bp}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2">
                      <Link
                        href={srv.ctaLink || '/register'}
                        className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold shadow-md transition-all hover:-translate-y-0.5 ${theme.btn}`}
                      >
                        <span>{srv.ctaText || 'Start 14-Day Free Trial'}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Right Interactive Storyboard Column */}
                  <div className="lg:col-span-6">
                    <InteractiveProductPreview type={mockupType} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AboutAndImpactSection({ cms }: { cms: LandingCmsData }) {
  return (
    <section id="about" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* About Webin10 Split Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#F8FAFF] rounded-[32px] border border-slate-200/80 p-6 sm:p-10 lg:p-12">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-[11px] font-black tracking-[0.16em] text-[#3B5BFF] uppercase">
              {cms.about?.subTitle}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#17223B] tracking-tight leading-tight">
              {cms.about?.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {cms.about?.description}
            </p>
            <div className="space-y-2.5 pt-1">
              {[cms.about?.bullet1, cms.about?.bullet2].filter(Boolean).map((b, i) => (
                <div key={i} className="flex items-start gap-2.5 text-sm font-semibold text-slate-800">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>{b}</span>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <Link
                href={cms.about?.ctaLink || '/register'}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3B5BFF] hover:bg-[#2E4BE0] text-white text-xs font-bold shadow-md transition-all"
              >
                <span>{cms.about?.ctaText || 'Start 14-Day Free Trial'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white rounded-[24px] border border-slate-200/80 p-5 sm:p-6 shadow-lg">
              {cms.about?.image && !cms.about.image.includes('/assets/img/illustration/') ? (
                <img
                  src={cms.about.image}
                  alt={cms.about.title || 'About Webin10'}
                  className="w-full max-h-[340px] object-contain rounded-2xl mx-auto"
                />
              ) : (
                <div className="rounded-2xl bg-gradient-to-br from-[#F4F7FF] via-white to-[#EEFBF6] border border-slate-100 p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200/70 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#3B5BFF] to-[#00C2FF] text-white font-black text-sm flex items-center justify-center">
                        W
                      </div>
                      <div>
                        <div className="text-xs font-extrabold text-[#17223B]">Webin10 Command Center</div>
                        <div className="text-[10px] text-emerald-600 font-bold">Multi-Branch Live Sync</div>
                      </div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                      Autopilot ON
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white rounded-xl p-3 border border-slate-200/70 shadow-2xs">
                      <div className="text-[10px] font-bold text-slate-400 uppercase">Monthly Renewals</div>
                      <div className="text-xl font-black text-[#17223B] mt-0.5">₹2,84,500</div>
                      <div className="text-[10px] font-bold text-emerald-600 mt-0.5">+34% via WhatsApp</div>
                    </div>
                    <div className="bg-white rounded-xl p-3 border border-slate-200/70 shadow-2xs">
                      <div className="text-[10px] font-bold text-slate-400 uppercase">QR Check-Ins Today</div>
                      <div className="text-xl font-black text-[#17223B] mt-0.5">186 Active</div>
                      <div className="text-[10px] font-bold text-[#3B5BFF] mt-0.5">Instant Alerts Synced</div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-3 border border-slate-200/70 flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#3B5BFF]" />
                      <span>6 Verticals · 12+ Switchable Apps</span>
                    </span>
                    <span className="text-[11px] font-extrabold text-[#3B5BFF]">GST &amp; UPI Ready</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Customer Impact / Results Proof (Grexa "Real Businesses. Real Growth." style) */}
        <div id="why-choose" className="space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-2.5">
            <p className="text-[11px] font-black tracking-[0.16em] text-[#3B5BFF] uppercase">
              {cms.whyChoose?.subTitle}
            </p>
            <h2 className="text-3xl sm:text-[42px] font-bold text-[#17223B] tracking-tight">
              {cms.whyChoose?.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">{cms.whyChoose?.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(cms.whyChoose?.stats || []).map((st, idx) => (
              <div
                key={idx}
                className="rounded-[24px] bg-[#FCFCFE] border border-[#E1E5EE] p-7 flex flex-col justify-between gap-5 hover:shadow-lg transition-all"
              >
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-[#3B5BFF] text-[11px] font-bold">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>{st.pillarTag || 'Verified Impact'}</span>
                  </div>
                  <div className="text-3xl sm:text-4xl font-black text-[#17223B] tracking-tight">
                    {st.value}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{st.label}</p>
                </div>
                <div className="pt-4 border-t border-slate-200/70 text-xs font-bold text-slate-500">
                  {st.businessType || 'Indian SMBs & Academies'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
