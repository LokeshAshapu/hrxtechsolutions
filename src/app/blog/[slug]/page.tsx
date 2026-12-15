import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BLOG_POSTS } from '@/lib/blogData';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: 'Article Not Found | HRX Tech Solutions' };
  return {
    title: `${post.title} | HRX Tech Solutions`,
    description: post.excerpt,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <section className="section" style={{ paddingTop: '4rem' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        <Link
          href="/blog"
          style={{
            color: 'var(--text-secondary)',
            textDecoration: 'none',
            fontWeight: 600,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '2rem',
          }}
        >
          <i className="fas fa-arrow-left"></i> Back to Insights
        </Link>

        <span className="blog-meta-tag">{post.category}</span>
        <h1
          className="section-title"
          style={{ fontSize: '3rem', lineHeight: 1.2, marginTop: '0.5rem', marginBottom: '1rem' }}
        >
          {post.title}
        </h1>

        <div
          style={{
            display: 'flex',
            gap: '1.5rem',
            color: 'var(--text-muted)',
            fontSize: '0.9rem',
            marginBottom: '3rem',
            borderBottom: '1px solid var(--border-color)',
            paddingBottom: '1.5rem',
          }}
        >
          <span>
            <i className="far fa-calendar-alt"></i> Published on {post.date}
          </span>
          <span>
            <i className="far fa-user"></i> {post.author}
          </span>
        </div>

        <article style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--text-primary)' }}>
          {post.paragraphs.map((block, idx) => (
            <div key={idx}>
              {block.heading && <h3>{block.heading}</h3>}
              <p>{block.text}</p>
            </div>
          ))}
        </article>

        <div
          className="stat-card"
          style={{
            marginTop: '4rem',
            padding: '3rem',
            textAlign: 'center',
            border: '1px solid var(--accent)',
            background: 'rgba(0,180,216,0.02)',
          }}
        >
          <h4 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, marginBottom: '0.5rem' }}>
            Need Specific Consultation on This Topic?
          </h4>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
            Our legal compliance and IT consultants are ready to discuss your specific requirements.
          </p>
          <Link href="/contact" className="btn-premium btn-primary">
            Schedule Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
