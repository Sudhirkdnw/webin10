import { IsOptional, IsArray, IsObject } from 'class-validator';

export class UpdateLandingCmsDto {
  @IsOptional()
  @IsObject()
  branding?: {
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
  };

  @IsArray()
  metrics!: Array<{
    value: string;
    label: string;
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
    items: Array<{
      title: string;
      description: string;
      bulletPoints: string[];
      icon?: string;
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
    }>;
  };

  @IsOptional()
  @IsObject()
  team?: {
    subTitle: string;
    title: string;
    items: Array<{
      name: string;
      role: string;
      photo?: string;
      bio?: string;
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
