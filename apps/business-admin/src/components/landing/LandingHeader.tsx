'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface LandingHeaderProps {
  logoUrl?: string | null;
  appName?: string;
  tenantId?: string | null;
  tenantName?: string | null;
}

export default function LandingHeader({
  logoUrl,
  appName = 'Webin10',
  tenantId,
  tenantName,
}: LandingHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="header-style-two">
      <nav
        className={`navbar navbar-common mobile-sidenav navbar-default validnavs navbar-fixed dark no-background nav-border-2 ${
          isScrolled ? 'sticked' : ''
        }`}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 999,
          backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(12px)',
          boxShadow: isScrolled ? '0 10px 30px rgba(0,0,0,0.06)' : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        <div className="container d-flex justify-content-between align-items-center">
          {/* Header Brand Logo */}
          <div className="navbar-header">
            <button
              type="button"
              className="navbar-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation"
            >
              <i className="fa fa-bars"></i>
            </button>
            <Link className="navbar-brand d-flex align-items-center gap-2" href="/">
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt={appName}
                  style={{ maxHeight: '42px', width: 'auto', objectFit: 'contain' }}
                />
              ) : (
                <img
                  src="/landing/assets/img/logo.png"
                  alt={appName}
                  style={{ maxHeight: '42px', width: 'auto', objectFit: 'contain' }}
                />
              )}
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className={`collapse navbar-collapse ${mobileMenuOpen ? 'show d-block' : ''}`} id="navbar-menu">
            <ul className="nav navbar-nav navbar-center" style={{ margin: '0 auto' }}>
              <li>
                <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
              </li>
              <li>
                <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
              </li>
              <li>
                <a href="#services" onClick={() => setMobileMenuOpen(false)}>Modules</a>
              </li>
              <li>
                <a href="#why-choose" onClick={() => setMobileMenuOpen(false)}>Why Webin10</a>
              </li>
              <li>
                <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
              </li>
              <li>
                <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Reviews</a>
              </li>
            </ul>
          </div>

          {/* Header Action Buttons */}
          <div className="attr-right">
            <div className="attr-nav flex" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {tenantId ? (
                <Link
                  href="/dashboard"
                  className="btn btn-style-one circle"
                  style={{ padding: '10px 22px', fontSize: '13px' }}
                >
                  Dashboard ({tenantName || 'Workspace'}) &rarr;
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    style={{
                      fontSize: '13px',
                      fontWeight: 700,
                      color: '#1e293b',
                      padding: '8px 16px',
                      textDecoration: 'none',
                    }}
                  >
                    Client Login
                  </Link>
                  <Link
                    href="/register"
                    className="btn btn-style-one circle"
                    style={{ padding: '10px 24px', fontSize: '13px' }}
                  >
                    Start Free Trial
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            className="overlay-screen active"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0,0,0,0.5)',
              zIndex: 990,
            }}
          />
        )}
      </nav>
    </header>
  );
}
