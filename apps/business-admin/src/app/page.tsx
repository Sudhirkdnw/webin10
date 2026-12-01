import React from 'react';
import type { Metadata } from 'next';
import { LandingPageView } from '@/components/landing/landing-page-view';
import { LandingCmsData } from '@/components/landing/types';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Webin10 — Smart Business OS for Indian Gyms, Coaching, Salons, Pharmacies & Retail',
  description:
    'Run your Indian business on autopilot: WhatsApp fee reminders, 100% GST invoicing, Udhar Khata, QR attendance check-in, and multi-branch operations.',
};

async function fetchServerCms(): Promise<LandingCmsData | null> {
  const apiUrl =
    process.env.API_INTERNAL_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    'http://127.0.0.1:4000/api/v1';

  try {
    const res = await fetch(`${apiUrl}/public/cms/landing`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data?.content || json?.content || null;
  } catch {
    return null;
  }
}

export default async function PublicLandingPage() {
  const initialCms = await fetchServerCms();
  return <LandingPageView initialCms={initialCms} />;
}
