import { shop, whatsappLink } from '@/lib/data';

export const metadata = { title: 'Contact' };

export default function Contact() {
  return (
    <section className="page-section">
      <div className="container">
        <div
          className="promo-banner"
          style={{ gridTemplateColumns: '1fr 1fr', alignItems: 'start' }}
        >
          <div>
            <div className="hero-eyebrow">
              <span>VISIT &amp; CONNECT</span>
              <span className="eyebrow-star" aria-hidden="true">✦</span>
            </div>
            <h1 className="section-title" style={{ fontSize: 'clamp(1.9rem, 3vw, 2.5rem)', marginBottom: 12 }}>
              Get in Touch With Our Team
            </h1>
            <p style={{ color: 'var(--muted)', marginBottom: 24 }}>
              Have a question about dimensions, finishes, or delivery? Visit our
              showroom or reach out directly.
            </p>
            <div style={{ display: 'grid', gap: 10, marginBottom: 26, fontSize: '0.94rem' }}>
              <div>
                <strong>Showroom:</strong> {shop.address}
              </div>
              <div>
                <strong>Hours:</strong> {shop.hours}
              </div>
              <div>
                <strong>Phone:</strong>{' '}
                <a href={`tel:${shop.phone.replace(/\s/g, '')}`}>{shop.phone}</a>
              </div>
              <div>
                <strong>Email:</strong>{' '}
                <a href={`mailto:${shop.email}`}>{shop.email}</a>
              </div>
            </div>
            <a
              className="btn-primary"
              href={whatsappLink(`Hi ${shop.name} ${shop.tagline}, I have a question about your collection.`)}
              target="_blank"
              rel="noreferrer"
            >
              Message on WhatsApp
            </a>
          </div>

          <div
            style={{
              background: '#fff',
              borderRadius: 16,
              padding: 28,
              border: '1px solid var(--border)',
            }}
          >
            <h2 style={{ fontFamily: 'var(--font-serif)', marginTop: 0, fontSize: '1.3rem' }}>
              Showroom &amp; Order Support
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--muted)', marginBottom: 18 }}>
              We offer complimentary design consultations, free shipping on orders over
              ₹99, and a 30-day easy return policy on all home &amp; kitchen pieces.
            </p>
            <img
              src="/images/promo-bestsellers.jpg"
              alt="Showroom pieces"
              style={{
                width: '100%',
                maxHeight: 210,
                objectFit: 'contain',
                mixBlendMode: 'multiply',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
