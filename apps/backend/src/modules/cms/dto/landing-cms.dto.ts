import { IsOptional, IsArray, IsObject } from 'class-validator';

export class UpdateLandingCmsDto {
  @IsOptional()
  @IsObject()
  branding?: {
    logoUrl?: string;
    footerLogoUrl?: string;
    faviconUrl?: string;
    brandName?: string;
    headerLogo?: string;
    footerLogo?: string;
    favicon?: string;
  };

  @IsObject()
  hero!: {
    badge: string;
    gradientText: string;
    osLabel: string;
    description: string;
    primaryCtaText: string;
    primaryCtaLink: string;
    secondaryCtaText: string;
    secondaryCtaLink: string;
    noticeBannerText?: string;
    heroImage?: string;
    trustBadgeText?: string;
    pillars?: Array<{
      id?: string;
      title: string;
      subtitle: string;
      badge?: string;
      targetSection?: string;
      tone?: 'blue' | 'emerald' | 'purple' | 'amber';
      icon?: string;
    }>;
  };

  @IsArray()
  metrics!: Array<{
    value: string;
    label: string;
    subLabel?: string;
    categoryTag?: string;
  }>;

  @IsObject()
  features!: {
    subTitle: string;
    title: string;
    items: Array<{
      title: string;
      description: string;
      badge?: string;
    }>;
  };

  @IsObject()
  about!: {
    subTitle: string;
    title: string;
    description: string;
    bullet1: string;
    bullet2: string;
    ctaText: string;
    ctaLink: string;
    image?: string;
  };

  @IsObject()
  services!: {
    subTitle: string;
    title: string;
    description?: string;
    items: Array<{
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
    }>;
  };

  @IsObject()
  whyChoose!: {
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

  @IsOptional()
  @IsObject()
  industries?: {
    subTitle: string;
    title: string;
    description?: string;
    items: Array<{
      slug: string;
      name: string;
      tagline: string;
      modules: string[];
      badge?: string;
      image?: string;
      ctaLink?: string;
    }>;
  };

  @IsOptional()
  @IsObject()
  faqs?: {
    subTitle: string;
    title: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };

  @IsOptional()
  @IsObject()
  team?: {
    subTitle: string;
    title: string;
    description?: string;
    members?: Array<{
      name: string;
      role: string;
      photo?: string;
      bio?: string;
      linkedin?: string;
      instagram?: string;
      facebook?: string;
      twitter?: string;
      portfolio?: string;
      socialLink?: string;
    }>;
    items?: Array<{
      name: string;
      role: string;
      photo?: string;
      bio?: string;
      linkedin?: string;
      instagram?: string;
      facebook?: string;
      twitter?: string;
      portfolio?: string;
      socialLink?: string;
    }>;
  };

  @IsObject()
  testimonials!: {
    subTitle: string;
    title: string;
    items: Array<{
      name: string;
      role: string;
      quote: string;
      rating: number;
      avatar?: string;
      brandLogo?: string;
    }>;
  };

  @IsObject()
  pricing!: {
    subTitle: string;
    title: string;
    note: string;
    plans: Array<{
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
    }>;
  };

  @IsOptional()
  @IsObject()
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string;
    canonicalBaseUrl?: string;
    ogImageUrl?: string;
    googleVerificationCode?: string;
    twitterHandle?: string;
    locale?: string;
  };

  @IsObject()
  footer!: {
    address: string;
    phone: string;
    email: string;
    copyright: string;
    companyLinks: Array<{ label: string; href: string }>;
    serviceLinks: Array<{ label: string; href: string }>;
  };
}
