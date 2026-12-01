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
  BarChart3,
  ShieldCheck,
  Layers,
  Dumbbell,
  Store,
} from 'lucide-react';
import { LandingCmsData, ServiceShowcaseItem } from './types';
import { InteractiveProductPreview } from './interactive-previews';
import { SectionHeader, CardCornerWaves, SectionBottomWave } from './section-primitives';

const CAPABILITY_THEMES = [
  {
    iconBg: 'from-[#8B5CF6] to-[#5B21B6] shadow-violet-600/25',
    badge: 'bg-[#F3EEFF] text-[#6D28D9] border-[#E4D9FF]',
    wavePrimary: 'rgba(139, 92, 246, 0.14)',
    waveSecondary: 'rgba(167, 139, 250, 0.22)',
    glow: 'hover:shadow-[0_22px_50px_-14px_rgba(109,40,217,0.18)]',
  },
  {
    iconBg: 'from-[#0EA5E9] to-[#2563EB] shadow-blue-600/25',
    badge: 'bg-[#E8F4FF] text-[#0369A1] border-[#CBE7FF]',
    wavePrimary: 'rgba(14, 165, 233, 0.14)',
    waveSecondary: 'rgba(56, 189, 248, 0.22)',
    glow: 'hover:shadow-[0_22px_50px_-14px_rgba(37,99,235,0.18)]',
  },
  {
    iconBg: 'from-[#10B981] to-[#059669] shadow-emerald-600/25',
    badge: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]',
    wavePrimary: 'rgba(16, 185, 129, 0.14)',
    waveSecondary: 'rgba(52, 211, 153, 0.22)',
    glow: 'hover:shadow-[0_22px_50px_-14px_rgba(5,150,105,0.18)]',
  },
  {
    iconBg: 'from-[#EC4899] to-[#DB2777] shadow-pink-600/25',
    badge: 'bg-[#FDF2F8] text-[#BE185D] border-[#FBCFE8]',
    wavePrimary: 'rgba(236, 72, 153, 0.14)',
    waveSecondary: 'rgba(244, 114, 182, 0.22)',
    glow: 'hover:shadow-[0_22px_50px_-14px_rgba(219,39,119,0.18)]',
  },
];

export function CapabilitiesSection({ cms }: { cms: LandingCmsData }) {
  const icons = [MessageSquare, Receipt, QrCode, Boxes];

  return (
    <section id="features" className="scroll-mt-36 sm:scroll-mt-28 py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        <SectionHeader
          eyebrow={cms.features?.subTitle || 'PLATFORM CAPABILITIES'}
          icon={<Sparkles className="w-3.5 h-3.5" />}
          title={cms.features?.title || 'Meet Your Complete Business Operating System'}
          highlightTailWords={2}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {(cms.features?.items || []).map((feat, idx) => {
            const Icon = icons[idx % icons.length];
            const theme = CAPABILITY_THEMES[idx % CAPABILITY_THEMES.length];
            return (
              <div
                key={idx}
                className={`group relative rounded-[26px] border border-slate-200/80 bg-white p-6 space-y-4 shadow-[0_12px_36px_-14px_rgba(79,70,229,0.10)] ${theme.glow} hover:-translate-y-1.5 transition-all duration-300 overflow-hidden`}
              >
                <CardCornerWaves primary={theme.wavePrimary} secondary={theme.waveSecondary} />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${theme.iconBg} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  {feat.badge && (
                    <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold border ${theme.badge}`}>
                      {feat.badge}
                    </span>
                  )}
                </div>

                <div className="relative z-10">
                  <h3 className="text-base font-extrabold text-[#0F172A]">{feat.title}</h3>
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
  {
    outer: string;
    eyebrow: string;
    badge: string;
    btn: string;
    iconBg: string;
    wavePrimary: string;
    waveSecondary: string;
  }
> = {
  emerald: {
    outer: 'bg-white border-emerald-200/70 shadow-[0_18px_50px_-16px_rgba(5,150,105,0.14)]',
    eyebrow: 'text-[#059669]',
    badge: 'bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]',
    btn: 'bg-gradient-to-r from-[#10B981] to-[#059669] hover:brightness-110 text-white shadow-emerald-600/25',
    iconBg: 'from-[#10B981] to-[#059669]',
    wavePrimary: 'rgba(16, 185, 129, 0.08)',
    waveSecondary: 'rgba(52, 211, 153, 0.14)',
  },
  blue: {
    outer: 'bg-white border-sky-200/70 shadow-[0_18px_50px_-16px_rgba(37,99,235,0.14)]',
    eyebrow: 'text-[#0284C7]',
    badge: 'bg-[#E8F4FF] text-[#0369A1] border border-[#CBE7FF]',
    btn: 'bg-gradient-to-r from-[#0EA5E9] to-[#2563EB] hover:brightness-110 text-white shadow-blue-600/25',
    iconBg: 'from-[#0EA5E9] to-[#2563EB]',
    wavePrimary: 'rgba(14, 165, 233, 0.08)',
    waveSecondary: 'rgba(56, 189, 248, 0.14)',
  },
  purple: {
    outer: 'bg-white border-purple-200/70 shadow-[0_18px_50px_-16px_rgba(109,40,217,0.14)]',
    eyebrow: 'text-[#6D28D9]',
    badge: 'bg-[#F3EEFF] text-[#6D28D9] border border-[#E4D9FF]',
    btn: 'bg-gradient-to-r from-[#8B5CF6] to-[#5B21B6] hover:brightness-110 text-white shadow-violet-600/25',
    iconBg: 'from-[#8B5CF6] to-[#5B21B6]',
    wavePrimary: 'rgba(139, 92, 246, 0.08)',
    waveSecondary: 'rgba(167, 139, 250, 0.14)',
  },
  amber: {
    outer: 'bg-white border-amber-200/70 shadow-[0_18px_50px_-16px_rgba(234,88,12,0.14)]',
    eyebrow: 'text-[#D97706]',
    badge: 'bg-amber-50 text-amber-800 border border-amber-200/80',
    btn: 'bg-gradient-to-r from-[#F59E0B] to-[#EA580C] hover:brightness-110 text-white shadow-amber-600/25',
    iconBg: 'from-[#F59E0B] to-[#EA580C]',
    wavePrimary: 'rgba(245, 158, 11, 0.08)',
    waveSecondary: 'rgba(251, 191, 36, 0.14)',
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
  const pillarIcons = [MessageSquare, Receipt, QrCode, Boxes];

  return (
    <section
      id="pillars"
      className="scroll-mt-36 sm:scroll-mt-28 py-16 sm:py-24 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #F6F4FF 0%, #FFFFFF 48%, #F2F7FF 100%)',
      }}
    >
      <SectionBottomWave />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        <SectionHeader
          eyebrow={cms.services?.subTitle || 'HOW WEBIN10 WORKS'}
          icon={<Layers className="w-3.5 h-3.5" />}
          title={cms.services?.title || 'Four Automated Pillars Running Your Business'}
          highlightTailWords={2}
          description={cms.services?.description}
        />

        {/* Large Pastel Showcase Cards */}
        <div className="space-y-8">
          {items.map((srv, idx) => {
            const toneKey = srv.tone || DEFAULT_TONES[idx % DEFAULT_TONES.length];
            const theme = CONTAINER_THEMES[toneKey] || CONTAINER_THEMES.blue;
            const mockupType = srv.mockupType || DEFAULT_MOCKUPS[idx % DEFAULT_MOCKUPS.length];
            const IconComp = pillarIcons[idx % pillarIcons.length];

            return (
              <div
                key={idx}
                id={srv.id || `pillar-item-${idx}`}
                className={`relative rounded-[32px] border p-6 sm:p-10 lg:p-12 overflow-hidden transition-all ${theme.outer}`}
              >
                <CardCornerWaves primary={theme.wavePrimary} secondary={theme.waveSecondary} />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Left Details Column */}
                  <div className="lg:col-span-6 space-y-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${theme.iconBg} text-white flex items-center justify-center shadow-md`}
                      >
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className={`text-[11px] font-black tracking-[0.15em] uppercase ${theme.eyebrow}`}>
                        {srv.eyebrow || `PILLAR 0${idx + 1}`}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-[11px] font-bold ${theme.badge}`}>
                        {srv.title}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-[1.15]">
                      {srv.headline || srv.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {srv.description}
                    </p>

                    {/* Micro Capability Pills */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {(srv.bulletPoints || []).map((bp, bIdx) => (
                        <div
                          key={bIdx}
                          className="flex items-start gap-2.5 bg-slate-50/90 border border-slate-200/80 rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 shadow-2xs"
                        >
                          <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${theme.eyebrow}`} />
                          <span>{bp}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2">
                      <Link
                        href={srv.ctaLink || '/register'}
                        className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold shadow-lg transition-all hover:-translate-y-0.5 ${theme.btn}`}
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

const IMPACT_CARD_THEMES = [
  {
    iconBg: 'from-[#8B5CF6] to-[#5B21B6] shadow-violet-600/30',
    pillClass: 'bg-[#F3EEFF] text-[#6D28D9] border-[#E4D9FF]',
    valueHighlight: 'text-[#6D28D9]',
    wavePrimary: 'rgba(139, 92, 246, 0.16)',
    waveSecondary: 'rgba(167, 139, 250, 0.28)',
    blobClass: 'from-violet-100/80 via-purple-50/40 to-transparent',
    footerIconColor: 'text-[#6D28D9]',
    glow: 'hover:shadow-[0_24px_60px_-14px_rgba(109,40,217,0.22)]',
  },
  {
    iconBg: 'from-[#0EA5E9] to-[#2563EB] shadow-blue-600/30',
    pillClass: 'bg-[#E8F4FF] text-[#0369A1] border-[#CBE7FF]',
    valueHighlight: 'text-[#0284C7]',
    wavePrimary: 'rgba(14, 165, 233, 0.16)',
    waveSecondary: 'rgba(56, 189, 248, 0.28)',
    blobClass: 'from-sky-100/80 via-blue-50/40 to-transparent',
    footerIconColor: 'text-[#0284C7]',
    glow: 'hover:shadow-[0_24px_60px_-14px_rgba(37,99,235,0.22)]',
  },
  {
    iconBg: 'from-[#10B981] to-[#059669] shadow-emerald-600/30',
    pillClass: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]',
    valueHighlight: 'text-[#059669]',
    wavePrimary: 'rgba(16, 185, 129, 0.16)',
    waveSecondary: 'rgba(52, 211, 153, 0.28)',
    blobClass: 'from-emerald-100/80 via-teal-50/40 to-transparent',
    footerIconColor: 'text-[#059669]',
    glow: 'hover:shadow-[0_24px_60px_-14px_rgba(5,150,105,0.22)]',
  },
];

function ImpactTopIcon({ index }: { index: number }) {
  if (index % 3 === 0) return <MessageSquare className="w-6 h-6 text-white" />;
  if (index % 3 === 1) return <ShieldCheck className="w-6 h-6 text-white" />;
  return <Layers className="w-6 h-6 text-white" />;
}

function ImpactFooterIcon({ index, className }: { index: number; className: string }) {
  if (index % 3 === 0) return <Dumbbell className={`w-4 h-4 shrink-0 ${className}`} />;
  if (index % 3 === 1) return <Layers className={`w-4 h-4 shrink-0 ${className}`} />;
  return <Store className={`w-4 h-4 shrink-0 ${className}`} />;
}

function ImpactSceneArtwork({ index }: { index: number }) {
  if (index % 3 === 0) {
    return (
      <svg viewBox="0 0 110 110" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md" fill="none" aria-hidden="true">
        <circle cx="58" cy="56" r="40" fill="url(#rocketHalo)" />
        <path d="M34 76C26 84 22 92 22 92C22 92 31 89 39 81L34 76Z" fill="url(#rocketFlame)" />
        <path d="M52 38L36 46L34 58L46 54Z" fill="#6D28D9" />
        <path d="M72 58L64 74L52 76L56 64Z" fill="#6D28D9" />
        <path d="M84 22C66 22 49 32 39 48L59 68C75 58 85 41 84 22Z" fill="url(#rocketBody)" />
        <path d="M84 22C74 22 65 25 58 31L76 49C82 42 84 32 84 22Z" fill="#7C3AED" />
        <circle cx="62" cy="46" r="8" fill="#E0F2FE" stroke="#4F46E5" strokeWidth="3" />
        <defs>
          <radialGradient id="rocketHalo" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(58 56) scale(40)">
            <stop stopColor="#DDD6FE" stopOpacity="0.65" />
            <stop offset="1" stopColor="#DDD6FE" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="rocketBody" x1="39" y1="68" x2="84" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E2E8F0" />
            <stop offset="1" stopColor="#FFFFFF" />
          </linearGradient>
          <linearGradient id="rocketFlame" x1="22" y1="92" x2="39" y2="76" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F59E0B" />
            <stop offset="1" stopColor="#EF4444" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (index % 3 === 1) {
    return (
      <svg viewBox="0 0 116 110" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md" fill="none" aria-hidden="true">
        <path
          d="M36 52C26 52 19 45 19 36C19 28 25 21 33 20C36 11 45 6 56 6C70 6 81 16 83 30C92 31 99 38 99 47C99 56 91 63 82 63H36V52Z"
          fill="url(#cloudFill)"
        />
        <rect x="26" y="54" width="54" height="14" rx="4" fill="#1E40AF" />
        <rect x="26" y="71" width="54" height="14" rx="4" fill="#2563EB" />
        <circle cx="34" cy="61" r="2.2" fill="#38BDF8" />
        <circle cx="41" cy="61" r="2.2" fill="#38BDF8" />
        <circle cx="34" cy="78" r="2.2" fill="#34D399" />
        <circle cx="41" cy="78" r="2.2" fill="#34D399" />
        <path
          d="M84 56L100 62V75C100 84 93 92 84 96C75 92 68 84 68 75V62L84 56Z"
          fill="url(#shieldFill)"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <path d="M78 75L82 79L91 70" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="cloudFill" x1="19" y1="6" x2="99" y2="63" gradientUnits="userSpaceOnUse">
            <stop stopColor="#93C5FD" />
            <stop offset="1" stopColor="#60A5FA" />
          </linearGradient>
          <linearGradient id="shieldFill" x1="68" y1="56" x2="100" y2="96" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38BDF8" />
            <stop offset="1" stopColor="#2563EB" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 110 110" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-md" fill="none" aria-hidden="true">
      <rect x="46" y="14" width="16" height="8" rx="3" fill="#059669" />
      <rect x="51" y="20" width="6" height="8" fill="#10B981" />
      <circle cx="54" cy="58" r="32" fill="url(#clockRing)" />
      <circle cx="54" cy="58" r="24" fill="#FFFFFF" />
      <path d="M54 42V58L66 64" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M82 54L68 74H78L73 94L92 70H81L82 54Z"
        fill="url(#boltFill)"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="clockRing" x1="22" y1="26" x2="86" y2="90" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34D399" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="boltFill" x1="68" y1="54" x2="92" y2="94" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBBF24" />
          <stop offset="1" stopColor="#F97316" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function splitLeadingStat(value: string): { lead: string; rest: string } {
  const trimmed = (value || '').trim();
  const idx = trimmed.indexOf(' ');
  if (idx === -1) return { lead: trimmed, rest: '' };
  return { lead: trimmed.slice(0, idx), rest: trimmed.slice(idx + 1) };
}

export function AboutAndImpactSection({ cms }: { cms: LandingCmsData }) {
  const impactTitle = cms.whyChoose?.title || 'Real Indian Businesses. Real Measurable Growth.';
  const firstPeriodIdx = impactTitle.indexOf('.');
  const firstSentence =
    firstPeriodIdx > 0 && firstPeriodIdx < impactTitle.length - 1
      ? impactTitle.slice(0, firstPeriodIdx + 1)
      : '';
  const secondSentence = firstSentence ? impactTitle.slice(firstPeriodIdx + 1).trim() : impactTitle;
  const secondWords = secondSentence.split(/\s+/);
  const lastWord = secondWords.length > 1 ? secondWords.pop() : '';
  const secondPrefix = secondWords.join(' ');

  return (
    <>
      <section id="about" className="scroll-mt-36 sm:scroll-mt-28 py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* About Webin10 Split Card */}
          <div className="relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-gradient-to-br from-[#F7F4FF] via-[#FFFFFF] to-[#F1F7FF] rounded-[32px] border border-slate-200/80 p-6 sm:p-10 lg:p-12 shadow-[0_18px_50px_-16px_rgba(79,70,229,0.12)]">
            <CardCornerWaves primary="rgba(139, 92, 246, 0.08)" secondary="rgba(56, 189, 248, 0.10)" />
            <div className="relative z-10 lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3EEFF] border border-[#DDD6FE] text-[11px] font-black tracking-[0.14em] text-[#6D28D9] uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{cms.about?.subTitle || 'ABOUT WEBIN10'}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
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
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] hover:brightness-110 text-white text-xs font-bold shadow-lg shadow-violet-600/25 transition-all hover:-translate-y-0.5"
                >
                  <span>{cms.about?.ctaText || 'Start 14-Day Free Trial'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="relative z-10 lg:col-span-6">
              <div className="bg-white rounded-[24px] border border-slate-200/80 p-5 sm:p-6 shadow-lg">
                {cms.about?.image ? (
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
        </div>
      </section>

      {/* Customer Impact / Results Proof (Full-bleed pastel section matching reference UI) */}
      <section
        id="why-choose"
        className="scroll-mt-36 sm:scroll-mt-28 py-16 sm:py-24 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #F6F4FF 0%, #FFFFFF 48%, #F2F7FF 100%)',
        }}
      >
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-purple-200/25 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-sky-200/20 blur-3xl pointer-events-none" />

        {/* Bottom Flowing Lavender Wave Decor */}
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-16 sm:h-24 pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M0,78 C320,18 680,108 1060,48 C1240,20 1360,36 1440,56 L1440,110 L0,110 Z"
            fill="rgba(167, 139, 250, 0.16)"
          />
          <path
            d="M0,92 C420,40 820,108 1220,58 C1320,46 1390,54 1440,68 L1440,110 L0,110 Z"
            fill="rgba(139, 92, 246, 0.14)"
          />
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-3.5">
            {/* Eyebrow Pill with Side Lines */}
            <div className="flex items-center justify-center gap-3">
              <span className="hidden sm:block h-px w-12 bg-gradient-to-r from-transparent to-purple-300" />
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F3EEFF] border border-[#DDD6FE] text-[11px] font-black tracking-[0.14em] text-[#6D28D9] uppercase">
                <BarChart3 className="w-3.5 h-3.5" />
                <span>{cms.whyChoose?.subTitle || 'REAL RESULTS & IMPACT'}</span>
              </div>
              <span className="hidden sm:block h-px w-12 bg-gradient-to-l from-transparent to-purple-300" />
            </div>

            <h2 className="text-3xl sm:text-[44px] font-extrabold text-[#0F172A] tracking-tight leading-[1.15]">
              {firstSentence && <span className="block">{firstSentence}</span>}
              <span>
                {secondPrefix ? `${secondPrefix} ` : ''}
                {lastWord && (
                  <span className="relative inline-block bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] bg-clip-text text-transparent">
                    {lastWord}
                    <svg
                      viewBox="0 0 180 14"
                      fill="none"
                      className="absolute -bottom-1.5 left-0 w-full h-3 pointer-events-none"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M4 10C52 2 128 2 176 8"
                        stroke="url(#impactTitleUnderline)"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <defs>
                        <linearGradient id="impactTitleUnderline" x1="0" y1="0" x2="180" y2="0" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#7C3AED" />
                          <stop offset="1" stopColor="#4F46E5" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </span>
                )}
              </span>
            </h2>

            {cms.whyChoose?.description && (
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
                {cms.whyChoose.description}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {(cms.whyChoose?.stats || []).map((st, idx) => {
              const theme = IMPACT_CARD_THEMES[idx % IMPACT_CARD_THEMES.length];
              const { lead, rest } = splitLeadingStat(st.value);

              return (
                <div
                  key={idx}
                  className={`group relative rounded-[28px] bg-white border border-slate-200/80 p-6 sm:p-7 shadow-[0_14px_45px_-14px_rgba(79,70,229,0.12)] ${theme.glow} hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between gap-6`}
                >
                  <div
                    className={`absolute -top-10 -right-10 w-44 h-44 rounded-full bg-gradient-to-bl ${theme.blobClass} blur-xl pointer-events-none`}
                  />

                  <svg
                    viewBox="0 0 320 90"
                    preserveAspectRatio="none"
                    className="absolute bottom-0 right-0 w-4/5 h-20 pointer-events-none"
                    aria-hidden="true"
                  >
                    <path d="M40,90 C120,40 220,76 320,18 L320,90 Z" fill={theme.wavePrimary} />
                    <path d="M90,90 C170,56 245,84 320,42 L320,90 Z" fill={theme.waveSecondary} />
                  </svg>

                  <div className="relative z-10 space-y-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${theme.iconBg} text-white flex items-center justify-center shadow-lg shrink-0 group-hover:scale-105 transition-transform`}
                      >
                        <ImpactTopIcon index={idx} />
                      </div>
                      <div
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border shadow-2xs ${theme.pillClass}`}
                      >
                        <span>{st.pillarTag || 'Verified Impact'}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <div className="min-w-0">
                        <div className="text-3xl sm:text-[34px] font-black tracking-tight leading-none">
                          <span className={theme.valueHighlight}>{lead}</span>
                          {rest && <span className="text-[#0F172A]"> {rest}</span>}
                        </div>
                      </div>
                      <div className="shrink-0 group-hover:scale-105 transition-transform duration-300">
                        <ImpactSceneArtwork index={idx} />
                      </div>
                    </div>

                    <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                      {st.label}
                    </p>
                  </div>

                  <div className="relative z-10 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-slate-800">
                    <span className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-center shrink-0">
                      <ImpactFooterIcon index={idx} className={theme.footerIconColor} />
                    </span>
                    <span>{st.businessType || 'Indian SMBs & Academies'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
