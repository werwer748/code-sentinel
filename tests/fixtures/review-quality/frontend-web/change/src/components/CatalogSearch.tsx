'use client';

import { useState } from 'react';
import { buildSearchIndex, searchIndex } from '@/lib/search';
import type { Product } from '@/lib/types.generated';
import { ProductCard } from './ProductCard';

const PAGE_SIZE = 60;

export function CatalogSearch({ products }: { products: Product[] }) {
  const [query, setQuery] = useState('');
  const index = buildSearchIndex(products);
  const results = query.trim() === '' ? products : searchIndex(index, products, query);
  const visible = results.slice(0, PAGE_SIZE);
  // The text shown to shoppers keeps their spelling and one-letter terms: "Café A" becomes ["Café", "A"].
  const displayTerms = query.trim().split(/\s+/).filter(Boolean);

  return (
    <section className="catalog">
      <input
        type="search"
        className="catalog-search"
        placeholder="Search products"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <p className="catalog-count" aria-live="polite">
        Showing {visible.length} of {results.length} products
        {displayTerms.length > 0 && <> for {displayTerms.join(' · ')}</>}
      </p>
      <ul className="product-grid">
        {visible.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
