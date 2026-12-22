'use client';
import { useState } from 'react';
import ProductCard from './ProductCard';
import { products } from '@/lib/data';

const categories = ['All', ...new Set(products.map((p) => p.category))];

export default function Catalogue({ initialCategory = 'All' }) {
  const [active, setActive] = useState(
    categories.includes(initialCategory) ? initialCategory : 'All'
  );
  const shown = products.filter((p) => active === 'All' || p.category === active);

  return (
    <>
      <div className="filter-pills">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={`filter-pill ${c === active ? 'active' : ''}`}
            onClick={() => setActive(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="products-grid-4">
        {shown.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </>
  );
}
