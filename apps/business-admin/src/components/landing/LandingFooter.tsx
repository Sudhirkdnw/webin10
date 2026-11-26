'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function LandingFooter() {
  return (
    <footer className="footer-style-one bg-dark text-light position-relative">
      {/* Globe Background Shape */}
      <div className="footer-shape position-absolute end-0 bottom-0 opacity-25 pointer-events-none">
        <Image
          src="/landing/assets/img/shape/globe.png"
          alt="Globe Shape"
          width={600}
          height={600}
          style={{ width: 'auto', height: 'auto' }}
        />
      </div>

      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="f-items default-padding">
          <div className="row g-5">
            {/* Contact / Headquarter Column */}
            <div className="col-xl-4 col-lg-5">
              <div className="f-item contact">
                <div className="d-flex align-items-center gap-2 mb-3">
                  <div
                    className="rounded-3 d-flex align-items-center justify-content-center text-dark fw-black fs-5"
                    style={{
                      width: '36px',
                      height: '36px',
                      background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
                    }}
                  >
                    W
                  </div>
                  <h2 className="widget-title mb-0 text-white">Webin10</h2>
                </div>
                <p className="text-secondary small mb-4" style={{ lineHeight: '1.7' }}>
                  Cloud-native Enterprise Business OS built specifically for Indian gyms, coaching academies, sports
                  studios, and multi-location service enterprises.
                </p>
                <p className="text-light small mb-3">
                  <i className="fas fa-map-marker-alt text-success me-2"></i>
                  Narkatiaganj, West Champaran, Bihar - 845455, India
                </p>
                <ul className="contact list-unstyled">
                  <li className="mb-2">
                    <p className="text-muted small mb-0">Phone Support</p>
                    <h5 className="mb-0">
                      <a href="tel:+917070799200" className="text-white text-decoration-none">
                        +91 7070799200
                      </a>
                    </h5>
                  </li>
                  <li className="mt-3">
                    <p className="text-muted small mb-0">Official Email</p>
                    <h5 className="mb-0">
                      <a href="mailto:webin10.in@gmail.com" className="text-white text-decoration-none">
                        webin10.in@gmail.com
                      </a>
                    </h5>
                  </li>
                </ul>
              </div>
            </div>

            {/* Links Columns */}
            <div className="col-xl-7 offset-xl-1 col-lg-7">
              <div className="footer-style-one-items row g-4">
                {/* Platform */}
                <div className="col-md-4 col-6">
                  <div className="f-item link">
                    <h4 className="widget-title text-white mb-3 fs-6 text-uppercase fw-bold">Platform</h4>
                    <ul className="list-unstyled">
                      <li className="mb-2">
                        <a href="#hero" className="text-secondary text-decoration-none hover-white">
                          Home
                        </a>
                      </li>
                      <li className="mb-2">
                        <a href="#about" className="text-secondary text-decoration-none hover-white">
                          About Platform
                        </a>
                      </li>
                      <li className="mb-2">
                        <a href="#services" className="text-secondary text-decoration-none hover-white">
                          Services & CRM
                        </a>
                      </li>
                      <li className="mb-2">
                        <a href="#pricing" className="text-secondary text-decoration-none hover-white">
                          Subscription Plans
                        </a>
                      </li>
                      <li className="mb-2">
                        <a href="#testimonials" className="text-secondary text-decoration-none hover-white">
                          Client Reviews
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Modules */}
                <div className="col-md-4 col-6">
                  <div className="f-item link">
                    <h4 className="widget-title text-white mb-3 fs-6 text-uppercase fw-bold">Modules</h4>
                    <ul className="list-unstyled">
                      <li className="mb-2">
                        <span className="text-secondary">WhatsApp Hub</span>
                      </li>
                      <li className="mb-2">
                        <span className="text-secondary">GST Tax Billing</span>
                      </li>
                      <li className="mb-2">
                        <span className="text-secondary">Staff RBAC Roster</span>
                      </li>
                      <li className="mb-2">
                        <span className="text-secondary">QR / Biometric Sync</span>
                      </li>
                      <li className="mb-2">
                        <span className="text-secondary">Promo Discount Coupons</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Business Portals */}
                <div className="col-md-4 col-12">
                  <div className="f-item link">
                    <h4 className="widget-title text-white mb-3 fs-6 text-uppercase fw-bold">Quick Access</h4>
                    <ul className="list-unstyled">
                      <li className="mb-2">
                        <Link href="/login" className="text-secondary text-decoration-none">
                          Client Sign In &rarr;
                        </Link>
                      </li>
                      <li className="mb-2">
                        <Link href="/register" className="text-success text-decoration-none fw-bold">
                          Start 14-Day Free Trial &rarr;
                        </Link>
                      </li>
                      <li className="mb-2">
                        <Link href="/dashboard" className="text-secondary text-decoration-none">
                          Demo Workspace
                        </Link>
                      </li>
                      <li className="mb-2">
                        <a href="https://api.webin10.in/api/docs" target="_blank" rel="noreferrer" className="text-secondary text-decoration-none">
                          Developer API Docs
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom py-4 border-top border-secondary border-opacity-25">
          <div className="row align-items-center">
            <div className="col-lg-6 text-center text-lg-start mb-3 mb-lg-0">
              <p className="mb-0 text-secondary small">
                &copy; {new Date().getFullYear()}{' '}
                <strong className="text-white">Webin10</strong>. All Rights Reserved. Indian GST & MSME Registered.
              </p>
            </div>
            <div className="col-lg-6 text-center text-lg-end">
              <ul className="list-inline mb-0 small">
                <li className="list-inline-item me-3">
                  <a href="#about" className="text-secondary text-decoration-none">
                    Terms & Conditions
                  </a>
                </li>
                <li className="list-inline-item me-3">
                  <a href="#about" className="text-secondary text-decoration-none">
                    Privacy Policy
                  </a>
                </li>
                <li className="list-inline-item">
                  <a href="mailto:webin10.in@gmail.com" className="text-secondary text-decoration-none">
                    Support Desk
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
