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
      <div className="modal-content" style={{ maxWidth: '480px', padding: '1.75rem 2rem' }}>
        <button type="button" className="modal-close-btn" style={{ top: '1rem', right: '1.25rem', fontSize: '1.35rem' }} onClick={closeModal} aria-label="Close">
          &times;
        </button>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', marginBottom: '0.35rem' }}>
          Apply for Internship
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.9rem', lineHeight: 1.45 }}>
          Join HRX Tech Solutions. Submit your details below to apply for our internship program.
        </p>

        <form id="internship-form" className="contact-form" style={{ textAlign: 'left' }} onSubmit={handleSubmit}>
          <input type="text" name="website" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

          <div className="form-group" style={{ marginBottom: '0.65rem' }}>
            <label className="form-label" htmlFor="intern-name" style={{ fontSize: '0.78rem', marginBottom: '0.25rem' }}>Full Name *</label>
            <input type="text" id="intern-name" name="Name" className="form-control" placeholder="Jane Doe" required style={{ padding: '0.55rem 0.9rem', fontSize: '0.85rem' }} />
          </div>

          <div className="form-group" style={{ marginBottom: '0.65rem' }}>
            <label className="form-label" htmlFor="intern-email" style={{ fontSize: '0.78rem', marginBottom: '0.25rem' }}>Email Address *</label>
            <input type="email" id="intern-email" name="Email" className="form-control" placeholder="jane@example.com" required style={{ padding: '0.55rem 0.9rem', fontSize: '0.85rem' }} />
          </div>

          <div className="form-group" style={{ marginBottom: '0.65rem' }}>
            <label className="form-label" htmlFor="intern-role" style={{ fontSize: '0.78rem', marginBottom: '0.25rem' }}>Role of Interest *</label>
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
                padding: '0.55rem 0.9rem',
                fontSize: '0.85rem',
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

          <div className="form-group" style={{ marginBottom: '0.65rem' }}>
            <label className="form-label" htmlFor="intern-resume" style={{ fontSize: '0.78rem', marginBottom: '0.25rem' }}>Resume / CV *</label>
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
                padding: '0.45rem 0.75rem',
                fontSize: '0.82rem',
                borderRadius: '8px',
                width: '100%',
              }}
            />
          </div>

          <div className="form-group" style={{ marginBottom: '0.9rem' }}>
            <label className="form-label" htmlFor="intern-message" style={{ fontSize: '0.78rem', marginBottom: '0.25rem' }}>Why do you want to join us? *</label>
            <textarea
              id="intern-message"
              name="Message"
              className="form-control"
              rows={2}
              placeholder="Tell us a little about yourself..."
              required
              style={{ padding: '0.55rem 0.9rem', fontSize: '0.85rem' }}
            ></textarea>
          </div>

          <button
            type="submit"
            className="btn-premium btn-primary"
            style={{ width: '100%', justifyContent: 'center', padding: '0.75rem 1.4rem', fontSize: '0.82rem' }}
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
