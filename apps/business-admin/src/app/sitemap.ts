import type { MetadataRoute } from 'next';
import { fetchLandingCmsServer, resolveSiteUrl } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cms = await fetchLandingCmsServer();
  const siteUrl = resolveSiteUrl(cms);
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${siteUrl}/register`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/login`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  const industrySlugs = (cms?.industries?.items || [])
    .map((item) => item.slug)
    .filter(Boolean);

  const uniqueSlugs = Array.from(new Set(industrySlugs));
  const verticalRoutes: MetadataRoute.Sitemap = uniqueSlugs.map((slug) => ({
    url: `${siteUrl}/for/${slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [...staticRoutes, ...verticalRoutes];
}
