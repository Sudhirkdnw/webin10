import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import {
  fetchLandingCmsServer,
  resolveSiteUrl,
  buildVerticalStructuredData,
} from '@/lib/seo';
import { LandingNavbar } from '@/components/landing/navbar-hero';
import { InteractiveProductPreview } from '@/components/landing/interactive-previews';
import {
  PricingSection,
  FaqAndClosingSection,
  FooterSection,
} from '@/components/landing/social-conversion-sections';

export const dynamic = 'force-dynamic';

function pickPreviewType(slug: string): 'whatsapp' | 'billing' | 'attendance' | 'operations' {
  if (slug === 'gym' || slug === 'coaching' || slug === 'dance-academy') return 'attendance';
  if (slug === 'retail') return 'billing';
  if (slug === 'salon' || slug === 'pharmacy') return 'operations';
  return 'whatsapp';
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const cms = await fetchLandingCmsServer();
  const siteUrl = resolveSiteUrl(cms);
  const industry = cms?.industries?.items?.find((i) => i.slug === params.slug);

  if (!industry) {
    return {
      title: 'Business Solution Not Found',
      robots: { index: false, follow: false },
    };
  }

  const brandName = cms?.branding?.brandName || 'Webin10';
  const title = `${industry.name} Management Software India — ${industry.badge} | ${brandName}`;
  const description = `${industry.tagline} Built-in ${(industry.modules || []).join(', ')}. Automated WhatsApp reminders & 100% Indian GST billing.`;
  const pageUrl = `${siteUrl}/for/${industry.slug}`;
  const ogImage = cms?.seo?.ogImageUrl?.trim() || `${siteUrl}/opengraph-image`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      absolute: title,
    },
    description,
    keywords: [
      `${industry.name} software india`,
      `${industry.slug} management software`,
      `${industry.slug} crm whatsapp automation`,
      'gst billing software india',
      'qr attendance software',
      ...(industry.modules || []),
    ],
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: 'website',
      locale: cms?.seo?.locale || 'en_IN',
      url: pageUrl,
      siteName: `${brandName} Business OS`,
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function VerticalLandingPage({
  params,
}: {
  params: { slug: string };
}) {
  const cms = await fetchLandingCmsServer();
  if (!cms) notFound();

  const industry = cms.industries?.items?.find((i) => i.slug === params.slug);
  if (!industry) notFound();

  const siteUrl = resolveSiteUrl(cms);
  const structuredData = buildVerticalStructuredData(cms, industry, siteUrl);
  const previewType = pickPreviewType(industry.slug);
  const otherIndustries = (cms.industries?.items || []).filter((i) => i.slug !== industry.slug);

  return (
    <div className="min-h-screen bg-white text-[#17223B]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <LandingNavbar cms={cms} />

      <main>
        {/* Industry-Focused Hero */}
        <section
          className="text-white py-14 sm:py-20"
          style={{
            background:
              'radial-gradient(at 0% 100%, rgb(129, 34, 232) 0%, transparent 48%), linear-gradient(108deg, rgb(78, 43, 224) 0%, rgb(63, 73, 235) 52%, rgb(16, 173, 224) 100%)',
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-white/85 hover:text-white mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Business Solutions</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-[#9AE6FF]" />
                  <span>CRM Mode: {industry.badge || 'Specialized OS'}</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
                  Software Built For{' '}
                  <span className="text-[#9AE6FF]">{industry.name}</span>
                </h1>

                <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                  {industry.tagline}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {(industry.modules || []).map((mod, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 bg-white/15 backdrop-blur-xs border border-white/20 rounded-xl px-3.5 py-2.5 text-xs font-bold"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                      <span>{mod}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 flex flex-wrap gap-3">
                  <Link
                    href={`/register?category=${industry.slug}`}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#17223B] hover:bg-sky-50 font-extrabold text-sm shadow-xl transition-all"
                  >
                    <span>Start 14-Day Free Trial</span>
                    <ArrowUpRight className="w-4 h-4 text-[#3B5BFF]" />
                  </Link>
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-sm transition-all"
                  >
                    <span>Sign In</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <InteractiveProductPreview type={previewType} />
              </div>
            </div>
          </div>
        </section>

        {/* Cross-linking Other Business Categories (Internal Link Equity for SEO) */}
        {otherIndustries.length > 0 && (
          <section className="py-12 bg-slate-50 border-b border-slate-200/70">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
              <h2 className="text-sm font-black uppercase tracking-wider text-slate-500">
                Explore Other Supported Trades
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {otherIndustries.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/for/${item.slug}`}
                    className="px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-[#3B5BFF] hover:text-[#3B5BFF] text-xs font-bold text-[#17223B] transition-colors shadow-2xs"
                  >
                    {item.name} &rarr;
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <PricingSection cms={cms} />
        <FaqAndClosingSection cms={cms} />
      </main>

      <FooterSection cms={cms} />
    </div>
  );
}
