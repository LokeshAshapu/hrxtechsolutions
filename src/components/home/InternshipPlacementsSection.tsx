'use client';

import Link from 'next/link';

const PROGRAM_PILLARS = [
  {
    icon: 'fa-solid fa-laptop-code',
    title: 'Hands-On Internships',
    description:
      'Gain real-world experience working alongside HRX engineers and HR specialists across Software Development, HR Operations, UI/UX Design, and Marketing.',
    delay: undefined,
  },
  {
    icon: 'fa-solid fa-shield-halved',
    title: 'Proctored Skill Assessments',
    description:
      'Complete transparent, AI-proctored technical and aptitude evaluations on HRX Proctor to benchmark your readiness for client and internal teams.',
    delay: '100',
  },
  {
    icon: 'fa-solid fa-briefcase',
    title: 'Direct Placement Pathways',
    description:
      'Receive structured mentorship, performance reviews, and interview preparation leading to full-time placement opportunities within HRX and partner enterprises.',
    delay: '200',
  },
];

export default function InternshipPlacementsSection() {
  const openInternshipModal = () => {
    window.dispatchEvent(new CustomEvent('open-hrx-modal', { detail: 'modal-internship' }));
  };

  return (
    <section id="internships-placements" className="section">
      <div className="container">
        <span className="section-subtitle">Careers &amp; Talent Program</span>
        <h2 className="section-title">Internal Internships &amp; Placements</h2>
        <p className="section-desc">
          Our internal talent pipeline prepares emerging professionals through live enterprise
          projects, proctored assessments, and structured placement support.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            marginBottom: '3rem',
          }}
        >
          {PROGRAM_PILLARS.map((item) => (
            <div
              key={item.title}
              className="stat-card"
              data-aos="fade-up"
              {...(item.delay ? { 'data-aos-delay': item.delay } : {})}
              style={{ textAlign: 'left', padding: '2.75rem 2rem' }}
            >
              <i
                className={item.icon}
                style={{ fontSize: '2.25rem', color: 'var(--accent)', marginBottom: '1.25rem' }}
              ></i>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                {item.title}
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.65 }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            type="button"
            className="btn-premium btn-primary"
            onClick={openInternshipModal}
          >
            Apply for Internship <i className="fas fa-arrow-right"></i>
          </button>
          <Link href="/proctor" className="btn-premium btn-secondary">
            <i className="fas fa-shield-halved"></i> Candidate Assessment Portal
          </Link>
        </div>
      </div>
    </section>
  );
}
