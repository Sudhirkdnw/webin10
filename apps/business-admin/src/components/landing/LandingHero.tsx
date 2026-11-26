'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LandingHero() {
  const [businessName, setBusinessName] = useState('');
  const router = useRouter();

  const handleStartTrial = (e: React.FormEvent) => {
    e.preventDefault();
    if (businessName.trim()) {
      router.push(`/register?name=${encodeURIComponent(businessName.trim())}`);
    } else {
      router.push('/register');
    }
  };

  return (
    <div id="home" className="banner-style-two-area relative" style={{ backgroundImage: 'url(/landing/assets/img/shape/8.png)', paddingTop: '150px' }}>
      <div className="shape">
        <img src="/landing/assets/img/shape/10.png" alt="shape" className="shape-one" />
        <img src="/landing/assets/img/shape/9.png" alt="shape" className="shape-two" />
      </div>
      <div className="container">
        <div className="row">
          <div className="col-xl-8 col-lg-10 mx-auto">
            <div className="banner-style-two-items text-center">
              <span
                style={{
                  display: 'inline-block',
                  padding: '6px 18px',
                  borderRadius: '50px',
                  backgroundColor: '#ecfdf5',
                  color: '#059669',
                  fontWeight: 800,
                  fontSize: '12px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  marginBottom: '16px',
                  border: '1px solid #a7f3d0',
                }}
              >
                ⚡ Next-Gen Multi-Tenant Cloud Architecture
              </span>

              <h1>Smart Business</h1>
              <div className="gradient-text">
                Operating System
                <div className="thumb">
                  <img src="/landing/assets/img/shape/11.png" alt="shape" />
                </div>
              </div>
              <div className="content">
                <h2>Made Easy & Automated</h2>
                <p style={{ maxWidth: '640px', margin: '0 auto 28px' }}>
                  The premier all-in-one platform for <strong>Coaching Institutes, Gyms, Salons & Academies</strong>. Streamline student/member CRM, automated WhatsApp receipts, biometric QR attendance & instant Indian GST tax billing.
                </p>

                <form onSubmit={handleStartTrial} style={{ maxWidth: '580px', margin: '0 auto' }}>
                  <input
                    className="form-control"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Enter Your Academy / Gym / Business Name"
                    required
                  />
                  <button type="submit" className="btn btn-style-one circle">
                    START FREE TRIAL &rarr;
                  </button>
                </form>

                <div className="d-flex align-items-center justify-content-center gap-4 mt-4" style={{ fontSize: '13px', color: '#64748b' }}>
                  <span>✓ 14-Day Full Free Access</span>
                  <span>✓ No Credit Card Required</span>
                  <span>✓ Instant 2-Minute Setup</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
