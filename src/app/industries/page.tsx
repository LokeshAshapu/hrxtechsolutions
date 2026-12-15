import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Industries | HRX Tech Solutions',
  description:
    'Tailoring HR systems and customized software components to fit the unique compliance and workflow of major sectors.',
};

const INDUSTRIES = [
  { icon: 'fa-solid fa-user-doctor', title: 'Healthcare', desc: 'HIPAA compliance, nurse staffing networks, and medical record system interfaces.', delay: undefined },
  { icon: 'fa-solid fa-industry', title: 'Manufacturing', desc: 'Shift rotation builders, union payroll regulations, and inventory ERP links.', delay: '50' },
  { icon: 'fa-solid fa-bullhorn', title: 'Sales & Marketing', desc: 'We drive your sales, handle targeting, lead generation, client outreach, marketing campaigns, and brand growth to accelerate your business.', delay: '100' },
  { icon: 'fa-solid fa-cart-shopping', title: 'Retail & Commerce', desc: 'Seasonal staffing solutions, POS API bridges, and tracking dashboards.', delay: '150' },
  { icon: 'fa-solid fa-graduation-cap', title: 'Education', desc: 'Faculty compliance schedules, learning management software, and portal modules.', delay: '200' },
  { icon: 'fa-solid fa-piggy-bank', title: 'Banking & Finance', desc: 'Strict auditing protocols, background checks, and secure ledger backends.', delay: '250' },
  { icon: 'fa-solid fa-hotel', title: 'Hospitality', desc: 'On-demand payroll management, safety training, and client tracking APIs.', delay: '300' },
  { icon: 'fa-solid fa-building', title: 'Real Estate', desc: 'CRM setups for sales teams, lease compliance tracking, and mobile apps.', delay: '350' },
  { icon: 'fa-solid fa-rocket', title: 'Startups & Scaleups', desc: 'Agile staffing, stock option payroll compliance, and rapid prototyping.', delay: '400' },
  { icon: 'fa-solid fa-microchip', title: 'IT & Tech Companies', desc: 'Senior resource pipelines, offshore team setups, and technical code support.', delay: '450' },
];

export default function IndustriesPage() {
  return (
    <>
      <section className="section section-alt" style={{ padding: '5rem 0', textAlign: 'center' }}>
        <div className="container">
          <span className="section-subtitle">Sectors We Empower</span>
          <h1 className="section-title">Industries We Serve</h1>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Tailoring HR systems and customized software components to fit the unique compliance and workflow of major sectors.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="industries-grid">
            {INDUSTRIES.map((item) => (
              <div
                key={item.title}
                className="industry-card"
                data-aos="fade-up"
                {...(item.delay ? { 'data-aos-delay': item.delay } : {})}
              >
                <i className={item.icon}></i>
                <h4>{item.title}</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
