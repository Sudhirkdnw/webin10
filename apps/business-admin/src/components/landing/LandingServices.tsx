'use client';

import React from 'react';
import Link from 'next/link';

export default function LandingServices() {
  const modules = [
    {
      title: 'WhatsApp Automation & Billing Receipts',
      desc: 'Send automated admission welcome cards, instant fee payment tax receipts, and renewal reminders directly to students and parents on their verified WhatsApp numbers.',
      icon: '/landing/assets/img/icon/22.png',
      features: [
        'Official Meta WhatsApp Business Cloud API Integration',
        'Auto-generated GST Tax Invoices attached as PDF',
        'Custom template greetings with student & batch names',
        'Instant delivery logs and delivery failure auto-retries',
      ],
      linkText: 'Explore WhatsApp Hub',
      linkUrl: '/register',
    },
    {
      title: 'Student & Customer 360° Directory',
      desc: 'Complete database of all enrolled students, gym members, and clients. Track joining dates, batches, emergency contacts, fees paid vs balance dues with 1-click admin edits.',
      icon: '/landing/assets/img/icon/23.png',
      features: [
        'Batch assignment & morning/evening timing schedules',
        'Total fees agreed vs paid amount vs remaining dues',
        'Comprehensive 360° profile preview drawer',
        'Export to Excel / CSV and bulk import support',
      ],
      linkText: 'Explore CRM System',
      linkUrl: '/register',
    },
    {
      title: 'Multi-Branch Staff & Biometric QR Attendance',
      desc: 'Manage multiple branches from a single dashboard. Delegate roles (Branch Manager, Front Desk, Trainer, Teacher) with strictly audited permissions and live check-in logs.',
      icon: '/landing/assets/img/icon/24.png',
      features: [
        'Dynamic QR Code student self-check-in station',
        'Biometric machine API sync & cloud attendance logs',
        'Role-Based Access Control (RBAC) per branch location',
        'Audit logs for sensitive financial and member changes',
      ],
      linkText: 'Explore Multi-Branch',
      linkUrl: '/register',
    },
  ];

  return (
    <div id="services" className="service-style-two-area default-padding" style={{ backgroundColor: '#f8fafc', padding: '100px 0' }}>
      <div className="container">
        <div className="row">
          <div className="col-xl-7 col-lg-8 mx-auto">
            <div className="site-heading text-center mb-60">
              <span className="sub-title">POWERFUL MODULES</span>
              <div className="title" style={{ fontSize: '36px', fontWeight: 900, color: '#0f172a' }}>
                Everything You Need to Run Your Business on Autopilot
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="service-style-two-items">
          {modules.map((m, idx) => (
            <div
              key={idx}
              className="service-style-two-item"
              style={{
                background: '#ffffff',
                borderRadius: '28px',
                padding: '44px 40px',
                marginBottom: '30px',
                boxShadow: '0 15px 40px rgba(0,0,0,0.04)',
                border: '1px solid #e2e8f0',
                display: 'grid',
                gridTemplateColumns: '1.2fr 0.6fr 1.2fr',
                gap: '30px',
                alignItems: 'center',
              }}
            >
              <div className="left-info">
                <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', marginBottom: '14px', lineHeight: 1.3 }}>
                  {m.title}
                </h3>
                <p style={{ fontSize: '14px', color: '#64748b', lineHeight: 1.7, margin: 0 }}>
                  {m.desc}
                </p>
              </div>

              <div className="thumb text-center">
                <img
                  src={m.icon}
                  alt={m.title}
                  style={{ maxHeight: '110px', width: 'auto', objectFit: 'contain' }}
                />
              </div>

              <div className="right-info">
                <h4 style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a', marginBottom: '14px' }}>
                  Core Highlights:
                </h4>
                <ul className="list-style-two" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {m.features.map((feat, fIdx) => (
                    <li key={fIdx} style={{ fontSize: '13px', color: '#334155', padding: '5px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: '#059669', fontWeight: 800 }}>✓</span>
                      {feat}
                    </li>
                  ))}
                </ul>
                <Link
                  href={m.linkUrl}
                  className="btn btn-style-one circle btn-border btn-dark mt-30"
                  style={{ padding: '10px 24px', fontSize: '13px', display: 'inline-block', marginTop: '20px' }}
                >
                  {m.linkText} &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
