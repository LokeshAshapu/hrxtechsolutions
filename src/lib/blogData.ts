export interface BlogPost {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  paragraphs: { heading?: string; text: string }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'future-of-enterprise-hr-outsourcing-2026',
    category: 'HR Services',
    title: 'The Future of Enterprise HR Outsourcing in 2026',
    excerpt:
      'Explore the critical HR trends reshaping global enterprise operations, from automated compliance to remote workforce scaling strategies.',
    date: 'July 15, 2026',
    author: 'HRX Tech Editorial',
    paragraphs: [
      {
        text: 'Human Resources is undergoing a massive shift. As corporations scale globally, the complexity of local compliance, recruitment, and payroll administration increases exponentially. Successful firms are outsourcing transactional HR tasks to focused, technological partners.',
      },
      {
        heading: 'Why HRX Tech Solutions?',
        text: 'At HRX, we combine top-tier recruitment professionals with custom tech infrastructure to deliver frictionless onboarding, automated verification, and POSH audits.',
      },
    ],
  },
  {
    slug: 'leveraging-ai-powered-solutions-legacy-erp',
    category: 'Technology',
    title: 'Leveraging AI-Powered Solutions for Legacy ERP Systems',
    excerpt:
      'Integrating machine learning and custom API bridges can modernize legacy enterprise resource planning platforms without full system overhauls.',
    date: 'July 15, 2026',
    author: 'HRX Tech Editorial',
    paragraphs: [
      {
        text: 'Legacy ERP platforms often contain decades of business logic, but lack the modern predictive power of AI. Instead of costly full system replacements, modern enterprises use customized microservices and intelligence overlays.',
      },
      {
        heading: 'Building the Core Bridge',
        text: 'Using robust Python frameworks, AI engines can query data layers, build predictive graphs for inventory and workforce demand, and deliver findings in beautiful client-facing dashboards.',
      },
    ],
  },
];
