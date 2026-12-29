import React, { useState, useMemo } from 'react';
import { ArrowLeft } from 'lucide-react';
import { COLLECTIONS, CollectionSlug, Product } from '../data/catalog';
import { ProductCard } from './FeaturedProducts';

interface CollectionViewProps {
  activeSlug: CollectionSlug | 'all';
  products: Product[];
  wishlistIds: string[];
  onSelectCollection: (slug: CollectionSlug | 'all') => void;
  onBackHome: () => void;
  onToggleWishlist: (id: string) => void;
  onOpenProduct: (p: Product) => void;
  onQuickView: (p: Product) => void;
  onAddToCart: (p: Product) => void;
}

export const CollectionView: React.FC<CollectionViewProps> = ({
  activeSlug,
  products,
  wishlistIds,
  onSelectCollection,
  onBackHome,
  onToggleWishlist,
  onOpenProduct,
  onQuickView,
  onAddToCart,
}) => {
  const [sortBy, setSortBy] = useState<'featured' | 'name-asc' | 'name-desc'>('featured');

  const activeMeta =
    activeSlug === 'all' ? null : COLLECTIONS.find((c) => c.slug === activeSlug) ?? null;

  const filtered = useMemo(() => {
    const base =
      activeSlug === 'all' ? products : products.filter((p) => p.category === activeSlug);
    if (sortBy === 'name-asc') return [...base].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'name-desc') return [...base].sort((a, b) => b.name.localeCompare(a.name));
    return base;
  }, [products, activeSlug, sortBy]);

  return (
    <div className="pt-[100px] bg-ivory min-h-screen">
      {/* Editorial Category Banner */}
      <section className="bg-forest text-white border-b border-gold/25">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-gold-light hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Home
            </button>

            <p className="text-[10px] uppercase tracking-[0.28em] text-gold-light">
              {activeMeta ? activeMeta.eyebrow : 'Complete Catalogue'}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal mt-2">
              {activeMeta ? activeMeta.title : 'All Ceylon Collections'}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-ivory/80 max-w-xl leading-relaxed font-light">
              {activeMeta
                ? activeMeta.description
                : 'Explore every handmade natural beauty formulation, authentic Ceylon spice blend, tea & coffee infusion, and hand-woven cane creation.'}
            </p>
          </div>

          {activeMeta && (
            <div className="lg:col-span-5 aspect-[16/10] bg-forest-dark overflow-hidden">
              <img
                src={activeMeta.image}
                alt={activeMeta.title}
                className={`w-full h-full object-cover ${activeMeta.imageCropClass ?? ''}`}
              />
            </div>
          )}
        </div>
      </section>

      {/* Filter & Sort Bar */}
      <div className="border-b border-ivory-border bg-ivory-light">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-6 lg:px-12 py-4 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-x-5 gap-y-2 overflow-x-auto whitespace-nowrap pb-1 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button
              type="button"
              onClick={() => onSelectCollection('all')}
              className={`text-[11px] uppercase tracking-[0.2em] pb-1 border-b transition-colors ${
                activeSlug === 'all'
                  ? 'border-forest text-forest font-medium'
                  : 'border-transparent text-charcoal-muted hover:text-forest'
              }`}
            >
              All ({products.length})
            </button>
            {COLLECTIONS.map((col) => (
              <button
                key={col.slug}
                type="button"
                onClick={() => onSelectCollection(col.slug)}
                className={`text-[11px] uppercase tracking-[0.2em] pb-1 border-b transition-colors ${
                  activeSlug === col.slug
                    ? 'border-forest text-forest font-medium'
                    : 'border-transparent text-charcoal-muted hover:text-forest'
                }`}
              >
                {col.shortTitle}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs text-charcoal-muted">
            <span>
              {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort products"
              className="bg-transparent border-b border-ivory-border py-1 text-charcoal focus:border-forest focus:outline-none"
            >
              <option value="featured">Sort: Curated</option>
              <option value="name-asc">Name: A – Z</option>
              <option value="name-desc">Name: Z – A</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 sm:gap-x-7 gap-y-12">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onOpenProduct={onOpenProduct}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
