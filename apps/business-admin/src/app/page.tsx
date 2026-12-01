import React from 'react';
import type { Metadata } from 'next';
import { LandingPageView } from '@/components/landing/landing-page-view';
import {
  fetchLandingCmsServer,
  resolveSiteUrl,
  buildHomeStructuredData,
} from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const cms = await fetchLandingCmsServer();
  const siteUrl = resolveSiteUrl(cms);
  const seo = cms?.seo;
  const brandName = cms?.branding?.brandName || 'Webin10';

  const title =
    seo?.metaTitle ||
    `${brandName} — Best Business Management Software for Indian Gyms, Coaching, Salons, Pharmacies & Retail`;
  const description =
    seo?.metaDescription ||
    cms?.hero?.description ||
    'Run your Indian business on autopilot: WhatsApp fee reminders, 100% GST invoicing, Udhar Khata, QR attendance check-in, and multi-branch operations.';

  const keywords = (seo?.keywords ||
    'gym management software india, coaching institute management software, salon booking software, pharmacy billing software, udhar khata app, whatsapp fee reminder, gst billing software india')
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean);

  const ogImage = seo?.ogImageUrl?.trim() || `${siteUrl}/opengraph-image`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      absolute: title,
    },
    description,
    keywords,
    alternates: {
      canonical: siteUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      type: 'website',
      locale: seo?.locale || 'en_IN',
      url: siteUrl,
      siteName: `${brandName} Business OS`,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(seo?.twitterHandle ? { site: seo.twitterHandle } : {}),
      images: [ogImage],
    },
    ...(seo?.googleVerificationCode
      ? {
          verification: {
            google: seo.googleVerificationCode,
          },
        }
      : {}),
  };
}

export default async function PublicLandingPage() {
  const initialCms = await fetchLandingCmsServer();
  const siteUrl = resolveSiteUrl(initialCms);
  const structuredData = buildHomeStructuredData(initialCms, siteUrl);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <LandingPageView initialCms={initialCms} />
    </>
  );
}
