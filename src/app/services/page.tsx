import type { Metadata } from 'next';
import Link from 'next/link';
import NeuralCanvas from '@/components/effects/NeuralCanvas';

export const metadata: Metadata = {
  title: 'HR Services | HRX Tech Solutions',
  description:
    'Streamline human capital administration, legal compliance, and talent pipelines with enterprise-grade HR outsourcing solutions.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="section section-alt" style={{ padding: '6rem 0', textAlign: 'center', position: 'relative' }}>
        <div className="section-video-bg">
          <video autoPlay muted loop playsInline>
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-business-people-meeting-and-shaking-hands-42352-large.mp4"
              type="video/mp4"
            />
          </video>
          <div className="video-overlay" style={{ background: 'rgba(10, 25, 47, 0.75)' }}></div>
        </div>
        <NeuralCanvas />

        <div className="container">
          <span className="section-subtitle">Operational Excellence</span>
          <h1 className="section-title">End-to-End HR Outsourcing</h1>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Streamline human capital administration, legal compliance, and talent pipelines with enterprise-grade solutions.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
            <div data-aos="fade-right">
              <span className="section-subtitle">Strategic HR Partnership</span>
              <h2 className="section-title">Scale Globally. Comply Locally.</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', marginBottom: '1.5rem' }}>
                Managing human resources across multiple legal and regional boundaries poses a continuous
                challenge. HRX acts as your dedicated operations buffer, translating regulatory frameworks and
                scaling payroll securely.
              </p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                From setting up POSH Internal Committees to conducting background check operations and organizing
                workforce tracking databases, our specialists handle the operational overhead so your core teams
                can focus on product execution.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(0,180,216,0.1)',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      color: 'var(--accent)',
                    }}
                  >
                    <i className="fas fa-gavel"></i>
                  </div>
                  <div>
                    <h5 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600 }}>100% Compliant Onboarding</h5>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      Automated verification check grids and contract compliance frameworks.
                    </p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(0,180,216,0.1)',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      color: 'var(--accent)',
                    }}
                  >
                    <i className="fas fa-hand-holding-dollar"></i>
                  </div>
                  <div>
                    <h5 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600 }}>Managed Payroll &amp; Taxes</h5>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      Direct deposits, tax compliance, benefits, and local insurance administration.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="stat-card" data-aos="fade-left" style={{ textAlign: 'left', padding: '3rem' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, marginBottom: '1.5rem' }}>
                <i className="fa-solid fa-list-check text-gradient"></i> HR Scope of Services
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                  <h5 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--accent)' }}>
                    Talent Acquisition &amp; RPO
                  </h5>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Full lifecycle recruitment pipelines targeting tech and administrative specialists.
                  </p>
                </div>
                <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                  <h5 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--accent)' }}>
                    Sales &amp; Marketing Outsourcing
                  </h5>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    We drive your sales, handle targeting, lead generation, client outreach, marketing
                    campaigns, and brand growth to accelerate your business.
                  </p>
                </div>
                <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                  <h5 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--accent)' }}>
                    Compliance &amp; POSH Operations
                  </h5>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Policy creation, committee setup, and compulsory organizational training schedules.
                  </p>
                </div>
                <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                  <h5 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--accent)' }}>
                    Employee lifecycle &amp; Auditing
                  </h5>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Document management, employee handbooks, exit interviews, and compliance risk checks.
                  </p>
                </div>
                <div>
                  <h5 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--accent)' }}>
                    Virtual HR &amp; Dedicated Partners
                  </h5>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    On-demand HR advisory panels and account managers dedicated to your organization.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div
          className="container"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '4rem', alignItems: 'center' }}
        >
          <div data-aos="fade-right">
            <span className="section-subtitle">Rigorous Evaluations</span>
            <h2 className="section-title">Professional Candidate Interviews</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.05rem' }}>
              We carry out rigorous assessments and panel structures to source top-tier assets. Our structured
              behavioral evaluations ensure candidate placement accuracy exceeds 95%.
            </p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              We handle full lifecycle operations: initial phone checks, live coding tasks for developer
              prospects, POSH checks, and background verifications.
            </p>
            <Link href="/proctor" className="btn-premium btn-secondary">
              <i className="fas fa-shield-halved"></i> Launch HRX Proctor Exam
            </Link>
          </div>
          <div
            data-aos="fade-left"
            style={{
              position: 'relative',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-premium)',
              border: '1px solid var(--border-glass)',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/static/images/hr_interview.png"
              alt="HR Executive Interview Candidate"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
      </section>

      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2 className="section-title">Modernize Your Human Resources Today</h2>
          <p className="section-desc" style={{ margin: '0 auto 2.5rem auto' }}>
            Book a consultation with our senior HR management team and legal auditors.
          </p>
          <Link href="/contact" className="btn-premium btn-primary">
            Schedule Free Audit Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
