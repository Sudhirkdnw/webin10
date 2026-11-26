'use client';

import React from 'react';
import Link from 'next/link';

export default function LandingWhyChoose() {
  const points = [
    {
      stat: '99.9%',
      title: 'Uptime Reliability',
      bgImg: '/landing/assets/img/shape/16.png',
    },
    {
      stat: '98%',
      title: 'Client Retention',
      bgImg: '/landing/assets/img/shape/17.png',
    },
    {
      stat: '100%',
      title: 'GST Compliant',
      bgImg: '/landing/assets/img/shape/18.png',
    },
  ];

  return (
    <div
      id="why-choose"
      className="why-choose-style-one-area text-light default-padding bg-cover"
      style={{
        backgroundImage: 'url(/landing/assets/img/shape/4.jpg)',
        padding: '110px 0',
        position: 'relative',
      }}
    >
      <div className="container">
        <div className="row align-items-center">
          <div className="col-xl-7 col-lg-8">
            <div className="why-choose-style-one-info">
              <span
                style={{
                  display: 'inline-block',
                  padding: '5px 16px',
                  borderRadius: '50px',
                  backgroundColor: 'rgba(5, 150, 105, 0.2)',
                  color: '#6ee7b7',
                  fontWeight: 800,
                  fontSize: '12px',
                  textTransform: 'uppercase',
                  marginBottom: '18px',
                  border: '1px solid rgba(110, 231, 183, 0.3)',
                }}
              >
                WHY BUSINESSES TRUST WEBIN10
              </span>
              <div
                style={{
                  fontSize: '40px',
                  fontWeight: 900,
                  color: '#ffffff',
                  lineHeight: 1.25,
                  marginBottom: '20px',
                }}
              >
                Scale from Single Branch to National Multi-Location Chain
              </div>
              <p style={{ fontSize: '15px', color: '#cbd5e1', lineHeight: 1.8, marginBottom: '36px', maxWidth: '600px' }}>
                Engineered with enterprise PostgreSQL database isolation and Redis queueing, Webin10 ensures your sensitive financial ledgers, staff access tokens, and customer contact lists remain protected, fast, and 100% compliant with Indian tax mandates.
              </p>

              <ul
                className="cirle-progress-style-one d-flex flex-wrap gap-4"
                style={{ listStyle: 'none', padding: 0, margin: '0 0 40px 0' }}
              >
                {points.map((p, idx) => (
                  <li key={idx} style={{ textAlign: 'center' }}>
                    <div
                      className="content d-flex align-items-center justify-content-center"
                      style={{
                        backgroundImage: `url(${p.bgImg})`,
                        backgroundSize: 'contain',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'center',
                        width: '100px',
                        height: '100px',
                        margin: '0 auto 12px',
                      }}
                    >
                      <h4 style={{ fontSize: '22px', fontWeight: 900, color: '#ffffff', margin: 0 }}>
                        {p.stat}
                      </h4>
                    </div>
                    <h5 style={{ fontSize: '14px', fontWeight: 700, color: '#e2e8f0', margin: 0 }}>
                      {p.title}
                    </h5>
                  </li>
                ))}
              </ul>

              <Link
                href="/register"
                className="btn btn-style-one circle"
                style={{ padding: '14px 34px', fontSize: '14px' }}
              >
                LAUNCH YOUR DIGITAL WORKSPACE &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
