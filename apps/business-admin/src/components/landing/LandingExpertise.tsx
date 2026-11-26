'use client';

import React from 'react';

export default function LandingExpertise() {
  const cards = [
    {
      icon: '/landing/assets/img/icon/9.png',
      title: 'WhatsApp Automation',
      desc: 'Automated fee payment receipts, class schedule alerts, and renewal reminders sent directly via Meta Cloud API.',
    },
    {
      icon: '/landing/assets/img/icon/10.png',
      title: 'Real-time Growth & CRM',
      desc: 'Complete 360° student and member profiles, fee dues tracking, batch assignments, and branch analytics.',
    },
    {
      icon: '/landing/assets/img/icon/11.png',
      title: 'Indian GST Invoicing',
      desc: '100% compliant SAC/HSN coded automated GST tax invoices with instant print, PDF export, and ITC claim support.',
    },
    {
      stat: '99.9%',
      title: 'Cloud High-Uptime',
      desc: 'Enterprise PostgreSQL multi-tenant isolation, automated daily backups, and sub-100ms API response latency.',
    },
  ];

  return (
    <div id="features" className="expertise-style-one-area default-padding bottom-less">
      <div className="container">
        <div className="row">
          <div className="col-xl-7 col-lg-8 mx-auto">
            <div className="site-heading text-center">
              <span className="sub-title">WHAT WE OFFER</span>
              <div className="title" style={{ fontSize: '36px', fontWeight: 800, color: '#0f172a' }}>
                Engineered to Power Modern Academies, Gyms & Studios
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="row">
          {cards.map((card, idx) => (
            <div key={idx} className="col-xl-3 col-lg-6 col-md-6 expertise-style-one-item mb-30">
              <div className="item h-100" style={{ borderRadius: '24px', padding: '36px 28px', background: '#ffffff', boxShadow: '0 12px 35px rgba(0,0,0,0.04)', border: '1px solid #f1f5f9' }}>
                <div className="icon mb-4">
                  {card.icon ? (
                    <img src={card.icon} alt={card.title} style={{ height: '48px', width: 'auto' }} />
                  ) : (
                    <h1 style={{ fontSize: '42px', fontWeight: 900, color: '#059669', margin: 0 }}>
                      {card.stat}
                    </h1>
                  )}
                </div>
                <div className="info">
                  <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginBottom: '12px' }}>
                    {card.title}
                  </h3>
                  <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.6, margin: 0 }}>
                    {card.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
