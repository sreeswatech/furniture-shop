'use client';
import { useShop } from './ShopProvider';

export default function AddToCartButton({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const wished = isWishlisted(product.slug);

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      <button
        type="button"
        className="btn-primary"
        onClick={() => addToCart(product, 1)}
      >
        Add to Bag
      </button>
      <button
        type="button"
        className="filter-pill"
        onClick={() => toggleWishlist(product.slug)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          background: wished ? 'var(--sand)' : '#fff',
          color: 'var(--ink)',
          borderColor: 'var(--border)',
        }}
      >
        {wished ? '♥ Saved' : '♡ Save to Wishlist'}
      </button>
    </div>
  );
}
