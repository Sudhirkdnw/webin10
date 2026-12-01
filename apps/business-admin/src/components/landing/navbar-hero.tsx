'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  MessageSquare,
  IndianRupee,
  QrCode,
  Boxes,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Star,
  TrendingUp,
  Zap,
  Building2,
} from 'lucide-react';
import { LandingCmsData, HeroPillar } from './types';

function PillarIcon({ icon }: { icon?: string }) {
  switch (icon) {
    case 'whatsapp':
      return <MessageSquare className="w-5 h-5" />;
    case 'billing':
      return <IndianRupee className="w-5 h-5" />;
    case 'attendance':
      return <QrCode className="w-5 h-5" />;
    default:
      return <Boxes className="w-5 h-5" />;
  }
}

const PILLAR_STYLES: Record<string, { card: string; badge: string; iconBox: string; wave: string }> = {
  emerald: {
    card: 'bg-white/95 hover:bg-white border-white/80 text-slate-900',
    badge: 'bg-emerald-50 text-emerald-700 border border-emerald-200/70',
    iconBox: 'bg-gradient-to-br from-[#10B981] to-[#059669] text-white shadow-emerald-600/30',
    wave: 'rgba(16, 185, 129, 0.14)',
  },
  blue: {
    card: 'bg-white/95 hover:bg-white border-white/80 text-slate-900',
    badge: 'bg-[#E8F4FF] text-[#0369A1] border border-[#CBE7FF]',
    iconBox: 'bg-gradient-to-br from-[#0EA5E9] to-[#2563EB] text-white shadow-blue-600/30',
    wave: 'rgba(14, 165, 233, 0.14)',
  },
  purple: {
    card: 'bg-white/95 hover:bg-white border-white/80 text-slate-900',
    badge: 'bg-[#F3EEFF] text-[#6D28D9] border border-[#E4D9FF]',
    iconBox: 'bg-gradient-to-br from-[#8B5CF6] to-[#5B21B6] text-white shadow-violet-600/30',
    wave: 'rgba(139, 92, 246, 0.14)',
  },
  amber: {
    card: 'bg-white/95 hover:bg-white border-white/80 text-slate-900',
    badge: 'bg-amber-50 text-amber-800 border border-amber-200/70',
    iconBox: 'bg-gradient-to-br from-[#F59E0B] to-[#EA580C] text-white shadow-amber-600/30',
    wave: 'rgba(245, 158, 11, 0.14)',
  },
};

export function LandingNavbar({ cms }: { cms: LandingCmsData }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const brandName = cms.branding?.brandName || 'Webin10';
  const isHome = pathname === '/';
  const navLinks = [
    { label: 'How it Works', href: isHome ? '#pillars' : '/#pillars' },
    { label: 'Industries', href: isHome ? '#industries' : '/#industries' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQs', href: '#faqs' },
  ];

  return (
    <header className="sticky top-0 z-50 transition-all duration-300">
      {cms.hero?.noticeBannerText && (
        <div className="bg-[#0F172A] text-sky-300 text-xs font-semibold py-2 px-4 text-center border-b border-sky-400/20 flex flex-wrap items-center justify-center gap-2">
          <span>{cms.hero.noticeBannerText}</span>
          <Link
            href={cms.hero.primaryCtaLink || '/register'}
            className="text-white underline font-bold hover:text-cyan-300 transition-colors"
          >
            Claim Free Trial &rarr;
          </Link>
        </div>
      )}

      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm text-[#17223B]'
            : 'bg-[#4E2BE0]/90 backdrop-blur-md border-b border-white/10 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            {cms.branding?.logoUrl ? (
              <img
                src={cms.branding.logoUrl}
                alt={brandName}
                className="h-9 w-auto rounded-xl object-contain bg-white p-1 shadow-xs"
              />
            ) : (
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-lg shadow-md transition-transform group-hover:scale-105 ${
                  scrolled
                    ? 'bg-gradient-to-tr from-[#3B5BFF] to-[#00C2FF] text-white'
                    : 'bg-white text-[#3B5BFF]'
                }`}
              >
                {brandName.charAt(0).toUpperCase()}
              </div>
            )}
            <span className="text-lg font-extrabold tracking-tight">{brandName}</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-sm font-semibold transition-colors ${
                  scrolled ? 'text-[#17223B]/80 hover:text-[#3B5BFF]' : 'text-white/90 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href={cms.hero?.secondaryCtaLink || '/login'}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                scrolled
                  ? 'border-slate-200 text-[#17223B] hover:bg-slate-100'
                  : 'border-white/25 text-white hover:bg-white/10'
              }`}
            >
              {cms.hero?.secondaryCtaText || 'Sign In'}
            </Link>
            <Link
              href={cms.hero?.primaryCtaLink || '/register'}
              className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold transition-all shadow-md ${
                scrolled
                  ? 'bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] hover:brightness-110 text-white shadow-violet-600/25'
                  : 'bg-white hover:bg-sky-50 text-[#17223B]'
              }`}
            >
              <span>{cms.hero?.primaryCtaText || 'Start Free Trial'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="md:hidden p-2 rounded-xl border border-current/20"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-white text-[#17223B] border-b border-slate-200 px-4 py-4 space-y-3 shadow-lg">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2 px-3 rounded-xl text-sm font-bold hover:bg-slate-100"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <Link
                href={cms.hero?.secondaryCtaLink || '/login'}
                className="w-full py-2.5 text-center rounded-xl border border-slate-200 text-xs font-bold"
              >
                {cms.hero?.secondaryCtaText || 'Sign In'}
              </Link>
              <Link
                href={cms.hero?.primaryCtaLink || '/register'}
                className="w-full py-2.5 text-center rounded-xl bg-[#3B5BFF] text-white text-xs font-bold"
              >
                {cms.hero?.primaryCtaText || 'Start Free Trial'}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export function HeroSection({ cms }: { cms: LandingCmsData }) {
  const pillars: HeroPillar[] = cms.hero?.pillars || [];

  return (
    <section
      id="home"
      className="relative overflow-hidden text-white pt-14 pb-24 sm:pt-20 sm:pb-28"
      style={{
        background:
          'radial-gradient(at 0% 100%, rgb(129, 34, 232) 0%, transparent 48%), linear-gradient(112deg, rgb(78, 43, 224) 0%, rgb(63, 73, 235) 52%, rgb(14, 165, 233) 100%)',
      }}
    >
      {/* Subtle Ambient Glows */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-cyan-300/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-6 -left-24 w-80 h-80 rounded-full bg-fuchsia-500/20 blur-3xl pointer-events-none" />

      {/* Smooth Bottom Wave Transition into Trust & Scale Section */}
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-10 sm:h-16 pointer-events-none"
        aria-hidden="true"
      >
        <path
          d="M0,48 C340,95 960,8 1440,54 L1440,90 L0,90 Z"
          fill="rgba(255, 255, 255, 0.14)"
        />
        <path
          d="M0,66 C380,22 980,96 1440,44 L1440,90 L0,90 Z"
          fill="#F6F4FF"
        />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Trust Pill (overlapping avatars + badge) */}
        <div className="inline-flex items-center gap-2.5 bg-white/15 backdrop-blur-md border border-white/25 px-4 py-1.5 rounded-full text-xs font-semibold text-white mb-7 shadow-sm">
          <div className="flex -space-x-2">
            <span className="w-6 h-6 rounded-full bg-emerald-400 text-slate-950 font-black text-[10px] flex items-center justify-center ring-2 ring-indigo-600">
              R
            </span>
            <span className="w-6 h-6 rounded-full bg-amber-300 text-slate-950 font-black text-[10px] flex items-center justify-center ring-2 ring-indigo-600">
              A
            </span>
            <span className="w-6 h-6 rounded-full bg-sky-300 text-slate-950 font-black text-[10px] flex items-center justify-center ring-2 ring-indigo-600">
              P
            </span>
          </div>
          <span>{cms.hero?.trustBadgeText || 'Trusted by 500+ Indian Gyms, Academies, Salons & Stores'}</span>
        </div>

        {/* Display Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-tight leading-[1.08] max-w-4xl mx-auto">
          <span className="block text-white">{cms.hero?.badge}</span>
          <span className="relative inline-block text-[#9AE6FF] mt-1.5">
            {cms.hero?.gradientText}
            <svg
              viewBox="0 0 320 14"
              fill="none"
              className="w-4/5 mx-auto mt-1 h-2.5 pointer-events-none opacity-85"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M4 10C92 2 228 2 316 8"
                stroke="#7DD3FC"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <p className="mt-5 text-base sm:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
          {cms.hero?.description}
        </p>

        {/* Hero Primary CTA Row */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href={cms.hero?.primaryCtaLink || '/register'}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0F172A] hover:bg-sky-50 font-extrabold text-sm shadow-xl shadow-slate-950/20 transition-all hover:-translate-y-0.5"
          >
            <span>{cms.hero?.primaryCtaText || 'Start 14-Day Free Trial'}</span>
            <ArrowUpRight className="w-4 h-4 text-[#6D28D9]" />
          </Link>
          <a
            href="#pillars"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/25 text-white font-bold text-sm transition-all"
          >
            <Sparkles className="w-4 h-4 text-[#9AE6FF]" />
            <span>See Live Interactive Modules</span>
          </a>
        </div>

        {/* 4 Clickable Pillar Cards Inside Hero */}
        {pillars.length > 0 && (
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            {pillars.map((pillar, idx) => {
              const style = PILLAR_STYLES[pillar.tone || 'blue'] || PILLAR_STYLES.blue;
              const targetHref =
                pillar.targetSection === '#pillar-operations' &&
                !cms.services?.items?.some((s) => s.id === 'pillar-operations')
                  ? '#industries'
                  : pillar.targetSection || '#pillars';
              return (
                <a
                  key={idx}
                  href={targetHref}
                  className={`group relative overflow-hidden rounded-[22px] border p-5 transition-all duration-200 hover:-translate-y-1 shadow-[0_14px_34px_rgba(22,10,61,0.22)] flex flex-col justify-between gap-3.5 ${style.card}`}
                >
                  <svg
                    viewBox="0 0 220 50"
                    preserveAspectRatio="none"
                    className="absolute bottom-0 right-0 w-3/4 h-12 pointer-events-none"
                    aria-hidden="true"
                  >
                    <path d="M40,50 C100,18 160,42 220,10 L220,50 Z" fill={style.wave} />
                  </svg>
                  <div className="relative z-10 flex items-start justify-between gap-2">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shadow-md ${style.iconBox}`}>
                      <PillarIcon icon={pillar.icon} />
                    </div>
                    {pillar.badge && (
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${style.badge}`}>
                        {pillar.badge}
                      </span>
                    )}
                  </div>
                  <div className="relative z-10">
                    <h2 className="text-sm font-extrabold text-[#0F172A] leading-snug">{pillar.title}</h2>
                    <div className="mt-1 flex items-center justify-between text-xs text-slate-600 font-medium">
                      <span>{pillar.subtitle}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export function TrustAndMetricsSection({ cms }: { cms: LandingCmsData }) {
  const tickerItems = [
    'IronFit Gym · Patna',
    'Apex Academy · Kota',
    'Aura Wellness Salon · Pune',
    'MedCare Pharmacy · Lucknow',
    'Sharma Kirana & Mart · Jaipur',
    'Rhythm Dance Studio · Mumbai',
    'Veda Yoga Kendra · Bengaluru',
    'Elite Martial Arts · Delhi',
  ];

  const metricThemes = [
    {
      icon: TrendingUp,
      iconBg: 'from-[#8B5CF6] to-[#5B21B6] shadow-violet-600/25',
      valueColor: 'text-[#6D28D9]',
      wavePrimary: 'rgba(139, 92, 246, 0.12)',
      waveSecondary: 'rgba(167, 139, 250, 0.2)',
    },
    {
      icon: Building2,
      iconBg: 'from-[#0EA5E9] to-[#2563EB] shadow-blue-600/25',
      valueColor: 'text-[#0284C7]',
      wavePrimary: 'rgba(14, 165, 233, 0.12)',
      waveSecondary: 'rgba(56, 189, 248, 0.2)',
    },
    {
      icon: Zap,
      iconBg: 'from-[#10B981] to-[#059669] shadow-emerald-600/25',
      valueColor: 'text-[#059669]',
      wavePrimary: 'rgba(16, 185, 129, 0.12)',
      waveSecondary: 'rgba(52, 211, 153, 0.2)',
    },
    {
      icon: IndianRupee,
      iconBg: 'from-[#6366F1] to-[#4338CA] shadow-indigo-600/25',
      valueColor: 'text-[#4338CA]',
      wavePrimary: 'rgba(99, 102, 241, 0.12)',
      waveSecondary: 'rgba(129, 140, 248, 0.2)',
    },
  ];

  return (
    <section
      className="py-16 sm:py-20 relative overflow-hidden border-b border-slate-100"
      style={{
        background: 'linear-gradient(135deg, #F6F4FF 0%, #FFFFFF 48%, #F2F7FF 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="flex items-center justify-center gap-3">
            <span className="hidden sm:block h-px w-12 bg-gradient-to-r from-transparent to-purple-300" />
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F3EEFF] border border-[#DDD6FE] text-[11px] font-black tracking-[0.14em] text-[#6D28D9] uppercase">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>BUSINESSES GROWING WITH {cms.branding?.brandName || 'WEBIN10'}</span>
            </div>
            <span className="hidden sm:block h-px w-12 bg-gradient-to-l from-transparent to-purple-300" />
          </div>

          <h2 className="text-3xl sm:text-[42px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Built for speed, reliability &amp;{' '}
            <span className="relative inline-block bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] bg-clip-text text-transparent">
              Indian scale.
              <svg
                viewBox="0 0 210 14"
                fill="none"
                className="absolute -bottom-1.5 left-0 w-full h-3 pointer-events-none"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 10C62 2 148 2 206 8"
                  stroke="url(#scaleTitleUnderline)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="scaleTitleUnderline" x1="0" y1="0" x2="210" y2="0" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#7C3AED" />
                    <stop offset="1" stopColor="#4F46E5" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h2>
        </div>

        {/* Continuous Marquee Pill (Grexa-style) */}
        <div className="bg-white/95 rounded-full border border-slate-200/80 py-3.5 px-2 shadow-sm overflow-hidden">
          <div className="animate-marquee-slow gap-8 items-center">
            {[...tickerItems, ...tickerItems].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-xs font-bold text-slate-700 shrink-0 px-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic CMS Metrics Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            (cms.metrics || []).length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
          } gap-5`}
        >
          {(cms.metrics || []).map((metric, idx) => {
            const mTheme = metricThemes[idx % metricThemes.length];
            const IconComp = mTheme.icon;
            return (
              <div
                key={idx}
                className="group relative bg-white rounded-[24px] border border-slate-200/80 p-6 shadow-[0_12px_36px_-14px_rgba(79,70,229,0.12)] hover:shadow-[0_20px_50px_-14px_rgba(79,70,229,0.2)] hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                <svg
                  viewBox="0 0 280 70"
                  preserveAspectRatio="none"
                  className="absolute bottom-0 right-0 w-4/5 h-16 pointer-events-none"
                  aria-hidden="true"
                >
                  <path d="M40,70 C110,28 200,56 280,14 L280,70 Z" fill={mTheme.wavePrimary} />
                  <path d="M90,70 C160,44 220,64 280,34 L280,70 Z" fill={mTheme.waveSecondary} />
                </svg>

                <div className="relative z-10 space-y-3">
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${mTheme.iconBg} text-white flex items-center justify-center shadow-md`}
                  >
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div className={`text-3xl sm:text-4xl font-black tracking-tight ${mTheme.valueColor}`}>
                    {metric.value}
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-[#0F172A]">{metric.label}</div>
                    {metric.subLabel && (
                      <div className="text-xs text-slate-500 mt-1 leading-relaxed">{metric.subLabel}</div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust & Technology Readiness Strip */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1 text-xs font-semibold text-slate-600">
          <span className="inline-flex items-center gap-1.5 bg-white px-4 py-2 rounded-full border border-slate-200/80 shadow-xs">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Official Meta WhatsApp Cloud API Ready
          </span>
          <span className="inline-flex items-center gap-1.5 bg-white px-4 py-2 rounded-full border border-slate-200/80 shadow-xs">
            <IndianRupee className="w-4 h-4 text-[#6D28D9]" />
            100% GST SAC 998314 &amp; UPI QR Ready
          </span>
          <span className="inline-flex items-center gap-1.5 bg-white px-4 py-2 rounded-full border border-slate-200/80 shadow-xs">
            <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
            4.9 / 5 Average Owner Rating
          </span>
        </div>
      </div>
    </section>
  );
}
