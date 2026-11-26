'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function LandingPricing() {
  const [billingCycle, setBillingCycle] = useState<'MONTHLY' | 'ANNUAL'>('ANNUAL');

  return (
    <div id="pricing" className="pricing-style-one-area default-padding bg-gray relative">
      <div className="container">
        <div className="site-heading text-center">
          <div className="col-xl-6 offset-xl-3 col-lg-8 offset-lg-2">
            <span className="sub-title">Simple & Transparent Pricing</span>
            <h2 className="title split-text">Start Free. Upgrade As Your Business Grows.</h2>
            <p className="mt-2 text-muted">
              Every plan includes a 14-day free trial. No hidden setup charges. Cancel anytime.
            </p>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Billing cycle tabs */}
        <div className="text-center mb-5">
          <div
            className="d-inline-flex p-1 bg-white rounded-pill shadow-sm border align-items-center"
            style={{ gap: '6px' }}
          >
            <button
              type="button"
              onClick={() => setBillingCycle('MONTHLY')}
              className={`btn btn-sm rounded-pill px-4 py-2 fw-bold transition-all ${
                billingCycle === 'MONTHLY'
                  ? 'btn-dark text-white shadow-sm'
                  : 'btn-light text-muted border-0 bg-transparent'
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('ANNUAL')}
              className={`btn btn-sm rounded-pill px-4 py-2 fw-bold transition-all ${
                billingCycle === 'ANNUAL'
                  ? 'btn-success text-white shadow-sm'
                  : 'btn-light text-muted border-0 bg-transparent'
              }`}
            >
              Annual Billing <span className="badge bg-warning text-dark ms-1">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="row g-4 justify-content-center">
          {/* Starter Plan */}
          <div className="col-xl-4 col-md-6">
            <div className="pricing-style-one h-100 d-flex flex-column justify-content-between shadow-sm bg-white">
              <div>
                <span className="badge">Starter Tier</span>
                <h2>Starter</h2>
                <p className="text-muted">Best for boutique gym studios, yoga clubs & coaching batches.</p>
                <h3 className="my-3">
                  ₹{billingCycle === 'ANNUAL' ? '9,990' : '999'}
                  <span className="fs-6 text-muted fw-normal">/{billingCycle === 'ANNUAL' ? 'year' : 'month'} + GST</span>
                </h3>
                <ul className="list-unstyled mt-4 mb-4">
                  <li className="mb-2.5 d-flex align-items-center">
                    <i className="fas fa-check-circle text-success me-2"></i> Up to 500 Active Members
                  </li>
                  <li className="mb-2.5 d-flex align-items-center">
                    <i className="fas fa-check-circle text-success me-2"></i> 3 Staff / Trainer Accounts
                  </li>
                  <li className="mb-2.5 d-flex align-items-center">
                    <i className="fas fa-check-circle text-success me-2"></i> 1 Business Branch
                  </li>
                  <li className="mb-2.5 d-flex align-items-center">
                    <i className="fas fa-check-circle text-success me-2"></i> Automated WhatsApp Expiry Alerts
                  </li>
                  <li className="mb-2.5 d-flex align-items-center">
                    <i className="fas fa-check-circle text-success me-2"></i> 18% GST Compliant Tax Invoices
                  </li>
                </ul>
              </div>
              <div className="mt-4">
                <Link href="/register?plan=starter" className="btn btn-outline-dark w-100 rounded-pill py-2.5 fw-bold">
                  Start 14-Day Free Trial
                </Link>
              </div>
            </div>
          </div>

          {/* Growth Plan - Highlighted */}
          <div className="col-xl-4 col-md-6">
            <div className="pricing-style-one active h-100 d-flex flex-column justify-content-between shadow-lg bg-white position-relative border-success" style={{ borderWidth: '2px' }}>
              <div>
                <span className="badge bg-success text-white">Most Popular</span>
                <h2 className="text-success">Growth Tier</h2>
                <p className="text-muted">For expanding fitness chains, academies & multi-trainer gyms.</p>
                <h3 className="my-3 text-dark">
                  ₹{billingCycle === 'ANNUAL' ? '24,990' : '2,499'}
                  <span className="fs-6 text-muted fw-normal">/{billingCycle === 'ANNUAL' ? 'year' : 'month'} + GST</span>
                </h3>
                <ul className="list-unstyled mt-4 mb-4">
                  <li className="mb-2.5 d-flex align-items-center">
                    <i className="fas fa-check-circle text-success me-2"></i> Up to 2,000 Active Members
                  </li>
                  <li className="mb-2.5 d-flex align-items-center">
                    <i className="fas fa-check-circle text-success me-2"></i> 8 Staff & Manager Accounts
                  </li>
                  <li className="mb-2.5 d-flex align-items-center">
                    <i className="fas fa-check-circle text-success me-2"></i> 2 Business Branches
                  </li>
                  <li className="mb-2.5 d-flex align-items-center">
                    <i className="fas fa-check-circle text-success me-2"></i> High-Speed WhatsApp Official Cloud API
                  </li>
                  <li className="mb-2.5 d-flex align-items-center">
                    <i className="fas fa-check-circle text-success me-2"></i> Custom Coupon Codes & Discounts
                  </li>
                  <li className="mb-2.5 d-flex align-items-center">
                    <i className="fas fa-check-circle text-success me-2"></i> QR & Biometric Check-in Sync
                  </li>
                </ul>
              </div>
              <div className="mt-4">
                <Link href="/register?plan=growth" className="btn btn-success text-white w-100 rounded-pill py-2.5 fw-bold shadow-sm">
                  Start 14-Day Free Trial
                </Link>
              </div>
            </div>
          </div>

          {/* Enterprise Plan */}
          <div className="col-xl-4 col-md-6">
            <div className="pricing-style-one h-100 d-flex flex-column justify-content-between shadow-sm bg-white">
              <div>
                <span className="badge">Enterprise</span>
                <h2>Enterprise Tier</h2>
                <p className="text-muted">For large gym franchises, institutes & multi-location chains.</p>
                <h3 className="my-3">
                  ₹{billingCycle === 'ANNUAL' ? '49,990' : '4,999'}
                  <span className="fs-6 text-muted fw-normal">/{billingCycle === 'ANNUAL' ? 'year' : 'month'} + GST</span>
                </h3>
                <ul className="list-unstyled mt-4 mb-4">
                  <li className="mb-2.5 d-flex align-items-center">
                    <i className="fas fa-check-circle text-success me-2"></i> Up to 10,000 Customers / Students
                  </li>
                  <li className="mb-2.5 d-flex align-items-center">
                    <i className="fas fa-check-circle text-success me-2"></i> 25 Staff Accounts with Role Control
                  </li>
                  <li className="mb-2.5 d-flex align-items-center">
                    <i className="fas fa-check-circle text-success me-2"></i> 5 Business Branches
                  </li>
                  <li className="mb-2.5 d-flex align-items-center">
                    <i className="fas fa-check-circle text-success me-2"></i> Priority Dedicated Relationship Manager
                  </li>
                  <li className="mb-2.5 d-flex align-items-center">
                    <i className="fas fa-check-circle text-success me-2"></i> Custom Domain & Cloud SLA 99.9%
                  </li>
                </ul>
              </div>
              <div className="mt-4">
                <Link href="/register?plan=enterprise" className="btn btn-outline-dark w-100 rounded-pill py-2.5 fw-bold">
                  Start 14-Day Free Trial
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
