'use client';

import React from 'react';
import LandingHeader from '@/components/landing/LandingHeader';
import LandingHero from '@/components/landing/LandingHero';
import LandingExpertise from '@/components/landing/LandingExpertise';
import LandingAbout from '@/components/landing/LandingAbout';
import LandingFunFactor from '@/components/landing/LandingFunFactor';
import LandingServices from '@/components/landing/LandingServices';
import LandingWhyChoose from '@/components/landing/LandingWhyChoose';
import LandingPricing from '@/components/landing/LandingPricing';
import LandingTestimonials from '@/components/landing/LandingTestimonials';
import LandingFooter from '@/components/landing/LandingFooter';

export default function BusinessLandingPage() {
  return (
    <>
      {/* Markia HTML Template Stylesheets */}
      <link rel="stylesheet" href="/landing/assets/css/bootstrap.min.css" />
      <link rel="stylesheet" href="/landing/assets/css/font-awesome.min.css" />
      <link rel="stylesheet" href="/landing/assets/css/validnavs.css" />
      <link rel="stylesheet" href="/landing/assets/css/style.css" />
      <link rel="stylesheet" href="/landing/style.css" />

      <div className="webin10-landing-wrapper bg-dark text-light overflow-hidden">
        {/* 1. Header Navigation */}
        <LandingHeader />

        {/* 2. Hero Section */}
        <LandingHero />

        {/* 3. Expertise / Highlights */}
        <LandingExpertise />

        {/* 4. About Platform */}
        <LandingAbout />

        {/* 5. Fun Factor / Metrics */}
        <LandingFunFactor />

        {/* 6. Services & Capabilities */}
        <LandingServices />

        {/* 7. Why Choose Webin10 */}
        <LandingWhyChoose />

        {/* 8. Pricing Plans */}
        <LandingPricing />

        {/* 9. Client Testimonials */}
        <LandingTestimonials />

        {/* 10. Footer */}
        <LandingFooter />
      </div>
    </>
  );
}
