'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setSubmitting(true);

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      const json = await response.json();
      if (response.ok) {
        alert('Application submitted successfully!');
        form.reset();
      } else {
        alert(json.message || 'Something went wrong!');
      }
    } catch {
      alert('Something went wrong! Please check your network connection.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="section section-alt" style={{ padding: '5rem 0', textAlign: 'center' }}>
        <div className="container">
          <span className="section-subtitle">Reach Out</span>
          <h1 className="section-title">Let&apos;s Connect</h1>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Our corporate advisory and technology offices are ready to review your project specs.
          </p>
        </div>
      </section>

      <section id="consultation" className="section">
        <div className="container contact-wrapper">
          <div data-aos="fade-right">
            <span className="section-subtitle">Office Information</span>
            <h2 className="section-title" style={{ fontSize: '2.25rem' }}>
              Enterprise Headquarters
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>
              Connect with our key accounts team for service estimates, compliance audits, or software
              consulting contracts.
            </p>

            <div className="contact-info-cards">
              <div className="contact-info-card">
                <i className="fas fa-location-dot"></i>
                <div>
                  <h5>Location</h5>
                  <p>Delhi | Hyderabad | Visakhapatnam</p>
                </div>
              </div>
              <div className="contact-info-card">
                <i className="fas fa-envelope"></i>
                <div>
                  <h5>Email Support</h5>
                  <p>
                    <a href="mailto:hr@hrxtechsolutions.com">hr@hrxtechsolutions.com</a>
                  </p>
                </div>
              </div>
              <div className="contact-info-card">
                <i className="fas fa-phone"></i>
                <div>
                  <h5>Direct Calling</h5>
                  <p>
                    <a href="tel:+919110772468">+91 91107 72468</a>
                  </p>
                </div>
              </div>
              <div className="contact-info-card">
                <i className="fas fa-clock"></i>
                <div>
                  <h5>Business Hours</h5>
                  <p>
                    Monday - Friday: 9:00 AM - 6:00 PM IST
                    <br />
                    Saturday - Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-container" data-aos="fade-left">
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, marginBottom: '1.5rem' }}>
              Send a Message
            </h3>

            <form className="contact-form" onSubmit={handleSubmit}>
              <input type="text" name="website" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-name">Full Name *</label>
                  <input type="text" id="contact-name" name="name" className="form-control" placeholder="John Doe" required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-email">Email Address *</label>
                  <input type="email" id="contact-email" name="email" className="form-control" placeholder="john@enterprise.com" required />
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-phone">Phone Number</label>
                  <input type="tel" id="contact-phone" name="phone" className="form-control" placeholder="+1 (555) 019-9234" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-subject">Subject *</label>
                  <input type="text" id="contact-subject" name="subject" className="form-control" placeholder="HR Outsourcing, ERP Dev" required />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">Detailed Requirements *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="form-control"
                  rows={6}
                  placeholder="Provide a summary of your organization's required services..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn-premium btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Submitting...
                  </>
                ) : (
                  <>
                    Submit Inquiry <i className="fas fa-paper-plane"></i>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        <div className="container">
          <div className="map-container" data-aos="fade-up">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.428257005072!2d-73.98731968459383!3d40.754900979326884!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1626359000000!5m2!1sen!2sus"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
}
