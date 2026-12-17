'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="floating-actions">
      <a
        href="https://wa.me/919110772468"
        className="floating-btn whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <i className="fab fa-whatsapp"></i>
      </a>
      <a href="tel:+919110772468" className="floating-btn" aria-label="Call Office">
        <i className="fas fa-phone"></i>
      </a>
      <a href="mailto:hr@hrxtechsolutions.com" className="floating-btn" aria-label="Email Us">
        <i className="fas fa-envelope"></i>
      </a>
      <Link
        href="/proctor"
        className="floating-btn"
        title="HRX Proctor Exam"
        aria-label="HRX Proctor Exam"
      >
        <i className="fas fa-shield-halved"></i>
      </Link>
      <a
        href="#"
        id="back-to-top"
        className={`floating-btn ${showBackToTop ? 'active' : ''}`}
        aria-label="Back to Top"
        onClick={scrollToTop}
      >
        <i className="fas fa-chevron-up"></i>
      </a>
    </div>
  );
}
