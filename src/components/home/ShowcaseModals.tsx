'use client';

import Link from 'next/link';
import { useState } from 'react';

type ModalId = 'modal-hr' | 'modal-custom-software' | 'modal-ai' | null;

export default function ShowcaseModals() {
  const [activeModal, setActiveModal] = useState<ModalId>(null);

  const openModal = (id: ModalId) => {
    setActiveModal(id);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setActiveModal(null);
    document.body.style.overflow = '';
  };

  return (
    <>
      <section className="section section-alt">
        <div className="container">
          <span className="section-subtitle">Service Highlights</span>
          <h2 className="section-title">Interactive Showcases</h2>
          <div className="services-showcase-grid">
            <div
              className="showcase-card"
              data-aos="zoom-in"
              onClick={() => openModal('modal-hr')}
            >
              <i
                className="fa-solid fa-people-arrows"
                style={{ fontSize: '2rem', color: 'var(--accent)', marginBottom: '1rem' }}
              ></i>
              <h4>HR Compliance Audits</h4>
              <p>Ensure legal safety across POSH policies, operations checklists, and employee agreements.</p>
              <span className="showcase-link">
                View Details <i className="fas fa-chevron-right"></i>
              </span>
            </div>

            <div
              className="showcase-card"
              data-aos="zoom-in"
              data-aos-delay="100"
              onClick={() => openModal('modal-custom-software')}
            >
              <i
                className="fa-solid fa-layer-group"
                style={{ fontSize: '2rem', color: 'var(--accent)', marginBottom: '1rem' }}
              ></i>
              <h4>Enterprise Software</h4>
              <p>Fully scalable Python/Flask modules, databases, and custom workflow dashboards.</p>
              <span className="showcase-link">
                View Details <i className="fas fa-chevron-right"></i>
              </span>
            </div>

            <div
              className="showcase-card"
              data-aos="zoom-in"
              data-aos-delay="200"
              onClick={() => openModal('modal-ai')}
            >
              <i
                className="fa-solid fa-brain"
                style={{ fontSize: '2rem', color: 'var(--accent)', marginBottom: '1rem' }}
              ></i>
              <h4>AI / Automation Overlay</h4>
              <p>Bring predictive analytics, machine learning networks, and automation tools into your company.</p>
              <span className="showcase-link">
                View Details <i className="fas fa-chevron-right"></i>
              </span>
            </div>
          </div>
        </div>
      </section>

      <div
        className={`modal-overlay ${activeModal === 'modal-hr' ? 'active' : ''}`}
        id="modal-hr"
        onClick={(e) => e.target === e.currentTarget && closeModal()}
      >
        <div className="modal-content">
          <button type="button" className="modal-close-btn" onClick={closeModal}>&times;</button>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', marginBottom: '1rem' }}>
            HR Compliance Audits
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            Compliance is the bedrock of corporate stability. HRX delivers meticulous diagnostics covering:
          </p>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
            <li><i className="fas fa-check text-gradient" style={{ marginRight: '0.5rem' }}></i> Full POSH training and committee setups.</li>
            <li><i className="fas fa-check text-gradient" style={{ marginRight: '0.5rem' }}></i> Labor law, EPF, and ESIC regulatory tracking.</li>
            <li><i className="fas fa-check text-gradient" style={{ marginRight: '0.5rem' }}></i> Background and employment verification protocols.</li>
          </ul>
          <Link href="/contact" className="btn-premium btn-primary" onClick={closeModal}>
            Schedule Audit Consult
          </Link>
        </div>
      </div>

      <div
        className={`modal-overlay ${activeModal === 'modal-custom-software' ? 'active' : ''}`}
        id="modal-custom-software"
        onClick={(e) => e.target === e.currentTarget && closeModal()}
      >
        <div className="modal-content">
          <button type="button" className="modal-close-btn" onClick={closeModal}>&times;</button>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', marginBottom: '1rem' }}>
            Enterprise Software
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            Custom architectures built using robust frameworks to eliminate manual processing. Details:
          </p>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
            <li><i className="fas fa-check text-gradient" style={{ marginRight: '0.5rem' }}></i> Python/Flask and Django application backends.</li>
            <li><i className="fas fa-check text-gradient" style={{ marginRight: '0.5rem' }}></i> Responsive frontends utilizing Inter/Poppins typography.</li>
            <li><i className="fas fa-check text-gradient" style={{ marginRight: '0.5rem' }}></i> Automated API integrations with client legacy databases.</li>
          </ul>
          <Link href="/contact" className="btn-premium btn-primary" onClick={closeModal}>
            Request Code Review
          </Link>
        </div>
      </div>

      <div
        className={`modal-overlay ${activeModal === 'modal-ai' ? 'active' : ''}`}
        id="modal-ai"
        onClick={(e) => e.target === e.currentTarget && closeModal()}
      >
        <div className="modal-content">
          <button type="button" className="modal-close-btn" onClick={closeModal}>&times;</button>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', marginBottom: '1rem' }}>
            AI &amp; Automation Overlay
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            Automate complex decision patterns and workflow pathways using standard machine learning modules:
          </p>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
            <li><i className="fas fa-check text-gradient" style={{ marginRight: '0.5rem' }}></i> Predictive staff analytics and turnover monitoring.</li>
            <li><i className="fas fa-check text-gradient" style={{ marginRight: '0.5rem' }}></i> Text generation and classification parsers.</li>
            <li><i className="fas fa-check text-gradient" style={{ marginRight: '0.5rem' }}></i> Automated pipeline alerts.</li>
          </ul>
          <Link href="/contact" className="btn-premium btn-primary" onClick={closeModal}>
            Book Technical Call
          </Link>
        </div>
      </div>
    </>
  );
}
