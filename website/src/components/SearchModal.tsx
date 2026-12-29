import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { PRODUCTS, COLLECTIONS, Product, CollectionSlug } from '../data/catalog';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onSelectCollection: (slug: CollectionSlug) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onSelectProduct,
  onSelectCollection,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.ingredients.some((i) => i.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 bg-forest-dark/70 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Search Mandodari Ceylon"
        >
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-ivory border border-ivory-border shadow-2xl overflow-hidden"
          >
            {/* Input Row */}
            <div className="px-6 sm:px-8 py-5 border-b border-ivory-border flex items-center gap-4">
              <Search className="w-5 h-5 text-charcoal-soft shrink-0" strokeWidth={1.5} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Rosemary Hair Oil, Ceylon Cinnamon, Veniwel, Cane Bags..."
                aria-label="Search products and ingredients"
                className="flex-1 bg-transparent text-base text-charcoal placeholder:text-charcoal-soft focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="p-1 text-charcoal-muted hover:text-forest"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Category Quick Suggestions */}
            <div className="px-6 sm:px-8 py-3.5 bg-ivory-deep/60 border-b border-ivory-border flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="text-[10px] uppercase tracking-[0.22em] text-gold-dark font-medium">
                Collections
              </span>
              {COLLECTIONS.map((col) => (
                <button
                  key={col.slug}
                  type="button"
                  onClick={() => {
                    onSelectCollection(col.slug);
                    onClose();
                  }}
                  className="text-xs text-charcoal-muted hover:text-forest transition-colors"
                >
                  {col.shortTitle}
                </button>
              ))}
            </div>

            {/* Predictive Results */}
            <div className="p-6 sm:p-8 max-h-[60vh] overflow-y-auto">
              <p className="text-[10px] uppercase tracking-[0.24em] text-charcoal-soft mb-4">
                {query.trim()
                  ? `Matching Results (${results.length})`
                  : 'Curated Suggestions'}
              </p>

              {results.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="font-serif text-2xl text-forest">
                    No products found for “{query}”
                  </p>
                  <p className="text-xs text-charcoal-muted mt-2">
                    Try searching for “Tea”, “Spices”, “Rosemary”, “Soap”, “Aloe”, or “Cane”.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {results.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        onSelectProduct(product);
                        onClose();
                      }}
                      className="group flex items-center gap-4 text-left p-2 hover:bg-ivory-deep/70 transition-colors"
                    >
                      <div className="w-16 h-20 bg-ivory-deep overflow-hidden shrink-0">
                        <img
                          src={product.image}
                          alt={product.name}
                          className={`w-full h-full object-cover ${product.imageCropClass ?? ''}`}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-gold-dark">
                          {product.categoryLabel}
                        </p>
                        <p className="font-serif text-xl text-forest group-hover:text-forest-light truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-charcoal-muted mt-0.5">{product.priceLabel}</p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-charcoal-soft group-hover:text-forest shrink-0" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
