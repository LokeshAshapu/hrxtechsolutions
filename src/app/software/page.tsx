import type { Metadata } from 'next';
import Link from 'next/link';
import NeuralCanvas from '@/components/effects/NeuralCanvas';

export const metadata: Metadata = {
  title: 'Software & IT Solutions | HRX Tech Solutions',
  description:
    'Leverage cutting-edge Python architectures, custom ERP/HRMS systems, and automated machine learning overlays.',
};

export default function SoftwarePage() {
  return (
    <>
      <section className="section section-alt" style={{ padding: '6rem 0', textAlign: 'center', position: 'relative' }}>
        <div className="section-video-bg">
          <video autoPlay muted loop playsInline>
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-coding-screen-with-fast-binary-code-flows-42774-large.mp4"
              type="video/mp4"
            />
          </video>
          <div className="video-overlay" style={{ background: 'rgba(10, 25, 47, 0.75)' }}></div>
        </div>
        <NeuralCanvas />

        <div className="container">
          <span className="section-subtitle">Digital Transformation</span>
          <h1 className="section-title">Enterprise Software Development</h1>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Leverage cutting-edge Python architectures, custom ERP/HRMS systems, and automated machine learning overlays.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '4rem', alignItems: 'start' }}>
            <div className="stat-card" data-aos="fade-right" style={{ textAlign: 'left', padding: '3rem' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, marginBottom: '1.5rem' }}>
                <i className="fa-solid fa-laptop-code text-gradient"></i> Core Engineering Portfolio
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
                <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                  <h5 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--accent)' }}>
                    Custom ERP, CRM &amp; HRMS Suites
                  </h5>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    Tailored administrative dashboards, database tracking tools, and employee directories that
                    integrate smoothly with existing company structures.
                  </p>
                </div>
                <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                  <h5 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--accent)' }}>
                    AI &amp; Data Analytics Overlays
                  </h5>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    Implement predictive reporting, automation layers, classification setups, and pipeline checks
                    using Python machine learning libraries.
                  </p>
                </div>
                <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                  <h5 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--accent)' }}>
                    Cloud Infrastructures &amp; Migrations
                  </h5>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    Scale secure virtual machines, configure web application firewalls, build Docker structures,
                    and deploy on Hostinger/AWS/GCP ecosystems.
                  </p>
                </div>
                <div>
                  <h5 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--accent)' }}>
                    Full Stack Python/JS Development
                  </h5>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                    High performance backends written in Python (Flask/Django) paired with responsive frontends
                    built on HTML5, CSS3, and JavaScript.
                  </p>
                </div>
              </div>
            </div>

            <div data-aos="fade-left">
              <span className="section-subtitle">Technology Standards</span>
              <h2 className="section-title">Robust. Modern. Secure.</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', marginBottom: '1.5rem' }}>
                Legacy structures eventually slow down business workflows. We write modular, well-documented
                code that handles enterprise workload peaks without performance drop-off.
              </p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                Using strict unit testing frameworks, clean separation of concerns, and regular security audits,
                our development pipelines guarantee release reliability.
              </p>

              <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, marginBottom: '1rem' }}>
                Our Tech Stack Focus
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2rem' }}>
                <span style={{ backgroundColor: 'rgba(0,180,216,0.1)', color: 'var(--accent)', padding: '0.4rem 0.8rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 600 }}>
                  <i className="fab fa-python"></i> Python (Flask/Django)
                </span>
                <span style={{ backgroundColor: 'rgba(0,180,216,0.1)', color: 'var(--accent)', padding: '0.4rem 0.8rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 600 }}>
                  <i className="fab fa-js"></i> JavaScript / ES6
                </span>
                <span style={{ backgroundColor: 'rgba(0,180,216,0.1)', color: 'var(--accent)', padding: '0.4rem 0.8rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 600 }}>
                  <i className="fa-solid fa-database"></i> SQLite / PostgreSQL
                </span>
                <span style={{ backgroundColor: 'rgba(0,180,216,0.1)', color: 'var(--accent)', padding: '0.4rem 0.8rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 600 }}>
                  <i className="fab fa-docker"></i> Docker / Cloud VMs
                </span>
                <span style={{ backgroundColor: 'rgba(0,180,216,0.1)', color: 'var(--accent)', padding: '0.4rem 0.8rem', borderRadius: '50px', fontSize: '0.8rem', fontWeight: 600 }}>
                  <i className="fa-solid fa-gears"></i> REST APIs / Webhooks
                </span>
              </div>

              <Link href="/contact" className="btn-premium btn-primary">
                Start Technical Scoping
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <span className="section-subtitle">Software Engineering Roadmap</span>
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '4rem' }}>
            Development Lifecycle
          </h2>

          <div className="process-timeline">
            <div className="timeline-item" data-aos="fade-right">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, marginBottom: '0.25rem' }}>
                  1. Scoping &amp; Spec Sheets
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Meticulous requirements gathering, mapping out entity-relationship diagrams and user story scopes.
                </p>
              </div>
            </div>
            <div className="timeline-item" data-aos="fade-left">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, marginBottom: '0.25rem' }}>
                  2. UI/UX Wireframing
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Building high-fidelity interactive mockups using premium typography and corporate alignment guidelines.
                </p>
              </div>
            </div>
            <div className="timeline-item" data-aos="fade-right">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, marginBottom: '0.25rem' }}>
                  3. Iterative Development
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Sprint schedules writing clean code blocks, executing testing scripts and code reviews.
                </p>
              </div>
            </div>
            <div className="timeline-item" data-aos="fade-left">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, marginBottom: '0.25rem' }}>
                  4. Deployment &amp; Maintenance
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Cloud configuration, SSL setup, and transition training followed by proactive system monitoring.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
