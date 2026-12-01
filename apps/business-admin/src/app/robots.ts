import type { MetadataRoute } from 'next';
import { fetchLandingCmsServer, resolveSiteUrl } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const cms = await fetchLandingCmsServer();
  const siteUrl = resolveSiteUrl(cms);

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/for/', '/register', '/login'],
        disallow: [
          '/dashboard',
          '/customers',
          '/students',
          '/billing',
          '/whatsapp',
          '/email',
          '/settings',
          '/onboarding',
          '/modules',
          '/team',
          '/attendance',
          '/batches',
          '/appointments',
          '/inventory',
          '/procurement',
          '/catalogue',
          '/workforce',
          '/refills',
          '/khata',
          '/expenses',
          '/reconciliation',
          '/api/',
        ],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
