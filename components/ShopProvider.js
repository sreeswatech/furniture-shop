'use client';
import { createContext, useContext, useState } from 'react';
import Link from 'next/link';
import { products, price } from '@/lib/data';

const ShopContext = createContext(null);

export function useShop() {
  return useContext(ShopContext);
}

export default function ShopProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [query, setQuery] = useState('');

  const addToCart = (product, qty = 1, color = null) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.slug === product.slug && item.color === color
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [
        ...prev,
        {
          slug: product.slug,
          name: product.name,
          price: product.price,
          image: product.image,
          qty,
          color,
        },
      ];
    });
    setCartOpen(true);
  };

  const removeFromCart = (slug, color = null) => {
    setCart((prev) =>
      prev.filter((item) => !(item.slug === slug && item.color === color))
    );
  };

  const updateQty = (slug, delta, color = null) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.slug === slug && item.color === color
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const toggleWishlist = (slug) => {
    setWishlist((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const isWishlisted = (slug) => wishlist.includes(slug);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const searchResults = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      )
    : products.slice(0, 5);

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.slug));

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQty,
        toggleWishlist,
        isWishlisted,
        setCartOpen,
        setWishlistOpen,
        setSearchOpen,
        setVideoOpen,
      }}
    >
      {children}

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="overlay-backdrop" onClick={() => setCartOpen(false)}>
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <h3 style={{ margin: 0, fontFamily: 'var(--font-serif)' }}>
                Your Bag ({cartCount})
              </h3>
              <button
                className="icon-btn"
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
              >
                ✕
              </button>
            </div>
            <div className="drawer-body">
              {cart.length === 0 ? (
                <p style={{ color: 'var(--muted)', textAlign: 'center', marginTop: 40 }}>
                  Your shopping bag is empty.
                </p>
              ) : (
                <div style={{ display: 'grid', gap: 16 }}>
                  {cart.map((item) => (
                    <div
                      key={`${item.slug}-${item.color || 'default'}`}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '64px 1fr auto',
                        gap: 12,
                        alignItems: 'center',
                        paddingBottom: 12,
                        borderBottom: '1px solid var(--border)',
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{
                          width: 64,
                          height: 64,
                          objectFit: 'contain',
                          background: 'var(--sand-card)',
                          borderRadius: 8,
                          padding: 6,
                        }}
                      />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>
                          {item.name}
                        </div>
                        {item.color && (
                          <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                            {item.color}
                          </div>
                        )}
                        <div style={{ fontSize: '0.82rem', color: 'var(--accent)', fontWeight: 600 }}>
                          {price(item.price)}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                          <button
                            onClick={() => updateQty(item.slug, -1, item.color)}
                            style={{
                              width: 24,
                              height: 24,
                              borderRadius: 4,
                              border: '1px solid var(--border)',
                              background: '#fff',
                            }}
                          >
                            -
                          </button>
                          <span style={{ fontSize: '0.82rem' }}>{item.qty}</span>
                          <button
                            onClick={() => updateQty(item.slug, 1, item.color)}
                            style={{
                              width: 24,
                              height: 24,
                              borderRadius: 4,
                              border: '1px solid var(--border)',
                              background: '#fff',
                            }}
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.slug, item.color)}
                        style={{
                          border: 'none',
                          background: 'none',
                          color: 'var(--muted)',
                          fontSize: '0.8rem',
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {cart.length > 0 && (
              <div className="drawer-footer">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 700,
                    marginBottom: 14,
                  }}
                >
                  <span>Subtotal</span>
                  <span>{price(cartTotal)}</span>
                </div>
                <Link
                  href="/contact/"
                  className="btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => setCartOpen(false)}
                >
                  Proceed to Checkout
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Wishlist Drawer */}
      {wishlistOpen && (
        <div className="overlay-backdrop" onClick={() => setWishlistOpen(false)}>
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <h3 style={{ margin: 0, fontFamily: 'var(--font-serif)' }}>
                Saved Items ({wishlistedProducts.length})
              </h3>
              <button
                className="icon-btn"
                onClick={() => setWishlistOpen(false)}
                aria-label="Close wishlist"
              >
                ✕
              </button>
            </div>
            <div className="drawer-body">
              {wishlistedProducts.length === 0 ? (
                <p style={{ color: 'var(--muted)', textAlign: 'center', marginTop: 40 }}>
                  Tap the heart icon on any piece to save it here.
                </p>
              ) : (
                <div style={{ display: 'grid', gap: 14 }}>
                  {wishlistedProducts.map((p) => (
                    <div
                      key={p.slug}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '64px 1fr auto',
                        gap: 12,
                        alignItems: 'center',
                        paddingBottom: 12,
                        borderBottom: '1px solid var(--border)',
                      }}
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        style={{
                          width: 64,
                          height: 64,
                          objectFit: 'contain',
                          background: 'var(--sand-card)',
                          borderRadius: 8,
                          padding: 6,
                        }}
                      />
                      <div>
                        <Link
                          href={`/products/${p.slug}/`}
                          onClick={() => setWishlistOpen(false)}
                          style={{ fontWeight: 600, fontSize: '0.88rem' }}
                        >
                          {p.name}
                        </Link>
                        <div style={{ fontSize: '0.82rem', color: 'var(--accent)', fontWeight: 600 }}>
                          {price(p.price)}
                        </div>
                      </div>
                      <button
                        className="btn-primary btn-primary-sm"
                        onClick={() => {
                          addToCart(p);
                          setWishlistOpen(false);
                        }}
                      >
                        Add
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Search Modal */}
      {searchOpen && (
        <div className="modal-backdrop" onClick={() => setSearchOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-serif)' }}>Search Collection</h3>
              <button className="icon-btn" onClick={() => setSearchOpen(false)} aria-label="Close search">
                ✕
              </button>
            </div>
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search chairs, tables, kitchenware..."
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: 10,
                border: '1px solid var(--border)',
                fontSize: '0.95rem',
                marginBottom: 16,
              }}
            />
            <div style={{ display: 'grid', gap: 10, maxHeight: 300, overflowY: 'auto' }}>
              {searchResults.map((p) => (
                <Link
                  key={p.slug}
                  href={`/products/${p.slug}/`}
                  onClick={() => setSearchOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: 8,
                    borderRadius: 10,
                    background: 'var(--surface)',
                  }}
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    style={{ width: 48, height: 48, objectFit: 'contain' }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{p.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{p.category}</div>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{price(p.price)}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Watch Video Modal */}
      {videoOpen && (
        <div className="modal-backdrop" onClick={() => setVideoOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-serif)' }}>
                Craftsmanship &amp; Design Story
              </h3>
              <button className="icon-btn" onClick={() => setVideoOpen(false)} aria-label="Close video">
                ✕
              </button>
            </div>
            <div
              style={{
                background: 'var(--sand)',
                borderRadius: 14,
                padding: 28,
                textAlign: 'center',
              }}
            >
              <img
                src="/images/hero-chair.jpg"
                alt="Showroom preview"
                style={{
                  maxHeight: 220,
                  margin: '0 auto 16px',
                  objectFit: 'contain',
                  mixBlendMode: 'multiply',
                }}
              />
              <p style={{ margin: '0 0 14px', color: 'var(--muted)', fontSize: '0.92rem' }}>
                Every Home&amp;Kitchen Finds piece is crafted from kiln-dried solid timber,
                hand-glazed stoneware, and tactile natural fabrics built to last for years.
              </p>
              <Link
                href="/shop/"
                className="btn-primary"
                onClick={() => setVideoOpen(false)}
              >
                Browse Full Collection
              </Link>
            </div>
          </div>
        </div>
      )}
    </ShopContext.Provider>
  );
}
