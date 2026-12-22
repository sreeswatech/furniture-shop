import Link from 'next/link';
import { notFound } from 'next/navigation';
import AddToCartButton from '@/components/AddToCartButton';
import { products, price } from '@/lib/data';

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));
const find = (slug) => products.find((p) => p.slug === slug);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: find(slug)?.name };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = find(slug);
  if (!product) notFound();

  return (
    <section className="page-section">
      <div className="container">
        <div style={{ marginBottom: 24, fontSize: '0.85rem', color: 'var(--muted)' }}>
          <Link href="/">Home</Link> / <Link href="/shop/">Shop</Link> /{' '}
          <span style={{ color: 'var(--ink)' }}>{product.name}</span>
        </div>

        <article className="detail-grid">
          <div className="detail-image-box">
            <img src={product.image} alt={product.name} />
          </div>

          <div>
            <div className="hero-eyebrow" style={{ marginBottom: 8 }}>
              <span>{product.category}</span>
              <span className="eyebrow-star" aria-hidden="true">✦</span>
            </div>
            <h1 className="section-title" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)' }}>
              {product.name}
            </h1>

            <div className="stars-row" style={{ marginTop: 6 }}>
              {'★★★★★'.split('').map((s, i) => (
                <span key={i}>{s}</span>
              ))}
              <span style={{ color: 'var(--muted)', fontSize: '0.8rem', marginLeft: 6 }}>
                (4.9 &middot; Verified Reviews)
              </span>
            </div>

            <div className="detail-price">{price(product.price)}</div>

            <p style={{ color: 'var(--muted)', margin: '0 0 18px' }}>
              {product.description}
            </p>

            <div className="detail-specs">
              <div>
                <strong>Materials:</strong> {product.material}
              </div>
              <div>
                <strong>Dimensions:</strong> {product.size}
              </div>
              <div>
                <strong>Shipping:</strong> Free shipping on orders over ₹99
              </div>
            </div>

            <AddToCartButton product={product} />
          </div>
        </article>
      </div>
    </section>
  );
}
