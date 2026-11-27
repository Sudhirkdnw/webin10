import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { UpdateLandingCmsDto } from './dto/landing-cms.dto';

export const DEFAULT_LANDING_PAGE_CMS = {
  branding: {
    logoUrl: '/landing/assets/images/logo.png',
    footerLogoUrl: '/landing/assets/images/logo.png',
    faviconUrl: '/landing/assets/images/favicon.png',
  },
  hero: {
    badge: 'Run Your Gym & Academy',
    gradientText: 'On 100% Autopilot',
    osLabel: 'Webin10 Business OS',
    description:
      'Eliminate spreadsheets and manual follow-ups. Automate customer CRM, WhatsApp renewal reminders, Indian GST tax invoices, and QR attendance with Webin10 OS.',
    primaryCtaText: 'Start Free Trial →',
    primaryCtaLink: '/register',
    secondaryCtaText: 'Sign In',
    secondaryCtaLink: '/login',
    noticeBannerText: '🔥 Special Launch Offer: 14-Day Full Access Free Trial. Zero Credit Card Required!',
    heroImage: '/landing/assets/images/home_4/hero-img.png',
  },
  metrics: [
    { value: '99.4%', label: 'On-time Fee Renewals' },
    { value: '500+', label: 'Active Businesses' },
    { value: '1.5M+', label: 'WhatsApp Alerts Sent' },
  ],
  features: {
    subTitle: 'BUILT FOR MODERN BUSINESS',
    title: 'Everything Your Gym Or Studio Needs To Scale',
    items: [
      {
        title: 'WhatsApp Hub',
        description:
          'Send 3-day prior fee reminders, welcome kits, invoice receipts, and class schedules directly to member phones.',
        badge: 'Automated',
      },
      {
        title: '100% GST Invoices',
        description:
          'SAC 998314 compliant tax invoices with CGST & SGST breakdown, discount promo coupons, and 1-click PDF downloads.',
        badge: 'Compliant',
      },
      {
        title: 'QR & Biometrics',
        description:
          'Instant real-time attendance logging, multi-branch check-in, and automated absent notifications for members.',
        badge: 'Hardware Sync',
      },
      {
        title: 'Zero Churn CRM',
        description:
          'Spot drop-out risk before it happens and re-engage members with 1-click targeted renewal broadcasts.',
        badge: 'Retention',
      },
    ],
  },
  about: {
    subTitle: 'ABOUT WEBIN10',
    title: 'Operate your club with Webin10 OS',
    description:
      'Webin10 is built specifically for Indian service entrepreneurs. Say goodbye to spreadsheets, lost fee receipts, and manual WhatsApp follow-ups. Manage members, trainers, attendance and GST billing in one unified real-time dashboard.',
    bullet1: 'Instant Dual-OTP (Email + Phone) Onboarding',
    bullet2: 'Multi-Branch & Multi-Role Staff Security with Granular Permissions',
    ctaText: 'START 14-DAY FREE TRIAL',
    ctaLink: '/register',
    image: '/landing/assets/images/home_4/about-img.png',
  },
  services: {
    subTitle: 'PLATFORM CAPABILITIES',
    title: 'Engineered To Eliminate Manual Work',
    items: [
      {
        title: 'Automated WhatsApp Cloud Integration',
        description:
          'Deliver automated payment links, subscription renewal alerts, class timetable updates, and festive greeting broadcasts straight to customer phones with verified sender delivery.',
        bulletPoints: [
          'Direct Meta Cloud API Integration',
          '3-day, 1-day, and due-date auto triggers',
          'Rich media PDFs & payment links attached',
          '98%+ member open rates within 5 minutes',
        ],
      },
      {
        title: 'Indian GST Invoicing & Instant Payments',
        description:
          'Generate professional GST-compliant invoices with automatic HSN/SAC code mapping, CGST/SGST/IGST tax calculation, UPI QR codes, and digital receipt delivery.',
        bulletPoints: [
          'Instant UPI QR code on invoice vouchers',
          'One-click monthly GSTR-1 summary export',
          'Custom discounts and promotional vouchers',
          'Credit/Debit petty cash book & ledger sync',
        ],
      },
      {
        title: 'QR Code & Biometric Attendance Sync',
        description:
          'Streamline student and gym member check-ins with fast dynamic QR scanner check-ins or biometric sync. Keep parents and members informed with automated attendance notifications.',
        bulletPoints: [
          'Mobile QR code check-in kiosk mode',
          'Batch-wise occupancy & attendance rosters',
          'Instant absentee WhatsApp alerts',
          'Multi-branch member pass roaming',
        ],
      },
    ],
  },
  whyChoose: {
    subTitle: 'WHY CHOOSE WEBIN10',
    title: 'Enterprise Reliability For Indian Scale',
    description:
      'Unlike generic international software that lacks Indian GST invoicing, WhatsApp automation, and regional payment modes, Webin10 is crafted specifically for Indian gym owners, coaching faculties, and sports academies.',
    image: '/landing/assets/images/home_4/why-choose-us.png',
    stats: [
      { value: '99.9%', label: 'Cloud Uptime' },
      { value: '100%', label: 'GST Compliant' },
      { value: '0%', label: 'Spreadsheets' },
    ],
  },
  team: {
    subTitle: 'EXPERT LEADERSHIP',
    title: 'Meet The Team Driving Webin10',
    description: "Passionate engineers and business growth experts dedicated to building India's finest business operating system.",
    members: [
      {
        name: 'Vikas Kumar',
        role: 'Founder & Product Architect',
        bio: '10+ years architecting enterprise SaaS platforms and automated WhatsApp workflow engines.',
        photo: '/landing/assets/images/team/member-1.jpg',
        socialLink: 'https://linkedin.com',
      },
      {
        name: 'Priyanka Sharma',
        role: 'Head of Customer Success',
        bio: 'Leads 24/7 onboarding, customer training, and Indian GST billing compliance assistance.',
        photo: '/landing/assets/images/team/member-2.jpg',
        socialLink: 'https://linkedin.com',
      },
      {
        name: 'Amit Patel',
        role: 'Chief Technology Officer',
        bio: 'Spearheads high-concurrency microservices, database optimizations, and biometric device SDKs.',
        photo: '/landing/assets/images/team/member-3.jpg',
        socialLink: 'https://linkedin.com',
      },
    ],
  },
  testimonials: {
    subTitle: 'TESTIMONIALS',
    title: 'Loved By 500+ Fitness & Coaching Leaders',
    items: [
      {
        name: 'Rajesh Sharma',
        role: 'Founder, IronFit Club (Patna)',
        avatar: '/landing/assets/images/testimonials/avatar-1.jpg',
        quote:
          '“Webin10 completely automated our member renewal reminders. Earlier we lost 25% renewals because of forgotten due dates. With WhatsApp automation, 92% of members renew before the 1st of every month!”',
        rating: 5,
      },
      {
        name: 'Er. Alok Verma',
        role: 'Director, Apex Science Academy (Delhi)',
        avatar: '/landing/assets/images/testimonials/avatar-2.jpg',
        quote:
          '“Managing 400+ students across multiple batches and faculty schedules used to be chaos. Webin10 simplified our entire fee collection, batch occupancy, and attendance reporting in minutes.”',
        rating: 5,
      },
      {
        name: 'Pooja Deshmukh',
        role: 'Owner, Prana Yoga & Wellness Studio (Pune)',
        avatar: '/landing/assets/images/testimonials/avatar-3.jpg',
        quote:
          '“The customer onboarding and WhatsApp fee alerts are flawless. Our members love receiving professional GST invoices and payment receipts on their phones instantly.”',
        rating: 5,
      },
    ],
  },
  pricing: {
    subTitle: 'PRICING PLANS',
    title: 'Start Free. Upgrade As You Scale.',
    note: '14-Day Free Trial on all plans. Zero setup fees. Cancel anytime.',
    plans: [
      {
        name: 'Starter Tier',
        tier: 'starter',
        price: '₹999',
        period: '/ mo + GST',
        badge: 'Starter',
        description: 'For single fitness clubs, yoga studios and coaching batches.',
        features: [
          'Up to 500 Active Members',
          '3 Team Staff Accounts',
          '1 Business Branch',
          'Automated WhatsApp Alerts',
          '18% GST Compliant Tax Invoices',
        ],
        ctaText: 'Start Free Trial',
        ctaLink: '/register?plan=starter',
        highlighted: false,
      },
      {
        name: 'Growth Tier',
        tier: 'growth',
        price: '₹2,499',
        period: '/ mo + GST',
        badge: 'Most Popular',
        description: 'For expanding gyms, martial arts centers & multi-trainer clubs.',
        features: [
          'Up to 2,000 Active Members',
          '8 Staff & Manager Accounts',
          '2 Business Branches',
          'High-Speed Official WhatsApp API',
          'Custom Coupon Codes & Discounts',
          'QR & Biometric Check-in Sync',
        ],
        ctaText: 'Start Free Trial',
        ctaLink: '/register?plan=growth',
        highlighted: true,
      },
      {
        name: 'Enterprise Tier',
        tier: 'enterprise',
        price: '₹4,999',
        period: '/ mo + GST',
        badge: 'Enterprise',
        description: 'For large gym franchises, multi-branch academies & chains.',
        features: [
          'Up to 10,000 Customers',
          '25 Staff Accounts with RBAC',
          '5 Business Branches',
          'Priority Dedicated Account Manager',
          'Custom Domain & 99.9% Cloud SLA',
        ],
        ctaText: 'Start Free Trial',
        ctaLink: '/register?plan=enterprise',
        highlighted: false,
      },
    ],
  },
  footer: {
    address: 'Narkatiaganj, West Champaran, Bihar - 845455, India',
    phone: '+91 7070799200',
    email: 'webin10.in@gmail.com',
    copyright: '© 2026 Webin10. All Rights Reserved. Indian GST & MSME Registered.',
    companyLinks: [
      { label: 'Home', href: '#home' },
      { label: 'Features', href: '#features' },
      { label: 'About Webin10', href: '#about' },
      { label: 'Why Choose Us', href: '#why-choose' },
      { label: 'Pricing Plans', href: '#pricing' },
      { label: 'Member Reviews', href: '#testimonials' },
    ],
    serviceLinks: [
      { label: 'WhatsApp Automation OS', href: '#services' },
      { label: 'GST Tax Invoicing', href: '#features' },
      { label: 'QR Attendance Check-in', href: '#features' },
      { label: 'Petty Cash & Expenses', href: '/login' },
      { label: 'Multi-Batch Management', href: '/login' },
      { label: 'Customer Retention CRM', href: '/login' },
    ],
  },
};

@Injectable()
export class CmsService {
  private readonly logger = new Logger(CmsService.name);
  private readonly CMS_SETTING_KEY = 'landing_page_cms';
  private readonly CMS_SETTING_GROUP = 'landing_cms';

  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  /**
   * Get current Landing Page CMS data
   */
  async getLandingPageContent() {
    const setting = await this.prisma.systemSetting.findUnique({
      where: { key: this.CMS_SETTING_KEY },
    });

    if (!setting) {
      // Auto seed default CMS content
      const created = await this.prisma.systemSetting.create({
        data: {
          group: this.CMS_SETTING_GROUP,
          key: this.CMS_SETTING_KEY,
          value: DEFAULT_LANDING_PAGE_CMS,
          isPublic: true,
        },
      });
      return {
        content: created.value as any,
        updatedAt: created.updatedAt,
        isDefault: true,
      };
    }

    // Merge with baseline defaults in case new fields were added
    const saved = (setting.value as any) || {};
    const merged = {
      ...DEFAULT_LANDING_PAGE_CMS,
      ...saved,
      branding: { ...DEFAULT_LANDING_PAGE_CMS.branding, ...(saved.branding || {}) },
      hero: { ...DEFAULT_LANDING_PAGE_CMS.hero, ...(saved.hero || {}) },
      features: { ...DEFAULT_LANDING_PAGE_CMS.features, ...(saved.features || {}) },
      about: { ...DEFAULT_LANDING_PAGE_CMS.about, ...(saved.about || {}) },
      services: { ...DEFAULT_LANDING_PAGE_CMS.services, ...(saved.services || {}) },
      whyChoose: { ...DEFAULT_LANDING_PAGE_CMS.whyChoose, ...(saved.whyChoose || {}) },
      team: { ...DEFAULT_LANDING_PAGE_CMS.team, ...(saved.team || {}) },
      testimonials: { ...DEFAULT_LANDING_PAGE_CMS.testimonials, ...(saved.testimonials || {}) },
      pricing: { ...DEFAULT_LANDING_PAGE_CMS.pricing, ...(saved.pricing || {}) },
      footer: { ...DEFAULT_LANDING_PAGE_CMS.footer, ...(saved.footer || {}) },
    };

    // Live sync pricing plans from database SubscriptionPlan model (Single Source of Truth)
    try {
      const dbPlans = await this.prisma.subscriptionPlan.findMany({
        where: { isActive: true },
        orderBy: { priceMonthly: 'asc' },
      });

      if (dbPlans && dbPlans.length > 0) {
        merged.pricing.plans = dbPlans.map((plan, index) => {
          const rawPrice =
            plan.priceMonthly >= 1000 ? Math.round(plan.priceMonthly / 100) : plan.priceMonthly;
          const formattedPrice = `₹${rawPrice.toLocaleString('en-IN')}`;

          const quotaList: string[] = [];
          if (Array.isArray(plan.customQuotas)) {
            for (const q of plan.customQuotas as any[]) {
              if (q && q.name) {
                quotaList.push(`${q.name}: ${q.value}`);
              } else if (typeof q === 'string') {
                quotaList.push(q);
              }
            }
          }

          const isPopular = plan.slug.toLowerCase().includes('growth') || index === 1;

          return {
            name: `${plan.name} Tier`,
            tier: plan.slug,
            price: formattedPrice,
            period: '/ mo + GST',
            badge: isPopular ? 'Most Popular' : plan.name,
            description: plan.description || 'All-in-one business operating system for Indian scale.',
            features: [
              `Up to ${plan.maxCustomers.toLocaleString('en-IN')} Active Members`,
              `${plan.maxStaff} Staff & Manager Accounts`,
              `${plan.maxBranches} Business ${plan.maxBranches === 1 ? 'Branch' : 'Branches'}`,
              ...quotaList,
            ],
            ctaText: 'Start Free Trial',
            ctaLink: `/register?plan=${plan.slug}`,
            highlighted: isPopular,
          };
        });
      }
    } catch (err) {
      this.logger.warn('Failed to sync plans for landing CMS, using fallback', err);
    }

    return {
      content: merged,
      updatedAt: setting.updatedAt,
      isDefault: false,
    };
  }

  /**
   * Update Landing Page CMS data (Super Admin)
   */
  async updateLandingPageContent(dto: UpdateLandingCmsDto, adminId?: string, ip?: string) {
    const updated = await this.prisma.systemSetting.upsert({
      where: { key: this.CMS_SETTING_KEY },
      create: {
        group: this.CMS_SETTING_GROUP,
        key: this.CMS_SETTING_KEY,
        value: dto as any,
        isPublic: true,
      },
      update: {
        value: dto as any,
        isPublic: true,
      },
    });

    if (adminId) {
      await this.auditService.log({
        actorId: adminId,
        actorType: 'PLATFORM_ADMIN',
        action: 'UPDATE_LANDING_CMS',
        entity: 'SYSTEM_SETTING',
        entityId: updated.id,
        ipAddress: ip,
        details: {
          key: this.CMS_SETTING_KEY,
          updatedAt: updated.updatedAt,
        },
      });
    }

    return {
      success: true,
      message: 'Landing page CMS content updated successfully',
      content: updated.value,
      updatedAt: updated.updatedAt,
    };
  }

  /**
   * Reset Landing Page CMS data to factory defaults
   */
  async resetToDefaults(adminId?: string, ip?: string) {
    const updated = await this.prisma.systemSetting.upsert({
      where: { key: this.CMS_SETTING_KEY },
      create: {
        group: this.CMS_SETTING_GROUP,
        key: this.CMS_SETTING_KEY,
        value: DEFAULT_LANDING_PAGE_CMS as any,
        isPublic: true,
      },
      update: {
        value: DEFAULT_LANDING_PAGE_CMS as any,
        isPublic: true,
      },
    });

    if (adminId) {
      await this.auditService.log({
        actorId: adminId,
        actorType: 'PLATFORM_ADMIN',
        action: 'RESET_LANDING_CMS',
        entity: 'SYSTEM_SETTING',
        entityId: updated.id,
        ipAddress: ip,
        details: {
          key: this.CMS_SETTING_KEY,
          action: 'RESET_TO_DEFAULTS',
        },
      });
    }

    return {
      success: true,
      message: 'Landing page CMS has been reset to factory defaults',
      content: DEFAULT_LANDING_PAGE_CMS,
      updatedAt: updated.updatedAt,
    };
  }
}
