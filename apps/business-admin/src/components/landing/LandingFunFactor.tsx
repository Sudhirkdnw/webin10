'use client';

import React from 'react';

export default function LandingFunFactor() {
  const stats = [
    {
      value: '50,000+',
      label: 'Active Students & Gym Members',
      sub: 'Managed daily across institutes and fitness centers',
    },
    {
      value: '99.8%',
      label: 'On-Time Renewal Rate',
      sub: 'Powered by automated WhatsApp reminders',
    },
    {
      value: '2.5M+',
      label: 'WhatsApp Alerts & Receipts',
      sub: 'Delivered securely with 100% SLA uptime',
    },
  ];

  return (
    <div
      className="funfactor-style-one-area default-padding text-light text-center bg-cover"
      style={{
        backgroundImage: 'url(/landing/assets/img/shape/3.jpg)',
        padding: '90px 0',
        position: 'relative',
      }}
    >
      <div className="container">
        <div className="row">
          {stats.map((s, idx) => (
            <div key={idx} className="col-lg-4 col-md-6 funfactor-style-one-item mb-md-30">
              <div className="item" style={{ padding: '20px' }}>
                <div
                  style={{
                    fontSize: '56px',
                    fontWeight: 900,
                    lineHeight: 1.1,
                    marginBottom: '10px',
                    color: '#ffffff',
                    fontFamily: 'sans-serif',
                  }}
                >
                  {s.value}
                </div>
                <strong style={{ fontSize: '18px', fontWeight: 800, display: 'block', color: '#6ee7b7', marginBottom: '6px' }}>
                  {s.label}
                </strong>
                <p style={{ fontSize: '13px', color: '#94a3b8', margin: 0 }}>
                  {s.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
