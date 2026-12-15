'use client';

import { useEffect, useRef, useState } from 'react';

const STATS = [
  { icon: 'fa-solid fa-briefcase', target: 500, suffix: '+', label: 'Projects Delivered', delay: '100' },
  { icon: 'fa-solid fa-globe', target: 100, suffix: '+', label: 'Global Clients', delay: '200' },
  { icon: 'fa-solid fa-smile-beam', target: 98, suffix: '%', label: 'Client Satisfaction', delay: '300' },
  { icon: 'fa-solid fa-user-tie', target: 50, suffix: '+', label: 'HR Specialists', delay: '400' },
  { icon: 'fa-solid fa-building', target: 10, suffix: '+', label: 'Industries Covered', delay: '500' },
];

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [counts, setCounts] = useState<number[]>(STATS.map(() => 0));
  const startedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const runCounters = () => {
      const duration = 2000;
      const stepTime = 30;
      const steps = duration / stepTime;

      STATS.forEach((stat, idx) => {
        const increment = stat.target / steps;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= stat.target) {
            setCounts((prev) => {
              const next = [...prev];
              next[idx] = stat.target;
              return next;
            });
            clearInterval(timer);
          } else {
            setCounts((prev) => {
              const next = [...prev];
              next[idx] = Math.floor(current);
              return next;
            });
          }
        }, stepTime);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true;
            runCounters();
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="section section-alt stats-section">
      <div className="container stats-grid">
        {STATS.map((stat, idx) => (
          <div key={stat.label} className="stat-card" data-aos="zoom-in" data-aos-delay={stat.delay}>
            <div className="stat-icon">
              <i className={stat.icon}></i>
            </div>
            <div className="stat-number">
              {counts[idx]}
              {startedRef.current && counts[idx] >= stat.target ? stat.suffix : ''}
            </div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
