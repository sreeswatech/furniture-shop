import Link from 'next/link';
import { shop } from '@/lib/data';

export default function Footer() {
  return (
    <>
      <section className="trust-bar" aria-label="Store guarantees">
        <div className="container trust-grid">
          <div className="trust-item">
            <svg className="trust-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
              <path d="M15 18H9" />
              <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
              <circle cx="17" cy="18" r="2" />
              <circle cx="7" cy="18" r="2" />
            </svg>
            <div>
              <p className="trust-title">Free Shipping</p>
              <p className="trust-sub">On orders over ₹99</p>
            </div>
          </div>

          <div className="trust-item">
            <svg className="trust-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <div>
              <p className="trust-title">Easy Returns</p>
              <p className="trust-sub">30-day return policy</p>
            </div>
          </div>

          <div className="trust-item">
            <svg className="trust-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <div>
              <p className="trust-title">Secure Payment</p>
              <p className="trust-sub">100% secure checkout</p>
            </div>
          </div>

          <div className="trust-item">
            <svg className="trust-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
            </svg>
            <div>
              <p className="trust-title">24/7 Support</p>
              <p className="trust-sub">We&apos;re here to help</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong>{shop.name} {shop.tagline}</strong> &middot; {shop.address} &middot; {shop.hours}
          </div>
          <div className="footer-links">
            <Link href="/shop/">Shop</Link>
            <Link href="/about/">About</Link>
            <Link href="/contact/">Contact</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
