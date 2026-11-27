import { IsString, IsOptional, IsArray, IsObject, IsNumber, IsBoolean } from 'class-validator';

export class UpdateLandingCmsDto {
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
  };

  @IsObject()
  services!: {
    subTitle: string;
    title: string;
    items: Array<{
      title: string;
      description: string;
      bulletPoints: string[];
    }>;
  };

  @IsObject()
  whyChoose!: {
    subTitle: string;
    title: string;
    description: string;
    stats: Array<{
      value: string;
      label: string;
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
