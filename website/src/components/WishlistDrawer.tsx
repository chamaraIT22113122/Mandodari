import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { Product } from '../data/catalog';

interface WishlistDrawerProps {
  open: boolean;
  items: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onMoveToBag: (product: Product) => void;
  onOpenProduct: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  items,
  onClose,
  onRemove,
  onMoveToBag,
  onOpenProduct,
}) => {
  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-forest-dark/65 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Wishlist"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-ivory h-full flex flex-col shadow-2xl border-l border-ivory-border"
          >
            <div className="px-7 py-6 border-b border-ivory-border flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-gold-dark">Saved</p>
                <h2 className="font-serif text-2xl text-forest">Your Wishlist</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close wishlist"
                className="p-2 text-charcoal hover:text-forest"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-7 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <p className="font-serif text-2xl text-forest">No saved items yet</p>
                  <p className="text-xs text-charcoal-muted mt-2 max-w-xs leading-relaxed">
                    Save your favourite Mandodari Ceylon formulations and handcrafted pieces to
                    revisit anytime.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-ivory-border">
                  {items.map((product) => (
                    <div key={product.id} className="flex gap-4 py-5 first:pt-0">
                      <button
                        type="button"
                        onClick={() => {
                          onOpenProduct(product);
                          onClose();
                        }}
                        className="w-20 h-24 bg-ivory-deep overflow-hidden shrink-0"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className={`w-full h-full object-cover ${product.imageCropClass ?? ''}`}
                        />
                      </button>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              onOpenProduct(product);
                              onClose();
                            }}
                            className="text-left font-serif text-xl text-forest leading-snug hover:text-gold-dark"
                          >
                            {product.name}
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemove(product.id)}
                            aria-label={`Remove ${product.name} from wishlist`}
                            className="text-charcoal-soft hover:text-charcoal"
                          >
                            <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                          </button>
                        </div>
                        <p className="text-xs text-charcoal-muted mt-1">{product.priceLabel}</p>
                        <button
                          type="button"
                          onClick={() => onMoveToBag(product)}
                          className="mt-3 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-forest font-medium border-b border-forest pb-0.5 hover:text-gold-dark hover:border-gold-dark"
                        >
                          <ShoppingBag className="w-3 h-3" />
                          Add to Bag
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
