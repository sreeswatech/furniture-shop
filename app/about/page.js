import Link from 'next/link';
import { articles } from '@/lib/data';

export const metadata = {
  title: 'About & Inspiration',
  description: 'Our design philosophy and home inspiration journal.',
};

export default function AboutPage() {
  return (
    <section className="page-section">
      <div className="container">
        <div
          className="promo-banner"
          style={{ marginBottom: 48, gridTemplateColumns: '1.1fr 0.9fr' }}
        >
          <div>
            <div className="hero-eyebrow">
              <span>OUR STORY</span>
              <span className="eyebrow-star" aria-hidden="true">✦</span>
            </div>
            <h1 className="section-title" style={{ fontSize: 'clamp(1.9rem, 3vw, 2.5rem)', marginBottom: 14 }}>
              Designed for Warmth, Built for Everyday Living.
            </h1>
            <p style={{ color: 'var(--muted)', margin: '0 0 22px' }}>
              At Home&amp;Kitchen Finds, we believe great spaces come from honest
              materials—solid oak, breathable linen, and hand-glazed ceramics—paired
              with thoughtful proportions that make every room feel calm and welcoming.
            </p>
            <Link href="/shop/" className="btn-primary">
              Explore Collection
            </Link>
          </div>
          <div style={{ borderRadius: 16, overflow: 'hidden' }}>
            <img
              src="/images/blog-living-room.jpg"
              alt="Sunlit living room"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>

        <div className="section-header-left">
          <h2 className="section-title">Home Inspiration Journal</h2>
          <p className="section-subtitle">
            Tips, ideas &amp; inspiration for a better living.
          </p>
        </div>

        <div className="articles-grid">
          {articles.map((article) => (
            <article key={article.slug} className="article-card">
              <div className="article-img-wrap">
                <img src={article.image} alt={article.title} />
              </div>
              <div className="article-meta">
                {article.date} &bull; {article.tag}
              </div>
              <h3 className="article-title" style={{ marginBottom: 8 }}>
                {article.title}
              </h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--muted)', margin: 0 }}>
                {article.excerpt}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
