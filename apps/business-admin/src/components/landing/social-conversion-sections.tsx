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
} from 'lucide-react';
import { LandingCmsData, TeamMemberItem } from './types';

export function IndustriesSection({ cms }: { cms: LandingCmsData }) {
  const industries = cms.industries?.items || [];

  return (
    <section
      id="industries"
      className="py-16 sm:py-24"
      style={{
        background:
          'linear-gradient(120deg, rgb(247, 245, 255) 0%, rgb(244, 248, 255) 52%, rgb(239, 250, 248) 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <p className="text-[11px] font-black tracking-[0.16em] text-[#3B5BFF] uppercase">
            {cms.industries?.subTitle || 'BUILT FOR BUSINESSES LIKE YOURS'}
          </p>
          <h2 className="text-3xl sm:text-[42px] font-bold text-[#17223B] tracking-tight leading-tight">
            {cms.industries?.title || 'One Platform. Tailored To Every Indian Trade.'}
          </h2>
          {cms.industries?.description && (
            <p className="text-sm sm:text-base text-slate-600">{cms.industries.description}</p>
          )}
        </div>

        {/* Grexa-Style 3-Column Business Cards Grid + Blue Final Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind, idx) => {
            const targetHref =
              !ind.ctaLink || ind.ctaLink.startsWith('/register?category=')
                ? `/for/${ind.slug}`
                : ind.ctaLink;
            return (
              <Link
                key={ind.slug || idx}
                href={targetHref}
                className="group bg-white/95 rounded-[22px] border border-slate-200/80 p-6 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between gap-5"
              >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="relative w-14 h-14 rounded-2xl bg-sky-50 border border-sky-100 overflow-hidden flex items-center justify-center shrink-0">
                    {ind.image ? (
                      <img
                        src={ind.image}
                        alt={ind.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    ) : (
                      <Briefcase className="w-6 h-6 text-[#3B5BFF]" />
                    )}
                  </div>
                  {ind.badge && (
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-indigo-50 text-[#3B5BFF] border border-indigo-100">
                      {ind.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-extrabold text-[#17223B] group-hover:text-[#3B5BFF] transition-colors flex items-center justify-between">
                    <span>{ind.name}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-600 mt-1.5 leading-relaxed">
                    {ind.tagline}
                  </p>
                </div>
              </div>

              {/* Active Modules Chips */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                {(ind.modules || []).map((mod, mIdx) => (
                  <span
                    key={mIdx}
                    className="px-2.5 py-1 rounded-lg bg-slate-100/90 text-slate-700 text-[10px] font-bold"
                  >
                    {mod}
                  </span>
                ))}
              </div>
            </Link>
            );
          })}
        </div>

        {/* Highlighted Final Card Banner */}
        <div className="rounded-[24px] bg-[#3B5BFF] text-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-indigo-600/20">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-extrabold">
              And many more local businesses like yours.
            </h3>
            <p className="text-xs sm:text-sm text-indigo-100">
              Turn optional modules ON or OFF anytime inside Feature Modules after signing up.
            </p>
          </div>
          <Link
            href={cms.hero?.primaryCtaLink || '/register'}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#17223B] hover:bg-sky-50 font-extrabold text-xs shrink-0 shadow-md transition-all"
          >
            <span>Start 14-Day Free Trial</span>
            <ArrowUpRight className="w-4 h-4 text-[#3B5BFF]" />
          </Link>
        </div>
      </div>
    </section>
  );
}

const TEAM_CARD_THEMES = [
  {
    banner: 'from-[#4E2BE0] via-[#3B5BFF] to-[#0EA5E9]',
    ring: 'ring-[#3B5BFF]/20 group-hover:ring-[#3B5BFF]/50',
    pill: 'bg-indigo-50 text-[#3B5BFF] border-indigo-200/80',
    avatarBg: 'from-[#4E2BE0] to-[#00C2FF]',
    glow: 'hover:shadow-indigo-900/10',
  },
  {
    banner: 'from-[#059669] via-[#0C7A57] to-[#14B8A6]',
    ring: 'ring-emerald-500/20 group-hover:ring-emerald-500/50',
    pill: 'bg-emerald-50 text-[#0C7A57] border-emerald-200/80',
    avatarBg: 'from-[#059669] to-[#14B8A6]',
    glow: 'hover:shadow-emerald-900/10',
  },
  {
    banner: 'from-[#6D28D9] via-[#7C3AED] to-[#EC4899]',
    ring: 'ring-purple-500/20 group-hover:ring-purple-500/50',
    pill: 'bg-purple-50 text-[#6D28D9] border-purple-200/80',
    avatarBg: 'from-[#6D28D9] to-[#EC4899]',
    glow: 'hover:shadow-purple-900/10',
  },
];

function TeamMemberCard({ member, index }: { member: TeamMemberItem; index: number }) {
  const [imgError, setImgError] = useState(false);
  const theme = TEAM_CARD_THEMES[index % TEAM_CARD_THEMES.length];
  const initials = (member.name || 'W')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

  return (
    <article
      className={`group relative rounded-[28px] bg-white border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-2xl ${theme.glow} hover:-translate-y-1.5 transition-all duration-300 flex flex-col`}
    >
      {/* Decorative Gradient Top Banner */}
      <div className={`h-24 bg-gradient-to-r ${theme.banner} relative overflow-hidden`}>
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, #ffffff 1.5px, transparent 1.5px)',
            backgroundSize: '18px 18px',
          }}
        />
        <div className="absolute top-3.5 right-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-white text-[10px] font-bold">
          <ShieldCheck className="w-3 h-3 text-emerald-200" />
          <span>Leadership</span>
        </div>
      </div>

      {/* Overlapping Framed Portrait */}
      <div className="relative z-10 px-6 sm:px-7 pb-6 sm:pb-7 -mt-12 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-4">
          <div className="flex items-end justify-between gap-3">
            <div
              className={`w-24 h-24 rounded-[22px] bg-white p-1 shadow-lg ring-4 ${theme.ring} transition-all duration-300 shrink-0`}
            >
              {member.photo && !imgError ? (
                <img
                  src={member.photo}
                  alt={member.name}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top rounded-[18px]"
                />
              ) : (
                <div
                  className={`w-full h-full rounded-[18px] bg-gradient-to-br ${theme.avatarBg} text-white flex items-center justify-center text-2xl font-black tracking-tight`}
                >
                  {initials || 'W'}
                </div>
              )}
            </div>

            {member.socialLink && (
              <a
                href={member.socialLink}
                target="_blank"
                rel="noreferrer"
                aria-label={`${member.name} Profile`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 hover:bg-[#17223B] text-slate-700 hover:text-white border border-slate-200/80 text-[11px] font-bold transition-all shadow-2xs"
              >
                <span>Connect</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>

          <div className="space-y-2">
            <div>
              <h3 className="text-xl font-extrabold text-[#17223B] tracking-tight group-hover:text-[#3B5BFF] transition-colors">
                {member.name}
              </h3>
              <span
                className={`inline-block mt-1.5 px-3 py-1 rounded-full text-[11px] font-bold border ${theme.pill}`}
              >
                {member.role}
              </span>
            </div>

            {member.bio && (
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed pt-1">
                {member.bio}
              </p>
            )}
          </div>
        </div>

        {/* Subtle Bottom Accent Bar */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400">
          <span>Webin10 Core Team</span>
          <span className="text-emerald-600 font-bold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Active Builder
          </span>
        </div>
      </div>
    </article>
  );
}

export function TeamSection({ cms }: { cms: LandingCmsData }) {
  const members = cms.team?.members || [];
  if (members.length === 0) return null;

  return (
    <section id="team" className="py-16 sm:py-24 bg-white relative overflow-hidden">
      {/* Subtle Ambient Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-48 bg-gradient-to-r from-indigo-50/70 via-sky-50/60 to-emerald-50/70 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-[11px] font-black tracking-[0.14em] text-[#3B5BFF] uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{cms.team?.subTitle || 'EXPERT LEADERSHIP'}</span>
          </div>
          <h2 className="text-3xl sm:text-[42px] font-bold text-[#17223B] tracking-tight leading-tight">
            {cms.team?.title || 'Meet The Team Driving Webin10'}
          </h2>
          {cms.team?.description && (
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              {cms.team.description}
            </p>
          )}
        </div>

        <div
          className={`grid gap-7 ${
            members.length === 1
              ? 'max-w-md mx-auto grid-cols-1'
              : members.length === 2
              ? 'max-w-4xl mx-auto grid-cols-1 md:grid-cols-2'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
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

export function TestimonialsSection({ cms }: { cms: LandingCmsData }) {
  const reviews = cms.testimonials?.items || [];
  if (reviews.length === 0) return null;

  return (
    <section
      id="testimonials"
      className="py-16 sm:py-24 border-y border-slate-100"
      style={{
        background:
          'linear-gradient(120deg, rgb(247, 245, 255) 0%, rgb(244, 248, 255) 52%, rgb(239, 250, 248) 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <p className="text-[11px] font-black tracking-[0.16em] text-[#3B5BFF] uppercase">
            {cms.testimonials?.subTitle || 'OWNER VOICES'}
          </p>
          <h2 className="text-3xl sm:text-[42px] font-bold text-[#17223B] tracking-tight">
            {cms.testimonials?.title || 'Loved By 500+ Indian Business Leaders'}
          </h2>
        </div>

        <div
          className={`grid gap-6 ${
            reviews.length === 1
              ? 'max-w-md mx-auto grid-cols-1'
              : reviews.length === 2
              ? 'max-w-4xl mx-auto grid-cols-1 md:grid-cols-2'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="rounded-[24px] bg-white/95 border border-slate-200/80 p-6 sm:p-7 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(5, Math.max(1, rev.rating || 5)) }).map((_, sIdx) => (
                    <Star key={sIdx} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed font-medium">{rev.quote}</p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-11 h-11 rounded-full bg-indigo-100 text-[#3B5BFF] font-bold text-sm flex items-center justify-center overflow-hidden shrink-0">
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
                <div className="min-w-0">
                  <div className="text-sm font-extrabold text-[#17223B] truncate">{rev.name}</div>
                  <div className="text-xs text-slate-500 truncate">{rev.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PricingSection({ cms }: { cms: LandingCmsData }) {
  const plans = cms.pricing?.plans || [];

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <p className="text-[11px] font-black tracking-[0.16em] text-[#3B5BFF] uppercase">
            {cms.pricing?.subTitle || 'PRICING PLANS'}
          </p>
          <h2 className="text-3xl sm:text-[42px] font-bold text-[#17223B] tracking-tight">
            {cms.pricing?.title || 'Start Free. Upgrade As You Scale.'}
          </h2>
          <p className="text-sm text-slate-600">{cms.pricing?.note}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-[28px] p-7 sm:p-8 border flex flex-col justify-between transition-all ${
                plan.highlighted
                  ? 'bg-[#17223B] text-white border-[#3B5BFF] shadow-2xl shadow-indigo-900/20 lg:-translate-y-2'
                  : 'bg-[#FCFCFE] text-[#17223B] border-[#E1E5EE] hover:shadow-lg'
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-extrabold">{plan.name}</h3>
                  {plan.badge && (
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        plan.highlighted
                          ? 'bg-[#3B5BFF] text-white'
                          : 'bg-indigo-50 text-[#3B5BFF]'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  )}
                </div>

                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-black tracking-tight">{plan.price}</span>
                    <span className={`text-xs font-medium ${plan.highlighted ? 'text-slate-300' : 'text-slate-500'}`}>
                      {plan.period}
                    </span>
                  </div>
                  <p className={`text-xs mt-2 leading-relaxed ${plan.highlighted ? 'text-slate-300' : 'text-slate-600'}`}>
                    {plan.description}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-current/10">
                  {(plan.features || []).map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs font-semibold">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          plan.highlighted ? 'text-cyan-400' : 'text-emerald-600'
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-7">
                <Link
                  href={plan.ctaLink || '/register'}
                  className={`w-full py-3.5 rounded-full text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-all ${
                    plan.highlighted
                      ? 'bg-white text-[#17223B] hover:bg-sky-50'
                      : 'bg-[#3B5BFF] hover:bg-[#2E4BE0] text-white'
                  }`}
                >
                  <span>{plan.ctaText || 'Start 14-Day Free Trial'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqAndClosingSection({ cms }: { cms: LandingCmsData }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const faqs = cms.faqs?.items || [];

  return (
    <>
      {faqs.length > 0 && (
        <section
          id="faqs"
          className="py-16 sm:py-24"
          style={{
            background:
              'linear-gradient(120deg, rgb(247, 245, 255) 0%, rgb(244, 248, 255) 52%, rgb(239, 250, 248) 100%)',
          }}
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center space-y-2.5">
              <p className="text-[11px] font-black tracking-[0.16em] text-[#3B5BFF] uppercase">
                {cms.faqs?.subTitle || 'YOUR QUESTIONS, ANSWERED'}
              </p>
              <h2 className="text-3xl sm:text-[42px] font-bold text-[#17223B] tracking-tight">
                {cms.faqs?.title || 'Everything You Need To Know'}
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-2xs transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#17223B] hover:bg-slate-50/70 transition-colors cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 transition-transform duration-200 shrink-0 ${
                          isOpen ? 'rotate-180 text-[#3B5BFF]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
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

      {/* Closing CTA Banner (Grexa-style) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-[32px] p-8 sm:p-14 text-center text-white space-y-5 shadow-2xl"
            style={{
              background:
                'radial-gradient(at 0% 100%, rgb(129, 34, 232) 0%, transparent 48%), linear-gradient(108deg, rgb(78, 43, 224) 0%, rgb(63, 73, 235) 55%, rgb(16, 173, 224) 100%)',
            }}
          >
            <p className="text-[11px] font-black tracking-[0.16em] text-[#9AE6FF] uppercase">
              LET&apos;S START WITH YOUR BUSINESS
            </p>
            <h2 className="text-3xl sm:text-[42px] font-bold tracking-tight leading-tight max-w-2xl mx-auto">
              Put {cms.branding?.brandName || 'Webin10'} Business OS to work for your growth today.
            </h2>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href={cms.hero?.primaryCtaLink || '/register'}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#17223B] hover:bg-sky-50 font-extrabold text-sm shadow-lg transition-all"
              >
                <span>{cms.hero?.primaryCtaText || 'Start 14-Day Free Trial'}</span>
                <ArrowUpRight className="w-4 h-4 text-[#3B5BFF]" />
              </Link>
              <Link
                href={cms.hero?.secondaryCtaLink || '/login'}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-sm transition-all"
              >
                <span>{cms.hero?.secondaryCtaText || 'Sign In'}</span>
              </Link>
            </div>
            <p className="text-xs text-white/85 flex items-center justify-center gap-1.5 pt-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-300" />
              <span>Instant onboarding wizard &amp; guided setup for Indian businesses.</span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function FooterSection({ cms }: { cms: LandingCmsData }) {
  const brandName = cms.branding?.brandName || 'Webin10';

  return (
    <footer className="bg-[#171D32] text-slate-300 pt-16 pb-10">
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
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#3B5BFF] to-[#00C2FF] text-white font-black text-lg flex items-center justify-center">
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
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-[#17223B] hover:bg-sky-50 font-bold text-xs transition-all"
            >
              <span>Start Free Trial</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#3B5BFF]" />
            </Link>
          </div>

          {/* Col 2: Company Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">Platform</h4>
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
            <h4 className="text-xs font-black uppercase tracking-wider text-white">Modules &amp; Suite</h4>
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
            <h4 className="text-xs font-black uppercase tracking-wider text-white">Contact Us</h4>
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
    <div className="fixed bottom-4 right-4 z-40 max-w-xs w-[calc(100%-2rem)] rounded-2xl overflow-hidden shadow-2xl border border-indigo-200/80 bg-white">
      <div
        className="px-3.5 py-2 text-white flex items-center justify-between text-[11px] font-bold"
        style={{ background: 'linear-gradient(90deg, #5B35D5 0%, #9333EA 100%)' }}
      >
        <div className="flex items-center gap-1.5">
          <span className="px-1.5 py-0.5 rounded bg-white text-[#5B35D5] text-[9px] font-black">FREE</span>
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
      <div className="p-3 bg-gradient-to-r from-indigo-50/70 to-emerald-50/60 flex items-center justify-between gap-2">
        <div className="text-[11px] font-bold text-[#17223B] leading-tight">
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
