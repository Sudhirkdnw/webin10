'use client';

import React, { useId } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  icon: React.ReactNode;
  title: string;
  highlightTailWords?: number;
  description?: string;
}

/**
 * Shared centered section header matching the Webin10 pastel-pill + gradient underline style.
 */
export function SectionHeader({
  eyebrow,
  icon,
  title,
  highlightTailWords = 2,
  description,
}: SectionHeaderProps) {
  const uid = useId().replace(/:/g, '');
  const trimmed = (title || '').trim();
  const words = trimmed.split(/\s+/);
  const splitCount = Math.min(Math.max(1, highlightTailWords), Math.max(1, words.length - 1));
  const hasSplit = words.length > splitCount;
  const prefix = hasSplit ? words.slice(0, words.length - splitCount).join(' ') : '';
  const tail = hasSplit ? words.slice(words.length - splitCount).join(' ') : trimmed;

  return (
    <div className="text-center max-w-3xl mx-auto space-y-3.5">
      <div className="flex items-center justify-center gap-3">
        <span className="hidden sm:block h-px w-12 bg-gradient-to-r from-transparent to-purple-300" />
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F3EEFF] border border-[#DDD6FE] text-[11px] font-black tracking-[0.14em] text-[#6D28D9] uppercase">
          {icon}
          <span>{eyebrow}</span>
        </div>
        <span className="hidden sm:block h-px w-12 bg-gradient-to-l from-transparent to-purple-300" />
      </div>

      <h2 className="text-3xl sm:text-[44px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
        {prefix ? `${prefix} ` : ''}
        <span className="relative inline-block bg-gradient-to-r from-[#6D28D9] to-[#4F46E5] bg-clip-text text-transparent">
          {tail}
          <svg
            viewBox="0 0 220 14"
            fill="none"
            className="absolute -bottom-1.5 left-0 w-full h-3 pointer-events-none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M4 10C65 2 155 2 216 8"
              stroke={`url(#underline-${uid})`}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id={`underline-${uid}`} x1="0" y1="0" x2="220" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#7C3AED" />
                <stop offset="1" stopColor="#4F46E5" />
              </linearGradient>
            </defs>
          </svg>
        </span>
      </h2>

      {description && (
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

/**
 * Layered subtle pastel wave pinned to the bottom-right corner of feature cards.
 */
export function CardCornerWaves({
  primary,
  secondary,
}: {
  primary: string;
  secondary: string;
}) {
  return (
    <svg
      viewBox="0 0 320 90"
      preserveAspectRatio="none"
      className="absolute bottom-0 right-0 w-4/5 h-20 pointer-events-none"
      aria-hidden="true"
    >
      <path d="M40,90 C120,40 220,76 320,18 L320,90 Z" fill={primary} />
      <path d="M90,90 C170,56 245,84 320,42 L320,90 Z" fill={secondary} />
    </svg>
  );
}

/**
 * Full-bleed decorative bottom wave for pastel landing bands.
 */
export function SectionBottomWave() {
  return (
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
  );
}
