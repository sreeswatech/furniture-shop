'use client';
import { useState } from 'react';
import Link from 'next/link';
import { heroProduct, price } from '@/lib/data';
import { useShop } from './ShopProvider';

const avatars = [
  { initials: 'EL', bg: '#8C6247' },
  { initials: 'MR', bg: '#5E685C' },
  { initials: 'SK', bg: '#B4845C' },
  { initials: 'AN', bg: '#4E463F' },
];

export default function HeroSection() {
  const [selectedColor, setSelectedColor] = useState(heroProduct.colors[0]);
  const { setVideoOpen } = useShop();

  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div>
          <div className="hero-eyebrow">
            <span>TRENDING COLLECTIONS</span>
            <span className="eyebrow-star" aria-hidden="true">✦</span>
          </div>

          <h1 className="hero-title">
            Elevate Your
            <br />
            Space <span className="accent-word">Beautifully.</span>
          </h1>

          <p className="hero-subtitle">
            Discover stylish pieces for your home &amp; kitchen that blend comfort,
            function &amp; elegance.
          </p>

          <div className="hero-cta-row">
            <Link href="/shop/" className="btn-primary">
              Explore Collection
            </Link>
            <button
              type="button"
              className="btn-video"
              onClick={() => setVideoOpen(true)}
            >
              <span className="play-circle" aria-hidden="true">
                <svg width="11" height="12" viewBox="0 0 12 14" fill="currentColor">
                  <path d="M1 1.5v11l10-5.5-10-5.5Z" />
                </svg>
              </span>
              <span>Watch Video</span>
            </button>
          </div>

          <div className="social-proof">
            <div className="avatar-stack" aria-hidden="true">
              {avatars.map((a) => (
                <span
                  key={a.initials}
                  className="avatar-dot"
                  style={{ background: a.bg }}
                >
                  {a.initials}
                </span>
              ))}
            </div>
            <span className="social-proof-text">Loved by 50,000+ homes</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-blob">
            <div className="hero-orbit" aria-hidden="true" />
            <span className="orbit-star top-left" aria-hidden="true">✦</span>
            <span className="orbit-star top-right" aria-hidden="true">✦</span>

            <img
              src={heroProduct.image}
              alt={heroProduct.name}
              className="hero-chair-img"
            />
          </div>

          <div className="hero-product-card">
            <div className="hpc-top">
              <Link href={`/products/${heroProduct.slug}/`} className="hpc-title">
                {heroProduct.name}
              </Link>
              <span className="hpc-price">{price(heroProduct.price)}</span>
            </div>
            <div className="hpc-sub">{selectedColor.name}</div>
            <div className="hpc-divider" />
            <div className="hpc-colors-row">
              <span className="hpc-colors-label">Colors</span>
              <div className="swatch-group">
                {heroProduct.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    aria-label={c.name}
                    className={`swatch-btn ${
                      selectedColor.name === c.name ? 'active' : ''
                    }`}
                    style={{ background: c.hex }}
                    onClick={() => setSelectedColor(c)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
