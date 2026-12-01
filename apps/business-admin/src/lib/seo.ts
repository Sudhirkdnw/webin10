import { LandingCmsData, IndustryItem } from '@/components/landing/types';

export async function fetchLandingCmsServer(): Promise<LandingCmsData | null> {
  const candidates = [
    process.env.API_INTERNAL_URL,
    'http://127.0.0.1:4000/api/v1',
    process.env.NEXT_PUBLIC_API_URL,
  ].filter(Boolean) as string[];

  for (const base of candidates) {
    try {
      const cleanBase = base.replace(/\/+$/, '');
      const res = await fetch(`${cleanBase}/public/cms/landing`, {
        cache: 'no-store',
      });
      if (res.ok) {
        const json = await res.json();
        const content = json?.data?.content || json?.content || null;
        if (content) return content;
      }
    } catch {
      // Fallback to next endpoint candidate
    }
  }

  return null;
}

export function resolveSiteUrl(cms?: LandingCmsData | null): string {
  const raw =
    cms?.seo?.canonicalBaseUrl?.trim() ||
    process.env.NEXT_PUBLIC_APP_URL?.trim() ||
    process.env.APP_URL?.trim() ||
    'https://webin10.in';

  return raw.replace(/\/+$/, '');
}

function parseInrPrice(priceStr: string): string {
  const numeric = (priceStr || '').replace(/[^0-9.]/g, '');
  return numeric || '499';
}

export function buildHomeStructuredData(cms: LandingCmsData | null, siteUrl: string) {
  const brandName = cms?.branding?.brandName || 'Webin10';
  const description =
    cms?.seo?.metaDescription ||
    cms?.hero?.description ||
    'All-in-one Indian Business OS for gyms, coaching institutes, salons, pharmacies & retail stores.';

  const plans = cms?.pricing?.plans || [];
  const offers = plans.map((p) => ({
    '@type': 'Offer',
    name: p.name,
    description: p.description,
    price: parseInrPrice(p.price),
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
    url: `${siteUrl}${p.ctaLink || '/register'}`,
  }));

  const faqs = (cms?.faqs?.items || []).map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  }));

  const graph: Record<string, any>[] = [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: brandName,
      url: siteUrl,
      ...(cms?.branding?.logoUrl ? { logo: cms.branding.logoUrl } : {}),
      email: cms?.footer?.email || 'webin10.in@gmail.com',
      telephone: cms?.footer?.phone || '+91 7070799200',
      address: {
        '@type': 'PostalAddress',
        streetAddress: cms?.footer?.address || 'India',
        addressCountry: 'IN',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: `${brandName} Business OS`,
      description,
      inLanguage: 'en-IN',
      publisher: { '@id': `${siteUrl}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${siteUrl}/#software`,
      name: `${brandName} Business OS`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, Android, iOS',
      description,
      url: siteUrl,
      inLanguage: 'en-IN',
      provider: { '@id': `${siteUrl}/#organization` },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '500',
        bestRating: '5',
        worstRating: '1',
      },
      ...(offers.length > 0 ? { offers } : {}),
    },
  ];

  if (faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${siteUrl}/#faq`,
      mainEntity: faqs,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildVerticalStructuredData(
  cms: LandingCmsData | null,
  industry: IndustryItem,
  siteUrl: string,
) {
  const base = buildHomeStructuredData(cms, siteUrl);
  const pageUrl = `${siteUrl}/for/${industry.slug}`;

  base['@graph'].push({
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: cms?.branding?.brandName || 'Webin10',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: industry.name,
        item: pageUrl,
      },
    ],
  });

  return base;
}
