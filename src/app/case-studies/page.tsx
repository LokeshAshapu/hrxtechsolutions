import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Case Studies | HRX Tech Solutions',
  description:
    'Review how we modernized workflows and consolidated compliance portfolios for global corporate clients.',
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="section section-alt" style={{ padding: '5rem 0', textAlign: 'center' }}>
        <div className="container">
          <span className="section-subtitle">Impact &amp; Metrics</span>
          <h1 className="section-title">Case Studies</h1>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Review how we modernized workflows and consolidated compliance portfolios for global corporate clients.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="case-grid">
            <div className="case-card" data-aos="fade-up">
              <div className="case-img-container">
                <i className="fa-solid fa-users"></i>
              </div>
              <div className="case-body">
                <span className="case-tag">HR Outsourcing</span>
                <h3>Scaling Operations for FinTech Scaleup</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  <strong>Challenge:</strong> Client expanded to 3 new regions without localized HR legal
                  representation, triggering regulatory friction.
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  <strong>Solution:</strong> Setup virtual HR panels and automated verification loops.
                  Handled payroll, benefits tax compliance and POSH setups.
                </p>
                <div className="case-metric">
                  <div>
                    <div className="metric-value">48 Hours</div>
                    <div className="metric-desc">Onboarding time</div>
                  </div>
                  <div>
                    <div className="metric-value">100%</div>
                    <div className="metric-desc">Compliance Score</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="case-card" data-aos="fade-up" data-aos-delay="100">
              <div className="case-img-container" style={{ background: 'linear-gradient(135deg, #005F73, #0A9396)' }}>
                <i className="fa-solid fa-server"></i>
              </div>
              <div className="case-body">
                <span className="case-tag">Software Development</span>
                <h3>Legacy ERP Overhaul &amp; Cloud Migration</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  <strong>Challenge:</strong> Client&apos;s databases suffered performance loss during billing
                  spikes, hindering invoicing and dashboard views.
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  <strong>Solution:</strong> Re-wrote ERP API gateways using Flask microservices, optimized
                  query caching, and migrated files to cloud nodes.
                </p>
                <div className="case-metric">
                  <div>
                    <div className="metric-value">4.2x</div>
                    <div className="metric-desc">Speed Increase</div>
                  </div>
                  <div>
                    <div className="metric-value">0%</div>
                    <div className="metric-desc">Data Loss Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
