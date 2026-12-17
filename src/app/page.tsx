import Link from 'next/link';
import HeroSection from '@/components/home/HeroSection';
import StatsSection from '@/components/home/StatsSection';
import ShowcaseModals from '@/components/home/ShowcaseModals';
import InternshipPlacementsSection from '@/components/home/InternshipPlacementsSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />

      {/* Business Verticals Section */}
      <section className="section">
        <div className="container">
          <span className="section-subtitle">Core Business Pillars</span>
          <h2 className="section-title">Our Solutions Drive Innovation</h2>
          <p className="section-desc">
            HRX Tech Solutions bridges organizational operations and technological scalability under a
            single, unified banner.
          </p>

          <div className="verticals-grid">
            <div className="vertical-card" data-aos="fade-up">
              <div>
                <div className="vertical-icon">
                  <i className="fa-solid fa-users-gear"></i>
                </div>
                <h3>End-to-End HR Services</h3>
                <p>
                  Complete strategic and operational HR solutions to scale and optimize your human capital.
                </p>
                <ul className="vertical-features">
                  <li><i className="fas fa-check-circle"></i> Recruitment Process Outsourcing (RPO)</li>
                  <li><i className="fas fa-check-circle"></i> HR Operations, Payroll &amp; Compliance</li>
                  <li><i className="fas fa-check-circle"></i> Sales &amp; Marketing Outsourcing</li>
                  <li><i className="fas fa-check-circle"></i> Training &amp; Performance Management</li>
                  <li><i className="fas fa-check-circle"></i> POSH Compliance &amp; HR Audits</li>
                  <li><i className="fas fa-check-circle"></i> Dedicated Virtual HR Partners</li>
                </ul>
              </div>
              <Link href="/services" className="btn-premium btn-secondary">
                Explore HR Services
              </Link>
            </div>

            <div className="vertical-card" data-aos="fade-up" data-aos-delay="200">
              <div>
                <div className="vertical-icon">
                  <i className="fa-solid fa-code"></i>
                </div>
                <h3>Software Development &amp; IT</h3>
                <p>Modern application frameworks and automation modules crafted for business agility.</p>
                <ul className="vertical-features">
                  <li><i className="fas fa-check-circle"></i> Custom Software &amp; Web Development</li>
                  <li><i className="fas fa-check-circle"></i> Enterprise ERP &amp; CRM Integrations</li>
                  <li><i className="fas fa-check-circle"></i> AI, Machine Learning &amp; Automation</li>
                  <li><i className="fas fa-check-circle"></i> Cloud Migration &amp; Python Solutions</li>
                  <li><i className="fas fa-check-circle"></i> UI/UX Design &amp; Ongoing API Support</li>
                </ul>
              </div>
              <Link href="/software" className="btn-premium btn-secondary">
                Explore IT Solutions
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose HRX & Infographics */}
      <section className="section section-alt">
        <div className="container">
          <span className="section-subtitle">Why Choose HRX</span>
          <h2 className="section-title">The Enterprise Advantage</h2>
          <p className="section-desc">
            We combine elite professional consultants with premium tools to deliver exceptional operations.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2rem',
            }}
          >
            <div className="stat-card" data-aos="fade-up" style={{ textAlign: 'left', padding: '3rem 2rem' }}>
              <i
                className="fa-solid fa-medal"
                style={{ fontSize: '2.5rem', color: 'var(--accent)', marginBottom: '1.5rem' }}
              ></i>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                Experienced Professionals
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                Our staff has decades of combined experience managing Fortune 500 company structures.
              </p>
            </div>
            <div
              className="stat-card"
              data-aos="fade-up"
              data-aos-delay="100"
              style={{ textAlign: 'left', padding: '3rem 2rem' }}
            >
              <i
                className="fa-solid fa-cubes"
                style={{ fontSize: '2.5rem', color: 'var(--accent)', marginBottom: '1.5rem' }}
              ></i>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                End-to-End Solutions
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                From initial setup and audits to database and custom app management, we cover all layers.
              </p>
            </div>
            <div
              className="stat-card"
              data-aos="fade-up"
              data-aos-delay="200"
              style={{ textAlign: 'left', padding: '3rem 2rem' }}
            >
              <i
                className="fa-solid fa-headset"
                style={{ fontSize: '2.5rem', color: 'var(--accent)', marginBottom: '1.5rem' }}
              ></i>
              <h4 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                Dedicated Support
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                We provide round-the-clock premium technical support and client relations accounts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Process (Interactive Timeline) */}
      <section className="section">
        <div className="container">
          <span className="section-subtitle">Operational Roadmap</span>
          <h2 className="section-title" style={{ textAlign: 'center' }}>
            Our Process
          </h2>

          <div className="process-timeline">
            <div className="timeline-item" data-aos="fade-right">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4 style={{ fontFamily: 'var(--font-heading)', marginBottom: '0.5rem', fontWeight: 600 }}>
                  1. Discovery &amp; Analysis
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  We inspect your ongoing infrastructure, workflows, and resource requirements.
                </p>
              </div>
            </div>
            <div className="timeline-item" data-aos="fade-left">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4 style={{ fontFamily: 'var(--font-heading)', marginBottom: '0.5rem', fontWeight: 600 }}>
                  2. Custom Consultation
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  We deliver detailed architectural suggestions, staffing suggestions, and estimates.
                </p>
              </div>
            </div>
            <div className="timeline-item" data-aos="fade-right">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4 style={{ fontFamily: 'var(--font-heading)', marginBottom: '0.5rem', fontWeight: 600 }}>
                  3. Strategic Execution
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Our engineers write the code and our HR experts implement operational compliance.
                </p>
              </div>
            </div>
            <div className="timeline-item" data-aos="fade-left">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4 style={{ fontFamily: 'var(--font-heading)', marginBottom: '0.5rem', fontWeight: 600 }}>
                  4. Continuous Optimization
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Post-launch support and regular analytics reports to ensure operations run smoothly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ShowcaseModals />

      <InternshipPlacementsSection />

      {/* CTA Section */}
      <section className="section" style={{ padding: 0 }}>
        <div className="cta" data-aos="zoom-in">
          <h2>Let&apos;s Build the Future Together</h2>
          <p>
            Partner with HRX Tech Solutions to modernize your workforce compliance and software environments.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            <Link
              href="/contact"
              className="btn-premium btn-primary"
              style={{ background: 'white', color: '#0A192F' }}
            >
              Request Proposal <i className="fas fa-paper-plane"></i>
            </Link>
            <Link href="/contact" className="btn-premium btn-secondary">
              Contact HRX
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
