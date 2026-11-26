'use client';

import React from 'react';
import Link from 'next/link';

export default function LandingAbout() {
  return (
    <div className="about-style-two-area default-padding-bottom" style={{ paddingTop: '30px' }}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-xl-6">
            <div className="about-style-two-info" style={{ paddingRight: '20px' }}>
              <span className="sub-title">CENTRALIZED BUSINESS OS</span>
              <div className="title" style={{ fontSize: '38px', fontWeight: 900, color: '#0f172a', lineHeight: 1.25, marginBottom: '24px' }}>
                Manage Every Member & Student <span style={{ color: '#059669' }}>Without Spreadsheets</span>
              </div>
              <div className="content mt-30">
                <div className="info">
                  <p style={{ fontSize: '15px', color: '#475569', lineHeight: 1.7, marginBottom: '24px' }}>
                    Traditional register books and multiple fragmented apps waste hours every day. Webin10 unifies customer admissions, subscription renewals, daily attendance logs, and staff delegation into one intuitive, lightning-fast dashboard.
                  </p>
                  <ul className="list-style-two" style={{ listStyle: 'none', padding: 0, margin: '0 0 32px 0' }}>
                    <li style={{ padding: '8px 0', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: 600, color: '#1e293b' }}>
                      <span style={{ color: '#059669', fontSize: '16px' }}>✓</span>
                      Instant QR Code & Biometric Daily Attendance Tracking
                    </li>
                    <li style={{ padding: '8px 0', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: 600, color: '#1e293b' }}>
                      <span style={{ color: '#059669', fontSize: '16px' }}>✓</span>
                      Official WhatsApp Cloud API Messaging with Custom Business Branding
                    </li>
                    <li style={{ padding: '8px 0', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: 600, color: '#1e293b' }}>
                      <span style={{ color: '#059669', fontSize: '16px' }}>✓</span>
                      Multi-Branch Support with Granular Staff Roles & Permissions
                    </li>
                    <li style={{ padding: '8px 0', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: 600, color: '#1e293b' }}>
                      <span style={{ color: '#059669', fontSize: '16px' }}>✓</span>
                      Automated Indian GST Invoices with Instant PDF Print
                    </li>
                  </ul>
                  <Link href="/register" className="btn btn-style-one circle">
                    CREATE YOUR WORKSPACE &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-6 mt-md-50">
            <div className="about-style-two-thumb">
              <div className="thumb thumb-style-one">
                <div className="shape">
                  <img src="/landing/assets/img/shape/12.png" alt="shape" />
                  <img src="/landing/assets/img/shape/13.png" alt="shape" />
                  <img src="/landing/assets/img/illustration/3.png" alt="shape" />
                </div>
                <div className="thumb-inner">
                  <img src="/landing/assets/img/illustration/1.png" alt="Webin10 Platform" style={{ width: '100%', height: 'auto', borderRadius: '24px' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
