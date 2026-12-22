import Link from 'next/link';
import HeroSection from '@/components/HeroSection';
import ProductCard from '@/components/ProductCard';
import { products, articles } from '@/lib/data';

export default function Home() {
  const trending = products.filter((p) => p.trending);

  return (
    <>
      <HeroSection />

      {/* Feature Category Banners */}
      <section id="collections" className="banners-section">
        <div className="container banners-grid">
          <Link href="/shop/?category=Living+Room" className="category-banner">
            <div>
              <h2 className="cb-title">
                <span className="accent">Living</span> Room
                <br />
                Collections
              </h2>
              <p className="cb-desc">Modern looks, timeless comfort.</p>
              <span className="cb-link">Shop Now &rarr;</span>
            </div>
            <div className="cb-img-wrap">
              <img
                src="/images/banner-living.jpg"
                alt="Living Room Collections"
                className="cb-img"
              />
            </div>
          </Link>

          <Link href="/shop/?category=Kitchen" className="category-banner">
            <div>
              <h2 className="cb-title">
                Kitchen
                <br />
                Essentials
              </h2>
              <p className="cb-desc">Smart, stylish &amp; made for everyday.</p>
              <span className="cb-link">Shop Now &rarr;</span>
            </div>
            <div className="cb-img-wrap">
              <img
                src="/images/banner-kitchen.jpg"
                alt="Kitchen Essentials"
                className="cb-img"
              />
            </div>
          </Link>
        </div>
      </section>

      {/* Trending Finds */}
      <section className="trending-section">
        <div className="container">
          <div className="section-header-center">
            <h2 className="section-title">Trending Finds</h2>
            <p className="section-subtitle">
              Handpicked home &amp; kitchen pieces everyone loves right now.
            </p>
          </div>

          <div className="products-grid-5">
            {trending.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Limited Time Offer Banner */}
      <section className="promo-section">
        <div className="container">
          <div className="promo-banner">
            <div>
              <p className="promo-eyebrow">Limited Time Offer</p>
              <h2 className="promo-title">
                Up to <span className="accent">40% Off</span>
              </h2>
              <p className="promo-sub">on Bestsellers</p>

              <div className="promo-actions">
                <Link href="/shop/" className="btn-primary">
                  Grab the Deal
                </Link>
                <svg
                  className="promo-arrow"
                  viewBox="0 0 80 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 28c18 10 42 4 56-16" />
                  <path d="m50 11 10 1-2 10" />
                </svg>
              </div>
            </div>

            <div className="promo-visual">
              <div className="promo-orbit" aria-hidden="true" />
              <img
                src="/images/promo-bestsellers.jpg"
                alt="Bestselling furniture collection"
                className="promo-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Home Inspiration */}
      <section className="inspiration-section">
        <div className="container">
          <div className="section-header-left">
            <h2 className="section-title">Home Inspiration</h2>
            <p className="section-subtitle">
              Tips, ideas &amp; inspiration for a better living.
            </p>
          </div>

          <div className="articles-grid">
            {articles.map((article) => (
              <article key={article.slug} className="article-card">
                <Link href="/about/" className="article-img-wrap">
                  <img src={article.image} alt={article.title} />
                </Link>
                <div className="article-meta">
                  {article.date} &bull; {article.tag}
                </div>
                <h3 className="article-title">
                  <Link href="/about/">{article.title}</Link>
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
