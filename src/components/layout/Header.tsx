'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { applyAdaptiveLogo } from '@/lib/adaptiveLogo';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'HR Services' },
  { href: '/software', label: 'Software & IT' },
  { href: '/industries', label: 'Industries' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [menuOpen, setMenuOpen] = useState(false);
  const logoRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const saved = (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
    setTheme(saved);
    document.documentElement.setAttribute('data-theme', saved);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    applyAdaptiveLogo(logoRef.current, theme === 'dark' || scrolled);
  }, [theme, scrolled]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
    window.dispatchEvent(new Event('hrx-theme-changed'));
  };

  const openInternshipModal = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMenuOpen(false);
    window.dispatchEvent(new CustomEvent('open-hrx-modal', { detail: 'modal-internship' }));
  };

  return (
    <header className={`header-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-wrapper">
        <Link href="/" className="nav-logo" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={logoRef}
            src="/static/images/logo.png"
            alt="HRX Tech Solutions Logo"
            className="logo-header"
            style={{ height: '48px', width: 'auto', maxWidth: '210px', objectFit: 'contain' }}
          />
        </Link>

        <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link href={item.href} className={`nav-link ${isActive ? 'active' : ''}`}>
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <a
              href="#"
              className="nav-link"
              style={{ color: 'var(--accent)', fontWeight: 600, whiteSpace: 'nowrap' }}
              onClick={openInternshipModal}
            >
              Apply Internship
            </a>
          </li>
        </ul>

        <div className="nav-actions">
          <button
            id="theme-toggle"
            type="button"
            className="theme-toggle-btn"
            aria-label="Toggle Dark Mode"
            onClick={toggleTheme}
            suppressHydrationWarning
          >
            <i className={theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon'}></i>
          </button>
          <Link
            href="/proctor"
            className="btn-premium btn-secondary nav-cta-btn"
          >
            <i className="fas fa-shield-halved"></i> Proctor Exam
          </Link>
          <Link href="/contact" className="btn-premium btn-primary nav-cta-btn">
            Get In Touch
          </Link>

          <button
            type="button"
            className={`mobile-toggle ${menuOpen ? 'active' : ''}`}
            id="mobile-menu-toggle"
            aria-label="Toggle Mobile Menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
