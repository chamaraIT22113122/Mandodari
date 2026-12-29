import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, ArrowRight } from 'lucide-react';
import { Product, STORE_INFO } from '../data/catalog';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onOpenFullPage: (product: Product) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onOpenFullPage,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (product) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Mandodari Ceylon! I would like to inquire about ${product.name} (SKU: ${product.sku}).`
  )}`;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-dark/75 backdrop-blur-sm"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-3xl bg-ivory border border-ivory-border shadow-2xl grid grid-cols-1 md:grid-cols-12 overflow-hidden"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="absolute top-4 right-4 z-10 w-9 h-9 bg-ivory/90 border border-ivory-border text-forest hover:bg-forest hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>

          <div className="md:col-span-5 bg-ivory-deep min-h-[260px] overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className={`w-full h-full object-cover ${product.imageCropClass ?? ''}`}
            />
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-gold-dark">
                {product.categoryLabel} · SKU {product.sku}
              </p>
              <h3 className="font-serif text-3xl text-forest mt-1.5 leading-tight">
                {product.name}
              </h3>
              <p className="font-serif text-xl text-charcoal mt-2">{product.priceLabel}</p>
              <p className="mt-4 text-xs sm:text-sm text-charcoal-muted leading-[1.75] font-light">
                {product.fullDescription}
              </p>
              <p className="mt-4 text-xs text-charcoal">
                <span className="uppercase tracking-[0.18em] text-[10px] text-gold-dark font-medium mr-2">
                  Ingredients:
                </span>
                {product.ingredients.join(' · ')}
              </p>
            </div>

            <div className="mt-7 pt-5 border-t border-ivory-border space-y-3">
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product);
                    onClose();
                  }}
                  className="flex-1 py-3.5 px-5 bg-forest hover:bg-forest-light text-white text-[11px] uppercase tracking-[0.2em] font-medium transition-colors"
                >
                  Add to Bag
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 py-3.5 px-4 border border-forest text-forest hover:bg-forest hover:text-white text-[11px] uppercase tracking-[0.18em] font-medium transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Inquire
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  onOpenFullPage(product);
                  onClose();
                }}
                className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-charcoal-muted hover:text-forest"
              >
                View Full Product Details
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
