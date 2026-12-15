'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { applyAdaptiveLogo } from '@/lib/adaptiveLogo';

export default function Footer() {
  const logoRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    applyAdaptiveLogo(logoRef.current, true);
  }, []);

  const handleNewsletter = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
    e.currentTarget.reset();
  };

  return (
    <footer className="footer-main">
      <div className="container footer-grid">
        <div className="footer-col">
          <Link href="/" style={{ display: 'inline-block', marginBottom: '1.5rem' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              ref={logoRef}
              src="/static/images/logo.png"
              alt="HRX Logo"
              className="logo-footer"
              style={{ height: '48px', width: 'auto' }}
            />
          </Link>
          <p style={{ marginBottom: '1.5rem', lineHeight: 1.7 }}>
            Enterprise End-to-End HR Outsourcing and Custom Software Development Partner.
          </p>
          <div className="footer-socials">
            <a href="#" className="social-circle" aria-label="Facebook">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" className="social-circle" aria-label="Twitter">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="social-circle" aria-label="LinkedIn">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="#" className="social-circle" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h5>Our Services</h5>
          <ul>
            <li><Link href="/services">Talent Acquisition</Link></li>
            <li><Link href="/services">Payroll Management</Link></li>
            <li><Link href="/services">Compliance &amp; POSH</Link></li>
            <li><Link href="/services">Sales &amp; Marketing</Link></li>
            <li><Link href="/software">Custom ERP/CRM</Link></li>
            <li><Link href="/software">AI &amp; ML Development</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>Quick Links</h5>
          <ul>
            <li><Link href="/about">About Company</Link></li>
            <li><Link href="/industries">Industries Served</Link></li>
            <li><Link href="/case-studies">Case Studies</Link></li>
            <li><Link href="/blog">Insights &amp; Blog</Link></li>
            <li><Link href="/contact">Contact HRX</Link></li>
            <li>
              <Link href="/proctor">HRX Proctor Exam</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>Newsletter</h5>
          <p>Subscribe to our enterprise insight briefings.</p>
          <form className="newsletter-form" onSubmit={handleNewsletter}>
            <input type="email" className="form-control" placeholder="corporate@email.com" required suppressHydrationWarning />
            <button
              type="submit"
              className="btn-premium btn-primary"
              style={{ padding: '0.85rem 1.2rem' }}
              aria-label="Subscribe"
              suppressHydrationWarning
            >
              <i className="fas fa-paper-plane"></i>
            </button>
          </form>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; 2026 HRX Tech Solutions. All rights reserved.</p>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="#" style={{ color: '#94A3B8', textDecoration: 'none' }}>Privacy Policy</a>
          <a href="#" style={{ color: '#94A3B8', textDecoration: 'none' }}>Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}
