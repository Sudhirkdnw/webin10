'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  Star,
  Sparkles,
  X,
  Briefcase,
  ShieldCheck,
  Users,
  Rocket,
  BarChart3,
  Globe,
  BadgeCheck,
  Layers,
  Dumbbell,
  GraduationCap,
  Scissors,
  Stethoscope,
  Store,
  Music,
  ArrowRight,
  Quote,
  HelpCircle,
  Crown,
  CreditCard,
} from 'lucide-react';
import { LandingCmsData, TeamMemberItem } from './types';
import { SectionHeader, CardCornerWaves, SectionBottomWave } from './section-primitives';

const INDUSTRY_CARD_THEMES = [
  {
    iconBg: 'from-[#8B5CF6] to-[#5B21B6] shadow-violet-600/30',
    badgeClass: 'bg-[#F3EEFF] text-[#6D28D9] border-[#E4D9FF]',
    checkClass: 'text-[#7C3AED]',
    chipBg: 'bg-[#F8F6FF] border-[#EDE9FE]',
    ctaGradient: 'from-[#8B5CF6] to-[#5B21B6] shadow-violet-600/30',
    wavePrimary: 'rgba(139, 92, 246, 0.14)',
    waveSecondary: 'rgba(167, 139, 250, 0.22)',
    blobGradient: 'from-violet-100/80 via-purple-50/50 to-transparent',
    glow: 'hover:shadow-[0_24px_60px_-14px_rgba(109,40,217,0.20)]',
  },
  {
    iconBg: 'from-[#0EA5E9] to-[#2563EB] shadow-blue-600/30',
    badgeClass: 'bg-[#E8F4FF] text-[#0369A1] border-[#CBE7FF]',
    checkClass: 'text-[#0284C7]',
    chipBg: 'bg-[#F4F9FF] border-[#E0F0FF]',
    ctaGradient: 'from-[#0EA5E9] to-[#2563EB] shadow-blue-600/30',
    wavePrimary: 'rgba(14, 165, 233, 0.14)',
    waveSecondary: 'rgba(56, 189, 248, 0.22)',
    blobGradient: 'from-sky-100/80 via-blue-50/50 to-transparent',
    glow: 'hover:shadow-[0_24px_60px_-14px_rgba(37,99,235,0.20)]',
  },
  {
    iconBg: 'from-[#F43F5E] to-[#DB2777] shadow-pink-600/30',
    badgeClass: 'bg-[#FDF2F8] text-[#BE185D] border-[#FBCFE8]',
    checkClass: 'text-[#DB2777]',
    chipBg: 'bg-[#FFF5FA] border-[#FCE7F3]',
    ctaGradient: 'from-[#EC4899] to-[#DB2777] shadow-pink-600/30',
    wavePrimary: 'rgba(236, 72, 153, 0.14)',
    waveSecondary: 'rgba(244, 114, 182, 0.22)',
    blobGradient: 'from-pink-100/80 via-rose-50/50 to-transparent',
    glow: 'hover:shadow-[0_24px_60px_-14px_rgba(219,39,119,0.20)]',
  },
  {
    iconBg: 'from-[#10B981] to-[#059669] shadow-emerald-600/30',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    checkClass: 'text-emerald-600',
    chipBg: 'bg-emerald-50/60 border-emerald-100',
    ctaGradient: 'from-[#10B981] to-[#059669] shadow-emerald-600/30',
    wavePrimary: 'rgba(16, 185, 129, 0.14)',
    waveSecondary: 'rgba(52, 211, 153, 0.22)',
    blobGradient: 'from-emerald-100/80 via-teal-50/50 to-transparent',
    glow: 'hover:shadow-[0_24px_60px_-14px_rgba(5,150,105,0.20)]',
  },
  {
    iconBg: 'from-[#6366F1] to-[#4338CA] shadow-indigo-600/30',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    checkClass: 'text-indigo-600',
    chipBg: 'bg-indigo-50/60 border-indigo-100',
    ctaGradient: 'from-[#6366F1] to-[#4338CA] shadow-indigo-600/30',
    wavePrimary: 'rgba(99, 102, 241, 0.14)',
    waveSecondary: 'rgba(129, 140, 248, 0.22)',
    blobGradient: 'from-indigo-100/80 via-blue-50/50 to-transparent',
    glow: 'hover:shadow-[0_24px_60px_-14px_rgba(67,56,202,0.20)]',
  },
  {
    iconBg: 'from-[#F59E0B] to-[#EA580C] shadow-amber-600/30',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200/80',
    checkClass: 'text-amber-600',
    chipBg: 'bg-amber-50/60 border-amber-100',
    ctaGradient: 'from-[#F59E0B] to-[#EA580C] shadow-amber-600/30',
    wavePrimary: 'rgba(245, 158, 11, 0.14)',
    waveSecondary: 'rgba(251, 191, 36, 0.22)',
    blobGradient: 'from-amber-100/80 via-orange-50/50 to-transparent',
    glow: 'hover:shadow-[0_24px_60px_-14px_rgba(234,88,12,0.20)]',
  },
];

function getIndustryIcon(slug?: string, name?: string) {
  const key = `${slug || ''} ${name || ''}`.toLowerCase();
  if (key.includes('gym') || key.includes('fit')) return Dumbbell;
  if (key.includes('coach') || key.includes('tuition') || key.includes('school')) return GraduationCap;
  if (key.includes('salon') || key.includes('spa') || key.includes('beauty')) return Scissors;
  if (key.includes('pharm') || key.includes('clinic') || key.includes('med')) return Stethoscope;
  if (key.includes('retail') || key.includes('kirana') || key.includes('store')) return Store;
  if (key.includes('dance') || key.includes('music') || key.includes('hobby')) return Music;
  return Briefcase;
}

function getIndustryShortLabel(name: string, slug?: string): string {
  const key = `${slug || ''} ${name || ''}`.toLowerCase();
  if (key.includes('gym')) return 'Gyms';
  if (key.includes('coach')) return 'Coaching';
  if (key.includes('salon')) return 'Salons';
  if (key.includes('pharm')) return 'Pharmacies';
  if (key.includes('retail')) return 'Retail';
  if (key.includes('dance')) return 'Academies';
  const firstWord = name.trim().split(/\s+/)[0];
  return firstWord || 'Business';
}

function IndustrySceneArtwork({
  slug,
  name,
  className,
}: {
  slug?: string;
  name?: string;
  className?: string;
}) {
  const key = `${slug || ''} ${name || ''}`.toLowerCase();

  if (key.includes('gym') || key.includes('fit')) {
    return (
      <svg viewBox="0 0 120 96" className={className} fill="none" aria-hidden="true">
        <rect x="12" y="18" width="96" height="62" rx="14" fill="url(#gymCardBg)" stroke="rgba(124,58,237,0.18)" />
        <rect x="26" y="42" width="68" height="12" rx="6" fill="#6D28D9" />
        <rect x="22" y="32" width="12" height="32" rx="4" fill="#8B5CF6" />
        <rect x="35" y="27" width="10" height="42" rx="4" fill="#4F46E5" />
        <rect x="75" y="27" width="10" height="42" rx="4" fill="#4F46E5" />
        <rect x="86" y="32" width="12" height="32" rx="4" fill="#8B5CF6" />
        <circle cx="96" cy="24" r="9" fill="#10B981" />
        <path d="M92.5 24.5L95 27L100 21.5" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="gymCardBg" x1="12" y1="18" x2="108" y2="80" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F5F3FF" />
            <stop offset="1" stopColor="#EDE9FE" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (key.includes('coach') || key.includes('tuition') || key.includes('school')) {
    return (
      <svg viewBox="0 0 120 96" className={className} fill="none" aria-hidden="true">
        <rect x="12" y="18" width="96" height="62" rx="14" fill="url(#coachCardBg)" stroke="rgba(2,132,199,0.18)" />
        <rect x="26" y="57" width="68" height="12" rx="4" fill="#2563EB" />
        <rect x="30" y="44" width="60" height="12" rx="4" fill="#38BDF8" />
        <path d="M60 22L92 34L60 46L28 34L60 22Z" fill="#0F172A" />
        <path d="M44 39V47C44 50 51 53 60 53C69 53 76 50 76 47V39" fill="#1E293B" />
        <path d="M88 36V49" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="88" cy="51" r="2.8" fill="#F59E0B" />
        <defs>
          <linearGradient id="coachCardBg" x1="12" y1="18" x2="108" y2="80" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F0F9FF" />
            <stop offset="1" stopColor="#E0F2FE" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (key.includes('salon') || key.includes('spa') || key.includes('beauty')) {
    return (
      <svg viewBox="0 0 120 96" className={className} fill="none" aria-hidden="true">
        <rect x="12" y="18" width="96" height="62" rx="14" fill="url(#salonCardBg)" stroke="rgba(219,39,119,0.18)" />
        <ellipse cx="76" cy="47" rx="18" ry="22" fill="#FFFFFF" stroke="#F472B6" strokeWidth="3" />
        <ellipse cx="76" cy="47" rx="13" ry="17" fill="#FDF2F8" />
        <path d="M70 38L81 49" stroke="#FBCFE8" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="34" cy="39" r="6" stroke="#DB2777" strokeWidth="2.6" />
        <circle cx="34" cy="57" r="6" stroke="#DB2777" strokeWidth="2.6" />
        <path d="M39 42L56 54M39 54L56 42" stroke="#BE185D" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M95 23L97 27L101 29L97 31L95 35L93 31L89 29L93 27L95 23Z" fill="#EC4899" />
        <defs>
          <linearGradient id="salonCardBg" x1="12" y1="18" x2="108" y2="80" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FDF2F8" />
            <stop offset="1" stopColor="#FCE7F3" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (key.includes('pharm') || key.includes('clinic') || key.includes('med')) {
    return (
      <svg viewBox="0 0 120 96" className={className} fill="none" aria-hidden="true">
        <rect x="12" y="18" width="96" height="62" rx="14" fill="#ECFDF5" stroke="rgba(5,150,105,0.2)" />
        <rect x="30" y="31" width="38" height="38" rx="10" fill="#10B981" />
        <path d="M49 41V59M40 50H58" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="75" y="40" width="22" height="10" rx="5" transform="rotate(-25 75 40)" fill="#34D399" />
        <rect x="76" y="55" width="20" height="12" rx="4" fill="#FFFFFF" stroke="#A7F3D0" />
      </svg>
    );
  }

  if (key.includes('retail') || key.includes('kirana') || key.includes('store')) {
    return (
      <svg viewBox="0 0 120 96" className={className} fill="none" aria-hidden="true">
        <rect x="12" y="18" width="96" height="62" rx="14" fill="#EEF2FF" stroke="rgba(79,70,229,0.2)" />
        <path d="M26 36H94L90 48H30L26 36Z" fill="#4F46E5" />
        <rect x="32" y="48" width="56" height="24" rx="4" fill="#FFFFFF" stroke="#C7D2FE" strokeWidth="2" />
        <rect x="40" y="54" width="20" height="12" rx="2" fill="#E0E7FF" />
        <rect x="66" y="54" width="14" height="18" rx="2" fill="#6366F1" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 96" className={className} fill="none" aria-hidden="true">
      <rect x="12" y="18" width="96" height="62" rx="14" fill="#FFFBEB" stroke="rgba(234,88,12,0.2)" />
      <circle cx="44" cy="59" r="9" fill="#EA580C" />
      <circle cx="76" cy="54" r="9" fill="#F59E0B" />
      <path d="M51 59V34L83 29V54" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IndustriesSection({ cms }: { cms: LandingCmsData }) {
  const industries = cms.industries?.items || [];
  if (industries.length === 0) return null;

  const rawTitle = cms.industries?.title || 'One Platform. Tailored To Every Indian Trade.';
  const highlightMatch = rawTitle.match(/^(.*?)(\bEvery Indian Trade\.?)$/i);

  return (
    <section
      id="industries"
      className="scroll-mt-36 sm:scroll-mt-28 py-16 sm:py-24 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #F6F4FF 0%, #FFFFFF 48%, #F3F7FF 100%)',
      }}
    >
      {/* Subtle Ambient Corner Glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-purple-200/25 blur-3xl pointer-events-none" />
      <div className="absolute top-12 -right-24 w-96 h-96 rounded-full bg-sky-200/20 blur-3xl pointer-events-none" />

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
              <Layers className="w-3.5 h-3.5" />
              <span>{cms.industries?.subTitle || 'BUILT FOR BUSINESSES LIKE YOURS'}</span>
            </div>
            <span className="hidden sm:block h-px w-12 bg-gradient-to-l from-transparent to-purple-300" />
          </div>

          <h2 className="text-3xl sm:text-[44px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
            {highlightMatch ? (
              <>
                {highlightMatch[1]}
                <span className="relative inline-block bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] bg-clip-text text-transparent">
                  {highlightMatch[2]}
                  <svg
                    viewBox="0 0 260 14"
                    fill="none"
                    className="absolute -bottom-1.5 left-0 w-full h-3 pointer-events-none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M4 10C78 2 184 2 256 8"
                      stroke="url(#industriesTitleUnderline)"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="industriesTitleUnderline" x1="0" y1="0" x2="260" y2="0" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#7C3AED" />
                        <stop offset="1" stopColor="#4F46E5" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </>
            ) : (
              rawTitle
            )}
          </h2>

          {cms.industries?.description && (
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              {cms.industries.description}
            </p>
          )}
        </div>

        {/* 3-Column Feature Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {industries.map((ind, idx) => {
            const theme = INDUSTRY_CARD_THEMES[idx % INDUSTRY_CARD_THEMES.length];
            const IconComp = getIndustryIcon(ind.slug, ind.name);
            const shortLabel = getIndustryShortLabel(ind.name, ind.slug);
            const targetHref =
              !ind.ctaLink || ind.ctaLink.startsWith('/register?category=')
                ? `/for/${ind.slug}`
                : ind.ctaLink;

            return (
              <Link
                key={ind.slug || idx}
                href={targetHref}
                className={`group relative rounded-[28px] bg-white border border-slate-200/80 p-6 sm:p-7 shadow-[0_14px_45px_-14px_rgba(79,70,229,0.12)] ${theme.glow} hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between gap-6`}
              >
                {/* Soft Top-Right Pastel Ambient Glow */}
                <div
                  className={`absolute -top-12 -right-12 w-56 h-56 rounded-full bg-gradient-to-bl ${theme.blobGradient} blur-xl pointer-events-none`}
                />

                {/* Bottom-Right Subtle Layered Corner Wave */}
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
                  {/* Top Header Row: Glossy Squircle Icon + Audience Badge */}
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${theme.iconBg} text-white flex items-center justify-center shadow-lg shrink-0 group-hover:scale-105 transition-transform`}
                    >
                      <IconComp className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>

                    {ind.badge && (
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border shadow-2xs ${theme.badgeClass}`}
                      >
                        <Users className="w-3.5 h-3.5 shrink-0" />
                        <span>{ind.badge}</span>
                      </span>
                    )}
                  </div>

                  {/* Title + Right Visual Thumbnail Row */}
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[22px] sm:text-2xl font-bold text-[#0F172A] tracking-tight leading-snug group-hover:text-[#4F46E5] transition-colors">
                        {ind.name}
                      </h3>
                    </div>

                    {ind.image ? (
                      <div className="w-28 h-20 sm:w-32 sm:h-24 rounded-2xl overflow-hidden bg-white/80 border border-slate-100 shadow-sm shrink-0">
                        <img
                          src={ind.image}
                          alt={ind.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      </div>
                    ) : (
                      <div className="w-28 h-20 sm:w-32 sm:h-24 rounded-2xl overflow-hidden shrink-0 group-hover:scale-105 transition-transform duration-300">
                        <IndustrySceneArtwork slug={ind.slug} name={ind.name} className="w-full h-full" />
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                    {ind.tagline}
                  </p>

                  {/* Feature Checklist Pills (never truncated) */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {(ind.modules || []).slice(0, 4).map((mod, mIdx) => (
                      <div
                        key={mIdx}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11.5px] font-semibold text-slate-700 leading-tight ${theme.chipBg}`}
                      >
                        <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${theme.checkClass}`} />
                        <span>{mod}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Vibrant Gradient CTA Pill */}
                <div className="relative z-10 pt-1">
                  <span
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r ${theme.ctaGradient} text-white text-xs sm:text-[13px] font-bold shadow-lg group-hover:brightness-110 group-hover:gap-2.5 transition-all`}
                  >
                    <span>Explore for {shortLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const TEAM_CARD_THEMES = [
  {
    bannerGradient: 'from-[#7C3AED] via-[#6D28D9] to-[#4F46E5]',
    waveFill: 'rgba(139, 92, 246, 0.28)',
    rolePill: 'bg-[#F3EEFF] text-[#6D28D9] border-[#E4D9FF]',
    avatarBg: 'from-[#7C3AED] to-[#4F46E5]',
    ctaGradient: 'from-[#7C3AED] to-[#4F46E5] shadow-violet-600/30',
    glow: 'hover:shadow-[0_24px_60px_-14px_rgba(109,40,217,0.22)]',
    isViolet: true,
  },
  {
    bannerGradient: 'from-[#0284C7] via-[#0EA5E9] to-[#2563EB]',
    waveFill: 'rgba(56, 189, 248, 0.28)',
    rolePill: 'bg-[#E8F4FF] text-[#0369A1] border-[#CBE7FF]',
    avatarBg: 'from-[#00B4DB] to-[#0052D4]',
    ctaGradient: 'from-[#0EA5E9] to-[#2563EB] shadow-blue-600/30',
    glow: 'hover:shadow-[0_24px_60px_-14px_rgba(37,99,235,0.22)]',
    isViolet: false,
  },
];

function normalizeSocialUrl(raw?: string): string | null {
  const trimmed = raw?.trim();
  if (!trimmed || trimmed === '#') return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function getMemberSocialLinks(member: TeamMemberItem) {
  const linkedin = normalizeSocialUrl(member.linkedin || member.socialLink);
  const instagram = normalizeSocialUrl(member.instagram);
  const facebook = normalizeSocialUrl(member.facebook);
  const twitter = normalizeSocialUrl(member.twitter);
  const portfolio = normalizeSocialUrl(member.portfolio);

  const items: {
    key: 'linkedin' | 'instagram' | 'facebook' | 'twitter' | 'portfolio';
    label: string;
    href: string;
  }[] = [];

  if (linkedin) items.push({ key: 'linkedin', label: `${member.name} on LinkedIn`, href: linkedin });
  if (instagram) items.push({ key: 'instagram', label: `${member.name} on Instagram`, href: instagram });
  if (facebook) items.push({ key: 'facebook', label: `${member.name} on Facebook`, href: facebook });
  if (twitter) items.push({ key: 'twitter', label: `${member.name} on X (Twitter)`, href: twitter });
  if (portfolio) items.push({ key: 'portfolio', label: `${member.name} Portfolio`, href: portfolio });

  return {
    items,
    primaryHref: linkedin || portfolio || instagram || facebook || twitter || '#demo',
  };
}

function TeamSocialIcon({ kind }: { kind: 'linkedin' | 'instagram' | 'facebook' | 'twitter' | 'portfolio' }) {
  if (kind === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" aria-hidden="true">
        <rect width="24" height="24" rx="5" fill="#0A66C2" />
        <path
          fill="#ffffff"
          d="M7.6 9.6H5.2V17.4H7.6V9.6ZM6.4 8.6C7.2 8.6 7.8 8 7.8 7.2C7.8 6.4 7.2 5.8 6.4 5.8C5.6 5.8 5 6.4 5 7.2C5 8 5.6 8.6 6.4 8.6ZM18.2 13C18.2 10.6 16.9 9.4 14.9 9.4C13.6 9.4 12.8 10.1 12.5 10.7V9.6H10.2C10.2 10.3 10.2 17.4 10.2 17.4H12.6V13.1C12.6 12.9 12.6 12.7 12.7 12.5C12.9 12 13.4 11.5 14.2 11.5C15.2 11.5 15.7 12.3 15.7 13.4V17.4H18.1V13H18.2Z"
        />
      </svg>
    );
  }
  if (kind === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" aria-hidden="true">
        <defs>
          <linearGradient id="igGradTeam" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F58529" />
            <stop offset="50%" stopColor="#DD2A7B" />
            <stop offset="100%" stopColor="#8134AF" />
          </linearGradient>
        </defs>
        <rect width="24" height="24" rx="6" fill="url(#igGradTeam)" />
        <rect x="6.5" y="6.5" width="11" height="11" rx="3.2" fill="none" stroke="#ffffff" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="2.7" fill="none" stroke="#ffffff" strokeWidth="1.8" />
        <circle cx="15.4" cy="8.6" r="0.9" fill="#ffffff" />
      </svg>
    );
  }
  if (kind === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" aria-hidden="true">
        <circle cx="12" cy="12" r="11" fill="#1877F2" />
        <path
          fill="#ffffff"
          d="M15.1 12.7L15.6 9.8H12.8V7.9C12.8 7.1 13.2 6.3 14.5 6.3H15.8V3.8C15.8 3.8 14.6 3.6 13.5 3.6C11.2 3.6 9.7 5 9.7 7.6V9.8H7.2V12.7H9.7V20C10.2 20.1 10.7 20.1 11.3 20.1C11.8 20.1 12.3 20.1 12.8 20V12.7H15.1Z"
        />
      </svg>
    );
  }
  if (kind === 'twitter') {
    return (
      <svg viewBox="0 0 24 24" className="w-[16px] h-[16px] text-slate-900" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  return <Globe className="w-[17px] h-[17px] text-[#4F46E5]" />;
}

function TeamMemberCard({ member, index }: { member: TeamMemberItem; index: number }) {
  const [imgError, setImgError] = useState(false);
  const theme = TEAM_CARD_THEMES[index % TEAM_CARD_THEMES.length];
  const initials = (member.name || 'W')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

  const { items: socialItems, primaryHref } = getMemberSocialLinks(member);

  return (
    <article
      className={`group relative rounded-[26px] bg-white border border-slate-200/80 overflow-hidden shadow-[0_14px_45px_-14px_rgba(79,70,229,0.12)] ${theme.glow} hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between`}
    >
      <div>
        {/* Flowing Curved Gradient Header Banner */}
        <div className={`relative h-24 sm:h-28 bg-gradient-to-r ${theme.bannerGradient} overflow-hidden`}>
          <div className="absolute top-3.5 right-4 z-10 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/18 backdrop-blur-md border border-white/30 text-white text-xs font-bold shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-white" />
            <span>Leadership</span>
          </div>

          {/* Layered Translucent Wave & White Bottom Curve */}
          <svg
            viewBox="0 0 600 80"
            preserveAspectRatio="none"
            className="absolute bottom-0 left-0 w-full h-14 pointer-events-none"
          >
            <path d="M0,44 C150,80 340,0 600,36 L600,80 L0,80 Z" fill={theme.waveFill} />
            <path d="M0,56 C180,82 390,14 600,48 L600,80 L0,80 Z" fill="#ffffff" />
          </svg>
        </div>

        {/* Horizontal Split Profile Body */}
        <div className="px-6 sm:px-7 -mt-14 sm:-mt-16 pb-6 relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6">
          {/* Left: Rounded Square Avatar + Verified Corner Badge */}
          <div className="relative shrink-0">
            <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-[24px] bg-white p-1.5 shadow-[0_14px_30px_-8px_rgba(15,23,42,0.22)] ring-1 ring-slate-100">
              {member.photo && !imgError ? (
                <img
                  src={member.photo}
                  alt={member.name}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top rounded-[18px]"
                />
              ) : (
                <div
                  className={`w-full h-full rounded-[18px] bg-gradient-to-br ${theme.avatarBg} text-white flex items-center justify-center text-4xl font-black tracking-tight shadow-inner`}
                >
                  {initials || 'W'}
                </div>
              )}
            </div>
            {member.photo && !imgError && (
              <span
                title="Verified Webin10 Leader"
                className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#1D9BF0] text-white border-[3px] border-white shadow-md flex items-center justify-center"
              >
                <BadgeCheck className="w-4 h-4 fill-white text-[#1D9BF0]" />
              </span>
            )}
          </div>

          {/* Right: Name, Verified Icon, Role Pill & Bio */}
          <div className="flex-1 text-center sm:text-left sm:pt-12 space-y-2.5 min-w-0">
            <div className="flex items-center justify-center sm:justify-start gap-1.5">
              <h3 className="text-xl sm:text-[22px] font-bold text-[#0F172A] tracking-tight truncate">
                {member.name}
              </h3>
              <BadgeCheck className="w-5 h-5 shrink-0 fill-[#1D9BF0] text-white" />
            </div>

            <div>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${theme.rolePill}`}
              >
                {theme.isViolet ? (
                  <Rocket className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <BarChart3 className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>{member.role}</span>
              </span>
            </div>

            {member.bio && (
              <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                {member.bio}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Metadata + Social Icons & Connect Bar */}
      <div>
        <div className="px-6 sm:px-7 py-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-700 font-semibold">
            <Users className="w-4 h-4 text-[#6D28D9]" />
            <span>Webin10 Core Team</span>
          </div>
          <span className="hidden sm:block h-4 w-px bg-slate-200" />
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 font-bold text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Active Builder</span>
          </span>
        </div>

        <div className="px-6 sm:px-7 py-4 border-t border-slate-100 bg-slate-50/40 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            {socialItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                title={item.label}
                aria-label={item.label}
                className="w-10 h-10 rounded-xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:-translate-y-0.5 hover:border-slate-300 flex items-center justify-center transition-all"
              >
                <TeamSocialIcon kind={item.key} />
              </a>
            ))}
          </div>

          <a
            href={primaryHref}
            target={primaryHref.startsWith('#') ? undefined : '_blank'}
            rel={primaryHref.startsWith('#') ? undefined : 'noreferrer'}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r ${theme.ctaGradient} text-white text-xs sm:text-sm font-bold shadow-lg hover:brightness-110 active:scale-[0.98] transition-all ml-auto`}
          >
            <span>Connect</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function TeamSection({ cms }: { cms: LandingCmsData }) {
  const members = cms.team?.members || [];
  if (members.length === 0) return null;

  const headline = cms.team?.title || 'Meet The Team Driving Webin10';
  const hasBrandSuffix = headline.includes('Webin10');
  const [headlinePrefix, headlineSuffix] = hasBrandSuffix
    ? headline.split(/Webin10(.+)?/, 2)
    : [headline, ''];

  return (
    <section
      id="team"
      className="scroll-mt-28 py-16 sm:py-24 relative overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, #F6F3FF 0%, #FFFFFF 45%, #F2F7FF 100%)',
      }}
    >
      {/* Flowing Ambient Soft Waves */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-purple-200/25 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-sky-200/25 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          {/* Eyebrow Pill with Side Lines */}
          <div className="flex items-center justify-center gap-3">
            <span className="hidden sm:block h-px w-12 bg-gradient-to-r from-transparent to-purple-300" />
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EDE9FE] border border-[#DDD6FE] text-[11px] font-black tracking-[0.14em] text-[#6D28D9] uppercase">
              <Users className="w-3.5 h-3.5" />
              <span>{cms.team?.subTitle || 'OUR CORE TEAM'}</span>
            </div>
            <span className="hidden sm:block h-px w-12 bg-gradient-to-l from-transparent to-purple-300" />
          </div>

          <h2 className="text-3xl sm:text-[44px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
            {hasBrandSuffix ? (
              <>
                {headlinePrefix}
                <span className="relative inline-block bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] bg-clip-text text-transparent">
                  Webin10
                  <svg
                    viewBox="0 0 180 14"
                    fill="none"
                    className="absolute -bottom-1.5 left-0 w-full h-3 pointer-events-none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M3 10C48 2 128 2 177 8"
                      stroke="url(#webin10TeamUnderline)"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="webin10TeamUnderline" x1="0" y1="0" x2="180" y2="0" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#7C3AED" />
                        <stop offset="1" stopColor="#4F46E5" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
                {headlineSuffix || ''}
              </>
            ) : (
              headline
            )}
          </h2>

          {cms.team?.description && (
            <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
              {cms.team.description}
            </p>
          )}
        </div>

        <div
          className={`grid gap-7 ${
            members.length === 1
              ? 'max-w-2xl mx-auto grid-cols-1'
              : 'max-w-6xl mx-auto grid-cols-1 lg:grid-cols-2'
          }`}
        >
          {members.map((member, idx) => (
            <TeamMemberCard key={idx} member={member} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

const TESTIMONIAL_THEMES = [
  {
    avatarBg: 'from-[#8B5CF6] to-[#5B21B6]',
    quoteBadge: 'bg-[#F3EEFF] text-[#6D28D9]',
    wavePrimary: 'rgba(139, 92, 246, 0.12)',
    waveSecondary: 'rgba(167, 139, 250, 0.20)',
    glow: 'hover:shadow-[0_22px_50px_-14px_rgba(109,40,217,0.18)]',
  },
  {
    avatarBg: 'from-[#0EA5E9] to-[#2563EB]',
    quoteBadge: 'bg-[#E8F4FF] text-[#0284C7]',
    wavePrimary: 'rgba(14, 165, 233, 0.12)',
    waveSecondary: 'rgba(56, 189, 248, 0.20)',
    glow: 'hover:shadow-[0_22px_50px_-14px_rgba(37,99,235,0.18)]',
  },
  {
    avatarBg: 'from-[#10B981] to-[#059669]',
    quoteBadge: 'bg-[#ECFDF5] text-[#059669]',
    wavePrimary: 'rgba(16, 185, 129, 0.12)',
    waveSecondary: 'rgba(52, 211, 153, 0.20)',
    glow: 'hover:shadow-[0_22px_50px_-14px_rgba(5,150,105,0.18)]',
  },
];

export function TestimonialsSection({ cms }: { cms: LandingCmsData }) {
  const reviews = cms.testimonials?.items || [];
  if (reviews.length === 0) return null;

  return (
    <section
      id="testimonials"
      className="scroll-mt-36 sm:scroll-mt-28 py-16 sm:py-24 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #F6F4FF 0%, #FFFFFF 48%, #F2F7FF 100%)',
      }}
    >
      <SectionBottomWave />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        <SectionHeader
          eyebrow={cms.testimonials?.subTitle || 'OWNER VOICES'}
          icon={<Star className="w-3.5 h-3.5 fill-current" />}
          title={cms.testimonials?.title || 'Loved By 500+ Indian Business Leaders'}
          highlightTailWords={2}
        />

        <div
          className={`grid gap-7 ${
            reviews.length === 1
              ? 'max-w-md mx-auto grid-cols-1'
              : reviews.length === 2
              ? 'max-w-4xl mx-auto grid-cols-1 md:grid-cols-2'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {reviews.map((rev, idx) => {
            const theme = TESTIMONIAL_THEMES[idx % TESTIMONIAL_THEMES.length];
            return (
              <div
                key={idx}
                className={`group relative rounded-[28px] bg-white border border-slate-200/80 p-6 sm:p-7 shadow-[0_14px_45px_-14px_rgba(79,70,229,0.12)] ${theme.glow} hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between gap-5`}
              >
                <CardCornerWaves primary={theme.wavePrimary} secondary={theme.waveSecondary} />

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200/70">
                      {Array.from({ length: Math.min(5, Math.max(1, rev.rating || 5)) }).map((_, sIdx) => (
                        <Star key={sIdx} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center ${theme.quoteBadge}`}>
                      <Quote className="w-4 h-4" />
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed font-medium">{rev.quote}</p>
                </div>

                <div className="relative z-10 flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div
                    className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${theme.avatarBg} text-white font-extrabold text-sm flex items-center justify-center overflow-hidden shrink-0 shadow-sm`}
                  >
                    {rev.avatar ? (
                      <img
                        src={rev.avatar}
                        alt={rev.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    ) : (
                      <span>{(rev.name || 'C').charAt(0).toUpperCase()}</span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-extrabold text-[#0F172A] truncate">{rev.name}</span>
                      <BadgeCheck className="w-4 h-4 shrink-0 fill-[#1D9BF0] text-white" />
                    </div>
                    <div className="text-xs text-slate-500 truncate">{rev.role}</div>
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

export function PricingSection({ cms }: { cms: LandingCmsData }) {
  const plans = cms.pricing?.plans || [];
  const planIcons = [Rocket, Crown, Building2OrLayers];

  return (
    <section id="pricing" className="scroll-mt-36 sm:scroll-mt-28 py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        <SectionHeader
          eyebrow={cms.pricing?.subTitle || 'PRICING PLANS'}
          icon={<CreditCard className="w-3.5 h-3.5" />}
          title={cms.pricing?.title || 'Start Free. Upgrade As You Scale.'}
          highlightTailWords={2}
          description={cms.pricing?.note}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
          {plans.map((plan, idx) => {
            const IconComp = planIcons[idx % planIcons.length];
            const isPopular = Boolean(plan.highlighted);
            return (
              <div
                key={idx}
                className={`group relative rounded-[30px] p-7 sm:p-8 border flex flex-col justify-between overflow-hidden transition-all duration-300 ${
                  isPopular
                    ? 'text-white border-violet-400/50 shadow-[0_28px_70px_-15px_rgba(91,33,182,0.45)] lg:-translate-y-2'
                    : 'bg-white text-[#0F172A] border-slate-200/80 shadow-[0_14px_45px_-14px_rgba(79,70,229,0.10)] hover:shadow-[0_24px_60px_-14px_rgba(79,70,229,0.18)] hover:-translate-y-1'
                }`}
                style={
                  isPopular
                    ? {
                        background:
                          'linear-gradient(145deg, #1E1B4B 0%, #312E81 52%, #5B21B6 100%)',
                      }
                    : undefined
                }
              >
                {!isPopular && (
                  <CardCornerWaves
                    primary={idx === 0 ? 'rgba(139, 92, 246, 0.10)' : 'rgba(14, 165, 233, 0.10)'}
                    secondary={idx === 0 ? 'rgba(167, 139, 250, 0.16)' : 'rgba(56, 189, 248, 0.16)'}
                  />
                )}

                <div className="relative z-10 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-sm ${
                          isPopular
                            ? 'bg-white/15 text-cyan-300 border border-white/20'
                            : idx === 0
                            ? 'bg-[#F3EEFF] text-[#6D28D9]'
                            : 'bg-[#E8F4FF] text-[#0284C7]'
                        }`}
                      >
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-bold">{plan.name}</h3>
                    </div>
                    {plan.badge && (
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          isPopular
                            ? 'bg-gradient-to-r from-violet-400 to-cyan-400 text-slate-950'
                            : 'bg-[#F3EEFF] text-[#6D28D9] border border-[#DDD6FE]'
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-black tracking-tight">{plan.price}</span>
                      <span className={`text-xs font-medium ${isPopular ? 'text-indigo-200' : 'text-slate-500'}`}>
                        {plan.period}
                      </span>
                    </div>
                    <p className={`text-xs mt-2 leading-relaxed ${isPopular ? 'text-indigo-100/90' : 'text-slate-600'}`}>
                      {plan.description}
                    </p>
                  </div>

                  <ul className={`space-y-2.5 pt-4 border-t ${isPopular ? 'border-white/15' : 'border-slate-100'}`}>
                    {(plan.features || []).map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs font-semibold">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isPopular ? 'text-emerald-300' : 'text-[#6D28D9]'
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 pt-7">
                  <Link
                    href={plan.ctaLink || '/register'}
                    className={`w-full py-3.5 rounded-full text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-all shadow-lg ${
                      isPopular
                        ? 'bg-white text-[#0F172A] hover:bg-sky-50'
                        : 'bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] hover:brightness-110 text-white shadow-violet-600/25'
                    }`}
                  >
                    <span>{plan.ctaText || 'Start 14-Day Free Trial'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Building2OrLayers({ className }: { className?: string }) {
  return <Layers className={className} />;
}

export function FaqAndClosingSection({ cms }: { cms: LandingCmsData }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const faqs = cms.faqs?.items || [];

  return (
    <>
      {faqs.length > 0 && (
        <section
          id="faqs"
          className="scroll-mt-36 sm:scroll-mt-28 py-16 sm:py-24 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #F6F4FF 0%, #FFFFFF 48%, #F2F7FF 100%)',
          }}
        >
          <SectionBottomWave />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
            <SectionHeader
              eyebrow={cms.faqs?.subTitle || 'YOUR QUESTIONS, ANSWERED'}
              icon={<HelpCircle className="w-3.5 h-3.5" />}
              title={cms.faqs?.title || 'Everything You Need To Know'}
              highlightTailWords={2}
            />

            <div className="space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-[22px] bg-white border overflow-hidden transition-all duration-200 ${
                      isOpen
                        ? 'border-purple-300 shadow-[0_14px_40px_-14px_rgba(109,40,217,0.18)]'
                        : 'border-slate-200/80 shadow-xs hover:border-purple-200'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#0F172A] hover:bg-purple-50/30 transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`w-7 h-7 rounded-lg text-[11px] font-black flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? 'bg-gradient-to-br from-[#7C3AED] to-[#4F46E5] text-white'
                              : 'bg-[#F3EEFF] text-[#6D28D9]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{faq.question}</span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 transition-transform duration-200 shrink-0 ${
                          isOpen ? 'rotate-180 text-[#6D28D9]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pl-16 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Closing CTA Banner */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="relative overflow-hidden rounded-[32px] p-8 sm:p-14 text-center text-white space-y-5 shadow-[0_28px_70px_-15px_rgba(79,70,229,0.45)]"
            style={{
              background:
                'radial-gradient(at 0% 100%, rgb(129, 34, 232) 0%, transparent 48%), linear-gradient(108deg, rgb(78, 43, 224) 0%, rgb(63, 73, 235) 55%, rgb(14, 165, 233) 100%)',
            }}
          >
            <svg
              viewBox="0 0 800 120"
              preserveAspectRatio="none"
              className="absolute bottom-0 left-0 w-full h-20 opacity-20 pointer-events-none"
              aria-hidden="true"
            >
              <path d="M0,70 C220,10 520,115 800,35 L800,120 L0,120 Z" fill="#ffffff" />
            </svg>

            <div className="relative z-10 space-y-5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-[11px] font-black tracking-[0.16em] text-[#9AE6FF] uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>LET&apos;S START WITH YOUR BUSINESS</span>
              </div>
              <h2 className="text-3xl sm:text-[42px] font-extrabold tracking-tight leading-tight max-w-2xl mx-auto">
                Put {cms.branding?.brandName || 'Webin10'} Business OS to work for your growth today.
              </h2>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href={cms.hero?.primaryCtaLink || '/register'}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0F172A] hover:bg-sky-50 font-extrabold text-sm shadow-lg transition-all hover:-translate-y-0.5"
                >
                  <span>{cms.hero?.primaryCtaText || 'Start 14-Day Free Trial'}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#6D28D9]" />
                </Link>
                <Link
                  href={cms.hero?.secondaryCtaLink || '/login'}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-sm transition-all"
                >
                  <span>{cms.hero?.secondaryCtaText || 'Sign In'}</span>
                </Link>
              </div>
              <p className="text-xs text-white/90 flex items-center justify-center gap-1.5 pt-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                <span>Instant onboarding wizard &amp; guided setup for Indian businesses.</span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function FooterSection({ cms }: { cms: LandingCmsData }) {
  const brandName = cms.branding?.brandName || 'Webin10';

  return (
    <footer className="bg-[#0F172A] text-slate-300 pt-16 pb-10 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#7C3AED] via-[#4F46E5] to-[#0EA5E9]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Brand */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5 text-white">
              {cms.branding?.footerLogoUrl || cms.branding?.logoUrl ? (
                <img
                  src={cms.branding.footerLogoUrl || cms.branding.logoUrl}
                  alt={brandName}
                  className="h-9 w-auto rounded-xl bg-white p-1"
                />
              ) : (
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7C3AED] to-[#0EA5E9] text-white font-black text-lg flex items-center justify-center">
                  {brandName.charAt(0).toUpperCase()}
                </div>
              )}
              <span className="text-xl font-extrabold tracking-tight">{brandName}</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400 max-w-sm">
              India&apos;s smart cloud Business Operating System for Gyms, Coaching Academies, Salons, Pharmacies &amp; Retail Stores.
            </p>
            <Link
              href={cms.hero?.primaryCtaLink || '/register'}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-[#0F172A] hover:bg-sky-50 font-bold text-xs transition-all"
            >
              <span>Start Free Trial</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#6D28D9]" />
            </Link>
          </div>

          {/* Col 2: Company Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Platform</h4>
            <ul className="space-y-2 text-xs">
              {(cms.footer?.companyLinks || []).map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Capabilities Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Modules &amp; Suite</h4>
            <ul className="space-y-2 text-xs">
              {(cms.footer?.serviceLinks || []).map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Us */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Contact Us</h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>{cms.footer?.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <a href={`tel:${(cms.footer?.phone || '').replace(/\s+/g, '')}`} className="hover:text-white">
                  {cms.footer?.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a href={`mailto:${cms.footer?.email}`} className="hover:text-white">
                  {cms.footer?.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <span>{cms.footer?.copyright}</span>
          <div className="flex items-center gap-5">
            <Link href="/register" className="hover:text-white">
              Free Trial
            </Link>
            <Link href="/login" className="hover:text-white">
              Business Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function FloatingTrialBar({ cms }: { cms: LandingCmsData }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="hidden sm:block fixed bottom-4 right-4 z-40 max-w-xs w-[calc(100%-2rem)] rounded-2xl overflow-hidden shadow-2xl border border-indigo-200/80 bg-white">
      <div
        className="px-3.5 py-2 text-white flex items-center justify-between text-[11px] font-bold"
        style={{ background: 'linear-gradient(90deg, #6D28D9 0%, #4F46E5 100%)' }}
      >
        <div className="flex items-center gap-1.5">
          <span className="px-1.5 py-0.5 rounded bg-white text-[#6D28D9] text-[9px] font-black">FREE</span>
          <span>14-Day All-Access Trial</span>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Close promo"
          className="text-white/80 hover:text-white cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="p-3 bg-gradient-to-r from-purple-50/70 to-emerald-50/60 flex items-center justify-between gap-2">
        <div className="text-[11px] font-bold text-[#0F172A] leading-tight">
          Set up your Business OS in 2 mins
        </div>
        <Link
          href={cms.hero?.primaryCtaLink || '/register'}
          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-[11px] font-extrabold shrink-0 shadow-xs transition-colors"
        >
          <Sparkles className="w-3 h-3" />
          <span>Start Now</span>
        </Link>
      </div>
    </div>
  );
}
