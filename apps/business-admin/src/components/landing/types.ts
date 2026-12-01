export interface HeroPillar {
  id?: string;
  title: string;
  subtitle: string;
  badge?: string;
  targetSection?: string;
  tone?: 'blue' | 'emerald' | 'purple' | 'amber';
  icon?: string;
}

export interface MetricItem {
  value: string;
  label: string;
  subLabel?: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  badge?: string;
}

export interface ServiceShowcaseItem {
  id?: string;
  eyebrow?: string;
  title: string;
  headline?: string;
  description: string;
  bulletPoints: string[];
  icon?: string;
  tone?: 'emerald' | 'blue' | 'purple' | 'amber';
  mockupType?: 'whatsapp' | 'billing' | 'attendance' | 'operations';
  ctaText?: string;
  ctaLink?: string;
}

export interface IndustryItem {
  slug: string;
  name: string;
  tagline: string;
  modules: string[];
  badge?: string;
  image?: string;
  ctaLink?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TeamMemberItem {
  name: string;
  role: string;
  bio?: string;
  photo?: string;
  linkedin?: string;
  instagram?: string;
  facebook?: string;
  twitter?: string;
  portfolio?: string;
  socialLink?: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar?: string;
  brandLogo?: string;
}

export interface PricingPlanItem {
  name: string;
  tier: string;
  price: string;
  period: string;
  badge?: string;
  description: string;
  features: string[];
  ctaText: string;
  ctaLink: string;
  highlighted?: boolean;
}

export interface LandingSeoConfig {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string;
  canonicalBaseUrl?: string;
  ogImageUrl?: string;
  googleVerificationCode?: string;
  twitterHandle?: string;
  locale?: string;
}

export interface LandingCmsData {
  branding: {
    brandName?: string;
    logoUrl?: string;
    footerLogoUrl?: string;
    faviconUrl?: string;
  };
  seo?: LandingSeoConfig;
  hero: {
    badge: string;
    gradientText: string;
    osLabel: string;
    trustBadgeText?: string;
    description: string;
    primaryCtaText: string;
    primaryCtaLink: string;
    secondaryCtaText: string;
    secondaryCtaLink: string;
    noticeBannerText?: string;
    heroImage?: string;
    pillars?: HeroPillar[];
  };
  metrics: MetricItem[];
  features: {
    subTitle: string;
    title: string;
    items: FeatureItem[];
  };
  about: {
    subTitle: string;
    title: string;
    description: string;
    bullet1: string;
    bullet2: string;
    ctaText: string;
    ctaLink: string;
    image?: string;
  };
  services: {
    subTitle: string;
    title: string;
    description?: string;
    items: ServiceShowcaseItem[];
  };
  whyChoose: {
    subTitle: string;
    title: string;
    description: string;
    image?: string;
    stats: Array<{
      value: string;
      label: string;
      businessType?: string;
      pillarTag?: string;
    }>;
  };
  industries?: {
    subTitle: string;
    title: string;
    description?: string;
    items: IndustryItem[];
  };
  faqs?: {
    subTitle: string;
    title: string;
    items: FaqItem[];
  };
  team?: {
    subTitle: string;
    title: string;
    description?: string;
    members: TeamMemberItem[];
  };
  testimonials: {
    subTitle: string;
    title: string;
    items: TestimonialItem[];
  };
  pricing: {
    subTitle: string;
    title: string;
    note: string;
    plans: PricingPlanItem[];
  };
  footer: {
    address: string;
    phone: string;
    email: string;
    copyright: string;
    companyLinks: Array<{ label: string; href: string }>;
    serviceLinks: Array<{ label: string; href: string }>;
  };
}
