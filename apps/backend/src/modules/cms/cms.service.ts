import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { UpdateLandingCmsDto } from './dto/landing-cms.dto';

export const DEFAULT_LANDING_PAGE_CMS = {
  branding: {
    brandName: 'Webin10',
    logoUrl: '',
    footerLogoUrl: '',
    faviconUrl: '',
  },
  seo: {
    metaTitle: 'Webin10 — Best Business Management Software for Indian Gyms, Coaching, Salons, Pharmacies & Retail',
    metaDescription:
      'All-in-one Indian Business OS for gyms, coaching institutes, salons, pharmacies & retail shops. Automate WhatsApp fee reminders, 100% GST invoicing with UPI QR, Udhar Khata, and QR attendance.',
    keywords:
      'gym management software india, coaching institute management software, salon booking software india, pharmacy billing software india, digital udhar khata app, whatsapp fee reminder software, gst invoicing software india, qr attendance kiosk, webin10 business os, fitness studio crm india, kirana inventory management',
    canonicalBaseUrl: 'https://webin10.in',
    ogImageUrl: '',
    googleVerificationCode: '',
    twitterHandle: '@webin10in',
    locale: 'en_IN',
  },
  hero: {
    badge: 'Your All-in-One Business OS',
    gradientText: 'That Runs on Autopilot',
    osLabel: 'Webin10 Business OS',
    trustBadgeText: 'Trusted by 500+ Indian Gyms, Academies, Salons & Stores',
    description:
      'Automate WhatsApp renewal reminders, 100% GST invoicing, Udhar Khata, QR attendance check-ins, and multi-branch staff operations from one unified cloud OS.',
    primaryCtaText: 'Start 14-Day Free Trial',
    primaryCtaLink: '/register',
    secondaryCtaText: 'Sign In',
    secondaryCtaLink: '/login',
    noticeBannerText: 'Special Launch Offer: 14-Day Full Access Free Trial — Zero Credit Card Required!',
    heroImage: '',
    pillars: [
      {
        id: 'whatsapp-automation',
        title: 'WhatsApp & Email Hub',
        subtitle: 'Auto fee alerts & campaigns',
        badge: 'Meta API',
        targetSection: '#pillar-whatsapp',
        tone: 'emerald',
        icon: 'whatsapp',
      },
      {
        id: 'gst-billing',
        title: 'GST Billing & Khata',
        subtitle: 'SAC invoices, UPI & ledger',
        badge: '100% GST',
        targetSection: '#pillar-billing',
        tone: 'blue',
        icon: 'billing',
      },
      {
        id: 'qr-attendance',
        title: 'QR Kiosk & Attendance',
        subtitle: 'Check-ins & absent alerts',
        badge: 'Instant Sync',
        targetSection: '#pillar-attendance',
        tone: 'purple',
        icon: 'attendance',
      },
      {
        id: 'industry-ops',
        title: 'Smart Industry Modules',
        subtitle: 'Batches, Stock & Bookings',
        badge: '6 Verticals',
        targetSection: '#pillar-operations',
        tone: 'amber',
        icon: 'operations',
      },
    ],
  },
  metrics: [
    { value: '99.4%', label: 'On-time Fee Renewals', subLabel: 'Via 3-day automated WhatsApp triggers' },
    { value: '500+', label: 'Active Indian Businesses', subLabel: 'Across Gyms, Coaching, Salons & Retail' },
    { value: '1.5M+', label: 'Automated Alerts Delivered', subLabel: 'WhatsApp receipts, OTPs & attendance pings' },
    { value: '100%', label: 'GST & UPI Compliant', subLabel: 'SAC 998314 invoices & GSTR-1 exports' },
  ],
  features: {
    subTitle: 'PLATFORM CAPABILITIES',
    title: 'Meet Your Complete Business Operating System',
    items: [
      {
        title: 'WhatsApp & Email Hub',
        description:
          'Send 3-day prior fee reminders, welcome kits, PDF receipts, and bulk festival campaigns via Meta Cloud API & SMTP.',
        badge: 'Automated',
      },
      {
        title: '100% GST & UPI Billing',
        description:
          'Generate SAC/HSN tax invoices with CGST/SGST breakdown, embedded UPI QR codes, promo coupons, and GSTR-1 reports.',
        badge: 'Compliant',
      },
      {
        title: 'QR Kiosk & Biometrics',
        description:
          'Zero-queue QR check-in kiosk for members and students with instant parent/owner WhatsApp absentee notifications.',
        badge: 'Live Sync',
      },
      {
        title: 'Udhar Khata & Cashbook',
        description:
          'Track customer credit balances, overdue payments, daily petty cash expenses, and ledger reconciliation effortlessly.',
        badge: 'Finance',
      },
    ],
  },
  about: {
    subTitle: 'ABOUT WEBIN10',
    title: 'Built specifically for Indian local businesses to scale without chaos',
    description:
      'Webin10 eliminates spreadsheets, lost paper receipts, and manual phone follow-ups. Whether you run a gym, coaching institute, salon, pharmacy, or retail store, every workflow adapts automatically to your business category.',
    bullet1: 'Modular Workspace — Turn on only the apps your business needs (Batches, Appointments, Inventory, Khata, Refills)',
    bullet2: 'Multi-Branch & Multi-Role Team Security with Dual-OTP & Audit Logs',
    ctaText: 'Start 14-Day Free Trial',
    ctaLink: '/register',
    image: '',
  },
  services: {
    subTitle: 'HOW WEBIN10 WORKS',
    title: 'See Every Module In Action',
    description:
      'Every part of your customer lifecycle — from admission and check-in to GST invoicing and WhatsApp renewal — works together automatically.',
    items: [
      {
        id: 'pillar-whatsapp',
        eyebrow: 'CUSTOMER COMMUNICATION',
        title: 'WhatsApp Cloud & Email Automation',
        headline: 'Recover pending fees & bookings on autopilot.',
        description:
          'Stop making 20 awkward follow-up calls every morning. Webin10 automatically triggers fee reminders, instant GST receipt PDFs, welcome messages, and targeted festival broadcasts directly on WhatsApp and Email.',
        bulletPoints: [
          '3-day, 1-day & overdue auto fee reminders',
          'Official Meta Cloud API + SMTP Email Hub',
          'Bulk segment broadcasts (Active, Fee Due, Leads)',
          'Instant PDF invoice & UPI payment link delivery',
        ],
        tone: 'emerald',
        mockupType: 'whatsapp',
        ctaText: 'Explore WhatsApp Hub',
        ctaLink: '/register',
      },
      {
        id: 'pillar-billing',
        eyebrow: 'FINANCE & GST COMPLIANCE',
        title: 'GST Invoicing, Udhar Khata & Cashbook',
        headline: 'Get paid faster with zero accounting headaches.',
        description:
          'Issue clean CGST/SGST tax invoices with dynamic UPI QR codes, manage pending customer Udhar Khata ledgers, track daily staff expenses, and reconcile settlements from a single finance console.',
        bulletPoints: [
          'Instant UPI QR & Razorpay checkout',
          'SAC / HSN tax calculation & GSTR-1 export',
          'Udhar Khata credit tracking with overdue alerts',
          'Petty cash expenses & settlement reconciliation',
        ],
        tone: 'blue',
        mockupType: 'billing',
        ctaText: 'Try GST Billing Free',
        ctaLink: '/register',
      },
      {
        id: 'pillar-attendance',
        eyebrow: 'ATTENDANCE & ACCESS CONTROL',
        title: 'QR Kiosk & Smart Check-In Sync',
        headline: 'Track every visit, batch & shift in real time.',
        description:
          'Set up a tablet or phone as a live QR Check-In Kiosk at your reception desk. Expired memberships get flagged immediately, and coaching parents receive instant present/absent WhatsApp updates.',
        bulletPoints: [
          '1-second mobile QR code kiosk check-in',
          'Instant parent & member attendance alerts',
          'Live expired/dues warning at entry gate',
          'Staff roster & trainer shift attendance logs',
        ],
        tone: 'purple',
        mockupType: 'attendance',
        ctaText: 'Launch QR Attendance',
        ctaLink: '/register',
      },
      {
        id: 'pillar-operations',
        eyebrow: 'TAILORED INDUSTRY SUITE',
        title: 'Modular Operations For Your Exact Niche',
        headline: 'Every module activates automatically for your trade.',
        description:
          'Unlike rigid one-size software, Webin10 dynamically configures your sidebar and CRM terminology — Batches for coaching, Appointments for salons, Prescriptions for pharmacies, and Stock & Vendors for retail.',
        bulletPoints: [
          'Coaching & Dance: Batches, Courses & Roll Nos',
          'Salons & Spas: Stylist Slots & Appointments',
          'Pharmacy: Prescription Refills & Batch Expiry',
          'Retail: Inventory Stock, Catalogue & Vendors',
        ],
        tone: 'amber',
        mockupType: 'operations',
        ctaText: 'Configure Your Workspace',
        ctaLink: '/register',
      },
    ],
  },
  whyChoose: {
    subTitle: 'REAL RESULTS & IMPACT',
    title: 'Real Indian Businesses. Real Measurable Growth.',
    description:
      'Built from the ground up for Indian GST rules, UPI payments, Hinglish/regional customer communication, and multi-branch franchise control.',
    image: '',
    stats: [
      {
        value: '45% Faster',
        label: 'Monthly renewal & fee collection speed with 3-day WhatsApp reminders',
        businessType: 'Gyms & Coaching Institutes',
        pillarTag: 'WhatsApp Automation',
      },
      {
        value: '99.9% Uptime',
        label: 'Cloud-hosted multi-tenant isolation with daily encrypted backups & audit logs',
        businessType: 'Multi-Branch Franchises',
        pillarTag: 'Enterprise Security',
      },
      {
        value: '10+ Hrs Saved',
        label: 'Every week eliminated from manual Excel registers, receipts & Khata follow-ups',
        businessType: 'Salons, Retail & Pharmacies',
        pillarTag: 'Unified Business OS',
      },
    ],
  },
  industries: {
    subTitle: 'BUILT FOR BUSINESSES LIKE YOURS',
    title: 'One Platform. Tailored To Every Indian Trade.',
    description:
      'Select your business type during 60-second onboarding and Webin10 automatically activates the exact CRM labels and operational modules you need.',
    items: [
      {
        slug: 'gym',
        name: 'Gyms & Fitness Studios',
        tagline: 'Automated membership renewals, trainer rosters & QR entry control.',
        badge: 'Members & Passes',
        modules: ['Members CRM', 'QR Check-In Kiosk', 'WhatsApp Renewal Alerts', 'GST Invoices'],
        image: '',
        ctaLink: '/for/gym',
      },
      {
        slug: 'coaching',
        name: 'Coaching & Tuition',
        tagline: 'Batch management, fee installments & instant parent WhatsApp alerts.',
        badge: 'Students & Parents',
        modules: ['Batches & Courses', 'Installment Ledger', 'Parent Absentee Pings', 'Roll No Tracking'],
        image: '',
        ctaLink: '/for/coaching',
      },
      {
        slug: 'salon',
        name: 'Salons & Wellness Spas',
        tagline: 'Stylist appointment slots, service catalogue & repeat visit promos.',
        badge: 'Clients & Guests',
        modules: ['Appointment Slots', 'Stylist Roster', 'WhatsApp Confirmations', 'Service Catalogue'],
        image: '',
        ctaLink: '/for/salon',
      },
      {
        slug: 'pharmacy',
        name: 'Pharmacies & Clinics',
        tagline: 'Medicine refill reminders, batch stock alerts & vendor procurement.',
        badge: 'Patients & Refills',
        modules: ['Prescription Refills', 'Low Stock Alerts', 'Vendor Procurement', 'GST Tax Bills'],
        image: '',
        ctaLink: '/for/pharmacy',
      },
      {
        slug: 'retail',
        name: 'Retail & Kirana Stores',
        tagline: 'Inventory tracking, digital Udhar Khata & supplier reconciliation.',
        badge: 'Customers & Khata',
        modules: ['Udhar Khata Ledger', 'SKU Inventory', 'Price Catalogue', 'Expenses & Cashbook'],
        image: '',
        ctaLink: '/for/retail',
      },
      {
        slug: 'dance-academy',
        name: 'Dance & Hobby Academies',
        tagline: 'Class timetables, performance batches & monthly fee automation.',
        badge: 'Students & Batches',
        modules: ['Class Schedules', 'QR Attendance', 'Auto Fee Receipts', 'WhatsApp Broadcasts'],
        image: '',
        ctaLink: '/for/dance-academy',
      },
    ],
  },
  faqs: {
    subTitle: 'YOUR QUESTIONS, ANSWERED',
    title: 'Everything You Need To Know Before Starting',
    items: [
      {
        question: 'How fast can I set up my business on Webin10?',
        answer:
          'Less than 2 minutes. Register with your business category, upload your logo, and our Setup Wizard automatically configures your CRM terminology, tax settings, and starter modules so you can start adding members or customers immediately.',
      },
      {
        question: 'Do I need technical skills to use WhatsApp & Email automation?',
        answer:
          'Not at all. Built-in templates for welcome messages, fee due reminders, absentee alerts, and payment receipts work out of the box with zero coding.',
      },
      {
        question: 'Are invoices 100% Indian GST compliant?',
        answer:
          'Yes! Webin10 generates tax invoices with SAC/HSN codes, automatic CGST/SGST/IGST calculation, your GSTIN, business logo, and an embedded UPI QR code ready for instant download or WhatsApp sharing.',
      },
      {
        question: 'Can I turn modules ON or OFF based on my business needs?',
        answer:
          'Yes. Inside Feature Modules you can enable or disable Batches, Appointments, Inventory, Udhar Khata, Procurement, Workforce Rosters, Expenses, or Prescriptions anytime without cluttering your sidebar.',
      },
      {
        question: 'Does Webin10 support multiple staff members and branches?',
        answer:
          'Yes, depending on your plan you can invite managers, receptionists, trainers, or faculty members with role-based permissions and manage multiple branches from one workspace.',
      },
      {
        question: 'Is there a free trial before choosing a paid plan?',
        answer:
          'Yes, every new business workspace gets a 14-day full-access free trial with zero credit card required.',
      },
    ],
  },
  team: {
    subTitle: 'OUR CORE TEAM',
    title: 'Meet The Team Driving Webin10',
    description:
      "Passionate engineers and business growth experts dedicated to building India's finest business operating system.",
    members: [
      {
        name: 'Sudhir Kumar',
        role: 'Founder & Product Architect',
        bio: 'Architecting scalable multi-tenant SaaS platforms, WhatsApp Cloud workflows, and GST billing automation.',
        photo: '',
        linkedin: 'https://linkedin.com',
        instagram: '',
        facebook: '',
        twitter: '',
        portfolio: '',
        socialLink: 'https://linkedin.com',
      },
      {
        name: 'Priyanka Sharma',
        role: 'Head of Customer Success',
        bio: 'Leads 24/7 business onboarding, staff training, and Indian GST invoicing compliance support.',
        photo: '',
        linkedin: 'https://linkedin.com',
        instagram: '',
        facebook: '',
        twitter: '',
        portfolio: '',
        socialLink: 'https://linkedin.com',
      },
      {
        name: 'Amit Patel',
        role: 'Chief Technology Officer',
        bio: 'Spearheads high-availability backend infrastructure, database security, and QR kiosk sync.',
        photo: '',
        linkedin: 'https://linkedin.com',
        instagram: '',
        facebook: '',
        twitter: '',
        portfolio: '',
        socialLink: 'https://linkedin.com',
      },
    ],
  },
  testimonials: {
    subTitle: 'OWNER VOICES',
    title: 'Loved By 500+ Indian Business Leaders',
    items: [
      {
        name: 'Rajesh Sharma',
        role: 'Founder, IronFit Club (Patna)',
        avatar: '',
        quote:
          '“Webin10 completely automated our member renewal reminders. Earlier we lost 25% renewals because of forgotten due dates. With WhatsApp automation, 92% of members renew before the 1st of every month!”',
        rating: 5,
      },
      {
        name: 'Er. Alok Verma',
        role: 'Director, Apex Academy (Kota)',
        avatar: '',
        quote:
          '“Managing 400+ students across multiple batches and faculty schedules used to be chaos. Webin10 simplified our entire fee collection, batch occupancy, and parent attendance alerts in minutes.”',
        rating: 5,
      },
      {
        name: 'Pooja Deshmukh',
        role: 'Owner, Aura Studio & Salon (Pune)',
        avatar: '',
        quote:
          '“The customer onboarding, appointment confirmations, and GST receipts on WhatsApp are flawless. Our clients love the professional digital experience.”',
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
      { label: 'How It Works', href: '#pillars' },
      { label: 'Platform Modules', href: '#features' },
      { label: 'Industries', href: '#industries' },
      { label: 'Pricing Plans', href: '#pricing' },
      { label: 'About Us', href: '#about' },
      { label: 'FAQs', href: '#faqs' },
    ],
    serviceLinks: [
      { label: 'WhatsApp & Email Hub', href: '#pillar-whatsapp' },
      { label: 'GST Billing & Khata', href: '#pillar-billing' },
      { label: 'QR Attendance Kiosk', href: '#pillar-attendance' },
      { label: 'Industry Operations OS', href: '#pillar-operations' },
      { label: 'Start Free Trial', href: '/register' },
      { label: 'Business Login', href: '/login' },
    ],
  },
};

function cleanLegacyAssetUrl(url: string | undefined, fallback = ''): string {
  if (!url) return fallback;
  if (url.startsWith('/landing/assets/') || url.startsWith('/assets/img/')) return fallback;
  return url;
}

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
    const savedHero = saved.hero || {};
    const savedServicesItems = Array.isArray(saved.services?.items) ? saved.services.items : [];

    const baseServicesItems =
      savedServicesItems.length > 0
        ? savedServicesItems.map((item: any, idx: number) => {
            const def = DEFAULT_LANDING_PAGE_CMS.services.items[idx] || DEFAULT_LANDING_PAGE_CMS.services.items[0];
            return {
              ...def,
              ...item,
              id: item.id || def.id,
              eyebrow: item.eyebrow || def.eyebrow,
              headline: item.headline || item.title || def.headline,
              tone: item.tone || def.tone,
              mockupType: item.mockupType || def.mockupType,
            };
          })
        : DEFAULT_LANDING_PAGE_CMS.services.items;

    const mergedServicesItems =
      !saved.industries && baseServicesItems.length === 3
        ? [...baseServicesItems, DEFAULT_LANDING_PAGE_CMS.services.items[3]]
        : baseServicesItems;

    const merged = {
      ...DEFAULT_LANDING_PAGE_CMS,
      ...saved,
      seo: {
        ...DEFAULT_LANDING_PAGE_CMS.seo,
        ...(saved.seo || {}),
      },
      branding: {
        ...DEFAULT_LANDING_PAGE_CMS.branding,
        ...(saved.branding || {}),
        logoUrl: cleanLegacyAssetUrl(saved.branding?.logoUrl, ''),
        footerLogoUrl: cleanLegacyAssetUrl(saved.branding?.footerLogoUrl, ''),
        faviconUrl: cleanLegacyAssetUrl(saved.branding?.faviconUrl, ''),
      },
      hero: {
        ...DEFAULT_LANDING_PAGE_CMS.hero,
        ...savedHero,
        heroImage: cleanLegacyAssetUrl(savedHero.heroImage, DEFAULT_LANDING_PAGE_CMS.hero.heroImage),
        pillars:
          Array.isArray(savedHero.pillars) && savedHero.pillars.length > 0
            ? savedHero.pillars
            : DEFAULT_LANDING_PAGE_CMS.hero.pillars,
      },
      features: { ...DEFAULT_LANDING_PAGE_CMS.features, ...(saved.features || {}) },
      about: {
        ...DEFAULT_LANDING_PAGE_CMS.about,
        ...(saved.about || {}),
        image: cleanLegacyAssetUrl(saved.about?.image, DEFAULT_LANDING_PAGE_CMS.about.image),
      },
      services: {
        ...DEFAULT_LANDING_PAGE_CMS.services,
        ...(saved.services || {}),
        items: mergedServicesItems,
      },
      whyChoose: {
        ...DEFAULT_LANDING_PAGE_CMS.whyChoose,
        ...(saved.whyChoose || {}),
        image: cleanLegacyAssetUrl(saved.whyChoose?.image, DEFAULT_LANDING_PAGE_CMS.whyChoose.image),
      },
      industries: {
        ...DEFAULT_LANDING_PAGE_CMS.industries,
        ...(saved.industries || {}),
        items: (
          Array.isArray(saved.industries?.items) && saved.industries.items.length > 0
            ? saved.industries.items
            : DEFAULT_LANDING_PAGE_CMS.industries.items
        ).map((ind: any) => ({
          ...ind,
          image: cleanLegacyAssetUrl(ind.image, ''),
        })),
      },
      faqs: {
        ...DEFAULT_LANDING_PAGE_CMS.faqs,
        ...(saved.faqs || {}),
        items:
          Array.isArray(saved.faqs?.items) && saved.faqs.items.length > 0
            ? saved.faqs.items
            : DEFAULT_LANDING_PAGE_CMS.faqs.items,
      },
      team: {
        ...DEFAULT_LANDING_PAGE_CMS.team,
        ...(saved.team || {}),
        members: (
          Array.isArray(saved.team?.members) && saved.team.members.length > 0
            ? saved.team.members
            : DEFAULT_LANDING_PAGE_CMS.team.members
        ).map((m: any) => ({
          ...m,
          photo: cleanLegacyAssetUrl(m?.photo, ''),
        })),
      },
      testimonials: {
        ...DEFAULT_LANDING_PAGE_CMS.testimonials,
        ...(saved.testimonials || {}),
        items: (
          Array.isArray(saved.testimonials?.items) && saved.testimonials.items.length > 0
            ? saved.testimonials.items
            : DEFAULT_LANDING_PAGE_CMS.testimonials.items
        ).map((t: any) => ({
          ...t,
          avatar: cleanLegacyAssetUrl(t?.avatar, ''),
        })),
      },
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
