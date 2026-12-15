'use client';

import Link from 'next/link';
import { useState } from 'react';
import { BLOG_POSTS } from '@/lib/blogData';

const CATEGORIES = ['all', 'HR Services', 'Technology'];

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <>
      <section className="section section-alt" style={{ padding: '4rem 0' }}>
        <div
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '2rem',
          }}
        >
          <div>
            <span className="section-subtitle">Insights &amp; Knowledge</span>
            <h1 className="section-title" style={{ marginBottom: '0.5rem' }}>
              Corporate Blog
            </h1>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '500px' }}>
              Review industry insights, regulatory changes, and technical articles from our engineering leads.
            </p>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            style={{
              display: 'flex',
              gap: '0.5rem',
              background: 'var(--bg-card)',
              padding: '0.5rem',
              borderRadius: '50px',
              border: '1px solid var(--border-color)',
              width: '100%',
              maxWidth: '350px',
            }}
          >
            <input
              type="text"
              name="q"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              style={{
                border: 'none',
                background: 'none',
                outline: 'none',
                padding: '0 1rem',
                width: '100%',
                color: 'var(--text-primary)',
              }}
            />
            <button
              type="submit"
              className="btn-premium btn-primary"
              style={{ padding: '0.6rem 1.2rem', borderRadius: '50px' }}
              aria-label="Search"
            >
              <i className="fas fa-search"></i>
            </button>
          </form>
        </div>
      </section>

      <section className="section">
        <div className="container blog-layout">
          <div>
            <div className="blog-grid">
              {filteredPosts.map((post) => (
                <div key={post.slug} className="blog-card" data-category={post.category} data-aos="fade-up">
                  <div
                    style={{
                      height: '200px',
                      overflow: 'hidden',
                      backgroundColor: 'rgba(0,180,216,0.05)',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <i
                      className="fa-solid fa-newspaper"
                      style={{ fontSize: '4rem', color: 'var(--accent)', opacity: 0.3 }}
                    ></i>
                  </div>
                  <div className="blog-card-body">
                    <span className="blog-meta-tag">{post.category}</span>
                    <h3>
                      <Link
                        href={`/blog/${post.slug}`}
                        style={{ color: 'var(--text-primary)', textDecoration: 'none' }}
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p>{post.excerpt}</p>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        borderTop: '1px solid var(--border-color)',
                        paddingTop: '1rem',
                        marginTop: '1rem',
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <span>
                        <i className="far fa-calendar-alt"></i> {post.date}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'none' }}
                      >
                        Read More <i className="fas fa-chevron-right"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside>
            <div className="stat-card" style={{ textAlign: 'left', padding: '2rem', position: 'sticky', top: '120px' }}>
              <h4
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  marginBottom: '1.5rem',
                  borderBottom: '2px solid var(--accent)',
                  paddingBottom: '0.5rem',
                }}
              >
                Categories
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <li key={cat}>
                      <a
                        href="#"
                        className={`category-btn ${active ? 'active' : ''}`}
                        onClick={(e) => {
                          e.preventDefault();
                          setSelectedCategory(cat);
                        }}
                        style={{
                          color: active ? 'var(--accent)' : 'var(--text-primary)',
                          textDecoration: 'none',
                          fontWeight: 500,
                        }}
                      >
                        {cat === 'all' ? 'All Categories' : cat}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
