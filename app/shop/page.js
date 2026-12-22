import Catalogue from '@/components/Catalogue';

export const metadata = {
  title: 'Shop',
  description: 'Browse our curated living room and kitchen essentials.',
};

export default function ShopPage() {
  return (
    <section className="page-section">
      <div className="container">
        <div className="section-header-center">
          <h1 className="section-title" style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.5rem)' }}>
            Shop the Collection
          </h1>
          <p className="section-subtitle">
            Timeless furniture and everyday kitchenware crafted for modern living.
          </p>
        </div>
        <Catalogue />
      </div>
    </section>
  );
}
