'use client';

import { useEffect, useState } from 'react';

export default function InternshipModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail === 'modal-internship') {
        setIsOpen(true);
        document.body.style.overflow = 'hidden';
      }
    };
    window.addEventListener('open-hrx-modal', handleOpen);
    return () => {
      window.removeEventListener('open-hrx-modal', handleOpen);
    };
  }, []);

  const closeModal = () => {
    setIsOpen(false);
    document.body.style.overflow = '';
  };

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
        closeModal();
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
    <div
      className={`modal-overlay ${isOpen ? 'active' : ''}`}
      id="modal-internship"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div className="modal-content" style={{ maxWidth: '500px' }}>
        <button type="button" className="modal-close-btn" onClick={closeModal} aria-label="Close">
          &times;
        </button>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', marginBottom: '1rem' }}>
          Apply for Internship
        </h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          Join HRX Tech Solutions. Submit your details below to apply for our internship program.
        </p>

        <form id="internship-form" className="contact-form" style={{ textAlign: 'left' }} onSubmit={handleSubmit}>
          <input type="text" name="website" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label className="form-label" htmlFor="intern-name">Full Name *</label>
            <input type="text" id="intern-name" name="Name" className="form-control" placeholder="Jane Doe" required />
          </div>

          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label className="form-label" htmlFor="intern-email">Email Address *</label>
            <input type="email" id="intern-email" name="Email" className="form-control" placeholder="jane@example.com" required />
          </div>

          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label className="form-label" htmlFor="intern-role">Role of Interest *</label>
            <select
              id="intern-role"
              name="Role"
              className="form-control"
              required
              defaultValue=""
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-glass)',
                color: 'var(--text-primary)',
                padding: '0.85rem 1.2rem',
                borderRadius: '8px',
                width: '100%',
              }}
            >
              <option value="" disabled>Select a role...</option>
              <option value="HR Operations">HR Operations</option>
              <option value="Software Development">Software Development</option>
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="Marketing">Marketing</option>
            </select>
          </div>

          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label className="form-label" htmlFor="intern-resume">Resume / CV *</label>
            <input
              type="file"
              id="intern-resume"
              name="Resume"
              className="form-control"
              accept=".pdf,.doc,.docx"
              required
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-glass)',
                color: 'var(--text-primary)',
                padding: '0.6rem',
                borderRadius: '8px',
                width: '100%',
              }}
            />
          </div>

          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label className="form-label" htmlFor="intern-message">Why do you want to join us? *</label>
            <textarea
              id="intern-message"
              name="Message"
              className="form-control"
              rows={4}
              placeholder="Tell us a little about yourself..."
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
                Submit Application <i className="fas fa-paper-plane"></i>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
