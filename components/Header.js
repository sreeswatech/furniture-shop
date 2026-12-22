'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { shop } from '@/lib/data';
import { useShop } from './ShopProvider';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/shop/', label: 'Shop' },
  { href: '/#collections', label: 'Collections' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const {
    cartCount,
    wishlist,
    setCartOpen,
    setWishlistOpen,
    setSearchOpen,
  } = useShop();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand-logo" aria-label="Home & Kitchen Finds">
          <span className="brand-main">{shop.name}</span>
          <span className="brand-script">{shop.tagline}</span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href.replace('/#', '/'));
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`nav-link ${isActive && !link.href.includes('#') ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <button
            className="icon-btn"
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>

          <button
            className="icon-btn"
            onClick={() => setWishlistOpen(true)}
            aria-label="Wishlist"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
            {wishlist.length > 0 && (
              <span className="icon-badge">{wishlist.length}</span>
            )}
          </button>

          <button
            className="icon-btn"
            onClick={() => setCartOpen(true)}
            aria-label="Shopping Bag"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {cartCount > 0 && <span className="icon-badge">{cartCount}</span>}
          </button>

          <Link href="/shop/" className="btn-primary btn-primary-sm">
            Shop Now
          </Link>
        </div>
      </div>
    </header>
  );
}
