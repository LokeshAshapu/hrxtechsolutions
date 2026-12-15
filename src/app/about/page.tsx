import type { Metadata } from 'next';
import NeuralCanvas from '@/components/effects/NeuralCanvas';

export const metadata: Metadata = {
  title: 'About Us | HRX Tech Solutions',
  description:
    'HRX Tech Solutions is a global enterprise delivering integrated HR Outsourcing and Software Development structures to foster corporate stability and growth.',
};

export default function AboutPage() {
  return (
    <>
      <section className="section section-alt" style={{ padding: '6rem 0', textAlign: 'center', position: 'relative' }}>
        <div className="section-video-bg">
          <video autoPlay muted loop playsInline>
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-business-partners-analyzing-data-charts-42354-large.mp4"
              type="video/mp4"
            />
          </video>
          <div className="video-overlay" style={{ background: 'rgba(10, 25, 47, 0.75)' }}></div>
        </div>
        <NeuralCanvas />

        <div className="container">
          <span className="section-subtitle">Who We Are</span>
          <h1 className="section-title">Bridging Humans &amp; Technology</h1>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            HRX Tech Solutions is a global enterprise delivering integrated HR Outsourcing and Software
            Development structures to foster corporate stability and growth.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div data-aos="fade-right">
            <span className="section-subtitle">Our Heritage</span>
            <h2 className="section-title">Scaling Enterprises with Precision</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.05rem' }}>
              Founded on the philosophy that human talent and software execution are the two pillars of
              modern business, HRX Tech Solutions has built a reputational standard of excellence. We
              don&apos;t just provide services; we embed ourselves as partners in your strategic growth path.
            </p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
              By combining seasoned HR partners, compliance legalists, and elite full-stack developers, we
              bridge operational gaps for corporations scaling across boundaries.
            </p>

            <div className="about-metrics">
              <div className="metric-box">
                <div className="metric-num">98%</div>
                <div className="metric-lbl">Client Retention</div>
              </div>
              <div className="metric-box">
                <div className="metric-num">10+</div>
                <div className="metric-lbl">Years Industry Support</div>
              </div>
            </div>
          </div>

          <div data-aos="fade-left" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="stat-card" style={{ textAlign: 'left', padding: '2.5rem', borderLeft: '5px solid var(--accent)' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, marginBottom: '0.75rem' }}>
                <i className="fa-solid fa-bullseye text-gradient"></i> Our Mission
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                To deliver seamless, secure, and compliant workforce and digital solutions that enable
                enterprise structures to focus on scaling core business objectives.
              </p>
            </div>

            <div className="stat-card" style={{ textAlign: 'left', padding: '2.5rem', borderLeft: '5px solid var(--secondary)' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, marginBottom: '0.75rem' }}>
                <i className="fa-solid fa-eye text-gradient"></i> Our Vision
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                To be the world&apos;s most trusted integration partner for HR outsourcing and software
                engineering services, setting the standard for corporate reliability.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <span className="section-subtitle">Our Journey</span>
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '4rem' }}>
            Evolution &amp; Milestones
          </h2>

          <div className="process-timeline">
            <div className="timeline-item" data-aos="fade-right">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span style={{ fontWeight: 700, color: 'var(--accent)', fontFamily: 'var(--font-heading)' }}>2018</span>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, margin: '0.25rem 0' }}>
                  Inception &amp; HR Services Launch
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  HRX Tech Solutions launched operations with a primary focus on specialized talent acquisition and HR consulting.
                </p>
              </div>
            </div>
            <div className="timeline-item" data-aos="fade-left">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span style={{ fontWeight: 700, color: 'var(--accent)', fontFamily: 'var(--font-heading)' }}>2020</span>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, margin: '0.25rem 0' }}>
                  IT Services &amp; Software Division
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Due to client demand, we launched our full-stack software development division, specializing in Python custom modules.
                </p>
              </div>
            </div>
            <div className="timeline-item" data-aos="fade-right">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span style={{ fontWeight: 700, color: 'var(--accent)', fontFamily: 'var(--font-heading)' }}>2022</span>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, margin: '0.25rem 0' }}>
                  Compliance and Auditing Suite
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Developed complete systems for POSH audits and automated background check verification, serving major corporate clients.
                </p>
              </div>
            </div>
            <div className="timeline-item" data-aos="fade-left">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span style={{ fontWeight: 700, color: 'var(--accent)', fontFamily: 'var(--font-heading)' }}>2025</span>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, margin: '0.25rem 0' }}>
                  AI Overlays &amp; SaaS Integration
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Introduced custom machine learning and automated workflow extensions, integrating client structures to the cloud.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="section-subtitle">Values That Drive Us</span>
          <h2 className="section-title">The Foundation of Our Operations</h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '2rem',
              marginTop: '3rem',
              marginBottom: '5rem',
            }}
          >
            <div className="stat-card" style={{ textAlign: 'left', padding: '2.5rem' }}>
              <i className="fa-solid fa-shield-halved" style={{ fontSize: '2rem', color: 'var(--accent)', marginBottom: '1rem' }}></i>
              <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, marginBottom: '0.5rem' }}>Absolute Integrity</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                We maintain transparent compliance and code documentation protocols without compromise.
              </p>
            </div>
            <div className="stat-card" style={{ textAlign: 'left', padding: '2.5rem' }}>
              <i className="fa-solid fa-gauge-high" style={{ fontSize: '2rem', color: 'var(--accent)', marginBottom: '1rem' }}></i>
              <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, marginBottom: '0.5rem' }}>Continuous Innovation</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Always integrating the latest Python, JS, and cloud tech libraries to keep solutions efficient.
              </p>
            </div>
            <div className="stat-card" style={{ textAlign: 'left', padding: '2.5rem' }}>
              <i className="fa-solid fa-handshake-angle" style={{ fontSize: '2rem', color: 'var(--accent)', marginBottom: '1rem' }}></i>
              <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, marginBottom: '0.5rem' }}>Client Centricity</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                We adapt structures dynamically based on client scaling and user feedback cycles.
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '4rem',
              alignItems: 'center',
              marginTop: '4rem',
              marginBottom: '5rem',
            }}
          >
            <div
              data-aos="fade-right"
              style={{
                position: 'relative',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-premium)',
                border: '1px solid var(--border-glass)',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/static/images/group_discussion.png" alt="HRX Group Discussion" style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
            <div data-aos="fade-left">
              <span className="section-subtitle">Collaborative Spirit</span>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 700, marginBottom: '1.5rem' }}>
                Fostering Group Discussions &amp; Synergy
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                We believe the best technical strategies and operational frameworks are forged through direct
                human exchange. Our group discussions unite HR experts and developers to create solutions
                tailored to client needs.
              </p>
              <p style={{ color: 'var(--text-secondary)' }}>
                Regular workshops, client alignments, and security drills ensure our entire workspace remains
                aligned on elite execution standards.
              </p>
            </div>
          </div>

          <div style={{ marginTop: '6rem', borderTop: '1px solid var(--border-color)', paddingTop: '5rem' }}>
            <span className="section-subtitle" style={{ textAlign: 'center', display: 'block' }}>Executive Leadership</span>
            <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '4rem' }}>The Board of Directors</h2>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '4rem', flexWrap: 'wrap' }}>
              <div className="stat-card" data-aos="fade-up" style={{ maxWidth: '320px', textAlign: 'center', padding: '2.5rem 2rem' }}>
                <div
                  style={{
                    width: '180px',
                    height: '180px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    margin: '0 auto 1.5rem auto',
                    border: '3px solid var(--accent)',
                    boxShadow: 'var(--shadow-glow)',
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/static/images/chairperson.png" alt="P V V V U Surya Kumari" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                  P V V V U Surya Kumari
                </h4>
                <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>
                  Chairperson
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Steering HRX Tech Solutions with strategic vision, compliance integrity, and corporate governance excellence.
                </p>
              </div>

              <div className="stat-card" data-aos="fade-up" data-aos-delay="150" style={{ maxWidth: '320px', textAlign: 'center', padding: '2.5rem 2rem' }}>
                <div
                  style={{
                    width: '180px',
                    height: '180px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    margin: '0 auto 1.5rem auto',
                    border: '3px solid var(--accent)',
                    boxShadow: 'var(--shadow-glow)',
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/static/images/ceo.png" alt="Sai Satvik Panangipalli" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                  Sai Satvik Panangipalli
                </h4>
                <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>
                  Chief Executive Officer
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  Directing operational execution, engineering standards, and international client relationships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
