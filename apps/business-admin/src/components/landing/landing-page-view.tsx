'use client';

import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { getApiBaseUrl } from '@/lib/api';
import { LandingCmsData } from './types';
import { LandingNavbar, HeroSection, TrustAndMetricsSection } from './navbar-hero';
import {
  CapabilitiesSection,
  PillarsShowcaseSection,
  AboutAndImpactSection,
} from './showcase-sections';
import {
  IndustriesSection,
  TeamSection,
  TestimonialsSection,
  PricingSection,
  FaqAndClosingSection,
  FooterSection,
  FloatingTrialBar,
} from './social-conversion-sections';

export function LandingPageView({ initialCms }: { initialCms: LandingCmsData | null }) {
  const [cms, setCms] = useState<LandingCmsData | null>(initialCms);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const applyContent = (json: any) => {
      const content = json?.data?.content || json?.content;
      if (!content) return false;
      setCms(content);
      setError(null);
      if (content.branding?.faviconUrl) {
        const link =
          document.querySelector<HTMLLinkElement>('link[rel="icon"]') ||
          document.createElement('link');
        link.rel = 'icon';
        link.href = content.branding.faviconUrl;
        document.head.appendChild(link);
      }
      return true;
    };

    const primaryEndpoint = `${getApiBaseUrl()}/public/cms/landing`;
    fetch(primaryEndpoint, { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`${primaryEndpoint} returned HTTP ${res.status}`);
        }
        return res.json();
      })
      .then((json) => {
        if (!applyContent(json)) throw new Error('Empty CMS response');
      })
      .catch((primaryErr) => {
        // Fallback to same-origin Next.js proxy route (eliminates CORS / external DNS issues)
        return fetch('/api/cms/landing', { cache: 'no-store' })
          .then(async (res) => {
            const json = await res.json().catch(() => null);
            if (!res.ok) {
              throw new Error(json?.error || `Proxy HTTP ${res.status} (${primaryErr.message})`);
            }
            return json;
          })
          .then((json) => {
            if (!applyContent(json)) throw new Error('Empty CMS response');
          })
          .catch((fallbackErr) => {
            if (!initialCms) {
              setError(fallbackErr.message || 'Unable to connect to CMS service');
            }
          });
      });
  }, [initialCms]);

  if (!cms) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 gap-4 text-center">
        <Loader2 className={`w-8 h-8 text-cyan-400 ${error ? '' : 'animate-spin'}`} />
        <p className="text-sm font-semibold text-slate-300 max-w-lg break-words">
          {error ? `Failed to load Webin10 CMS: ${error}` : 'Loading Webin10 Business OS...'}
        </p>
        {error && (
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-full bg-white text-slate-950 text-xs font-bold hover:bg-sky-50 transition-colors cursor-pointer"
          >
            Retry
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#17223B] scroll-smooth">
      <LandingNavbar cms={cms} />
      <main>
        <HeroSection cms={cms} />
        <TrustAndMetricsSection cms={cms} />
        <CapabilitiesSection cms={cms} />
        <PillarsShowcaseSection cms={cms} />
        <AboutAndImpactSection cms={cms} />
        <IndustriesSection cms={cms} />
        <TeamSection cms={cms} />
        <TestimonialsSection cms={cms} />
        <PricingSection cms={cms} />
        <FaqAndClosingSection cms={cms} />
      </main>
      <FooterSection cms={cms} />
      <FloatingTrialBar cms={cms} />
    </div>
  );
}
