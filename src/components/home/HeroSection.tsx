'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import NeuralCanvas from '@/components/effects/NeuralCanvas';

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    gsap?: any;
  }
}

const SLIDES = [
  { line1: 'Your HR.', line2: 'Our Expertise.', sub: 'End-to-End HR Services.' },
  { line1: 'Your Code.', line2: 'Our Innovation.', sub: 'Software Development.' },
  { line1: 'Your Tech.', line2: 'Our Solutions.', sub: 'Enterprise IT Solutions.' },
  { line1: 'Your Vision.', line2: 'Our Transformation.', sub: 'Digital Transformation.' },
];

export default function HeroSection() {
  const line1Ref = useRef<HTMLSpanElement | null>(null);
  const line2Ref = useRef<HTMLSpanElement | null>(null);
  const typingRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const typingEl = typingRef.current;
    const heroLine1 = line1Ref.current;
    const heroLine2 = line2Ref.current;
    if (!typingEl || !heroLine1 || !heroLine2) return;

    let slideIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const type = () => {
      const currentSlide = SLIDES[slideIndex];
      const currentSub = currentSlide.sub;
      let delay = 150;

      if (isDeleting) {
        typingEl.textContent = currentSub.substring(0, charIndex - 1);
        charIndex--;
        delay = 60;
      } else {
        typingEl.textContent = currentSub.substring(0, charIndex + 1);
        charIndex++;
        delay = 120;
      }

      if (!isDeleting && charIndex === currentSub.length) {
        isDeleting = true;
        delay = 2500;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        slideIndex = (slideIndex + 1) % SLIDES.length;
        const nextSlide = SLIDES[slideIndex];

        if (window.gsap) {
          window.gsap.to([heroLine1, heroLine2], {
            opacity: 0,
            y: -10,
            duration: 0.35,
            onComplete: () => {
              heroLine1.textContent = nextSlide.line1;
              heroLine2.textContent = nextSlide.line2;
              window.gsap.to([heroLine1, heroLine2], {
                opacity: 1,
                y: 0,
                duration: 0.35,
              });
            },
          });
        } else {
          heroLine1.textContent = nextSlide.line1;
          heroLine2.textContent = nextSlide.line2;
        }
        delay = 500;
      }

      timer = setTimeout(type, delay);
    };

    timer = setTimeout(type, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero" style={{ position: 'relative' }}>
      <div className="section-video-bg">
        <video autoPlay muted loop playsInline>
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-business-people-working-in-a-modern-office-42340-large.mp4"
            type="video/mp4"
          />
        </video>
        <div className="video-overlay" style={{ background: 'rgba(10, 25, 47, 0.7)' }}></div>
      </div>
      <NeuralCanvas />

      <div className="container hero-grid">
        <div className="hero-content" data-aos="fade-right">
          <span className="section-subtitle">Pioneering Enterprise Growth</span>
          <h1>
            <span ref={line1Ref} id="hero-line1" style={{ display: 'inline-block', transition: 'opacity 0.3s ease' }}>
              Your HR.
            </span>
            <br />
            <span ref={line2Ref} id="hero-line2" style={{ display: 'inline-block', transition: 'opacity 0.3s ease' }}>
              Our Expertise.
            </span>
            <br />
            <span ref={typingRef} className="text-gradient" id="typing-text">
              Your Technology Partner.
            </span>
          </h1>
          <p>
            We empower organizations with End-to-End HR Management and Enterprise Software Solutions
            that drive growth, efficiency, and digital transformation.
          </p>
          <div className="hero-btns">
            <Link href="/contact" className="btn-premium btn-primary">
              Partner With Us <i className="fas fa-arrow-right"></i>
            </Link>
            <a href="#consultation" className="btn-premium btn-secondary">
              Book Free Consultation
            </a>
          </div>
        </div>

        <div className="hero-illustration" data-aos="fade-left" style={{ position: 'relative' }}>
          <div
            style={{
              position: 'relative',
              borderRadius: '30px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-premium)',
              border: '1px solid var(--border-glass)',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/static/images/team_working.png"
              alt="HRX Tech Solutions Team"
              style={{ width: '100%', height: 'auto', display: 'block', filter: 'brightness(0.95)' }}
            />
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(180deg, transparent 50%, rgba(10, 25, 47, 0.6) 100%)',
              }}
            ></div>
          </div>

          <div
            className="stat-card"
            style={{
              position: 'absolute',
              bottom: '-20px',
              left: '-20px',
              textAlign: 'left',
              padding: '1.5rem',
              maxWidth: '220px',
              backdropFilter: 'blur(20px)',
              borderColor: 'var(--accent)',
              boxShadow: 'var(--shadow-glow)',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            <div
              style={{
                width: '45px',
                height: '45px',
                borderRadius: '50%',
                background: 'rgba(0, 180, 216, 0.2)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                color: 'var(--accent)',
                fontSize: '1.25rem',
              }}
            >
              <i className="fas fa-check-circle"></i>
            </div>
            <div>
              <h5
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  lineHeight: 1.2,
                }}
              >
                Enterprise Grade
              </h5>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: 0 }}>
                SaaS &amp; RPO Standards
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
