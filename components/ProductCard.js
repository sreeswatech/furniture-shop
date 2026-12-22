'use client';
import Link from 'next/link';
import { price } from '@/lib/data';
import { useShop } from './ShopProvider';

export default function ProductCard({ product }) {
  const { toggleWishlist, isWishlisted } = useShop();
  const wished = isWishlisted(product.slug);

  return (
    <article className="product-card">
      <Link href={`/products/${product.slug}/`} className="product-img-box">
        <img src={product.image} alt={product.name} />
      </Link>

      <Link href={`/products/${product.slug}/`} className="product-name">
        {product.name}
      </Link>

      <div className="stars-row" aria-label="5 out of 5 stars">
        {'★★★★★'.split('').map((star, i) => (
          <span key={i}>{star}</span>
        ))}
      </div>

      <div className="product-bottom">
        <span className="product-price">{price(product.price)}</span>
        <button
          type="button"
          className={`wish-btn ${wished ? 'active' : ''}`}
          onClick={() => toggleWishlist(product.slug)}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={wished ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
        </button>
      </div>
    </article>
  );
}
