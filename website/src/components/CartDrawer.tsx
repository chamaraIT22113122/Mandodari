import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, MessageCircle, Mail } from 'lucide-react';
import { Product, STORE_INFO } from '../data/catalog';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
}) => {
  const [customerNote, setCustomerNote] = useState('');

  const knownSubtotalLKR = items.reduce(
    (sum, item) => sum + (item.product.priceLKR ?? 0) * item.quantity,
    0
  );
  const hasQuoteItems = items.some((item) => item.product.priceLKR === null);

  const buildOrderMessage = () => {
    const lines = items.map(
      (item) =>
        `• ${item.product.name} (SKU: ${item.product.sku}) × ${item.quantity} — ${item.product.priceLabel}`
    );

    const summaryLine = hasQuoteItems
      ? knownSubtotalLKR > 0
        ? `Listed items subtotal: LKR ${knownSubtotalLKR.toLocaleString('en-LK')} + quoted items`
        : 'Pricing: Please share current prices & availability'
      : `Subtotal: LKR ${knownSubtotalLKR.toLocaleString('en-LK')}`;

    return [
      'Hello Mandodari Ceylon! I would like to inquire & order the following items:',
      '',
      ...lines,
      '',
      summaryLine,
      customerNote ? `Delivery / Note: ${customerNote}` : '',
      '',
      'Please confirm pricing, delivery options, and payment details.',
    ]
      .filter((line) => line !== undefined)
      .join('\n');
  };

  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    buildOrderMessage()
  )}`;

  const emailUrl = `mailto:${STORE_INFO.email}?subject=${encodeURIComponent(
    'Order & Price Inquiry — Mandodari Ceylon'
  )}&body=${encodeURIComponent(buildOrderMessage())}`;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-forest-dark/65 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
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
                <p className="text-[10px] uppercase tracking-[0.26em] text-gold-dark">
                  Shopping &amp; Inquiry Bag
                </p>
                <h2 className="font-serif text-2xl text-forest">Your Selection</h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close bag"
                className="p-2 text-charcoal hover:text-forest"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-7 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <p className="font-serif text-2xl text-forest">Your bag is empty</p>
                  <p className="text-xs text-charcoal-muted mt-2 max-w-xs leading-relaxed">
                    Add Mandodari Ceylon products to submit a direct WhatsApp or email order
                    inquiry.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-7 px-7 py-3 bg-forest text-white text-[10px] uppercase tracking-[0.22em] font-medium"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-ivory-border">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex gap-4 py-5 first:pt-0">
                      <div className="w-20 h-24 bg-ivory-deep overflow-hidden shrink-0">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className={`w-full h-full object-cover ${
                            item.product.imageCropClass ?? ''
                          }`}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif text-lg text-forest leading-snug">
                            {item.product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemove(item.product.id)}
                            aria-label={`Remove ${item.product.name}`}
                            className="text-charcoal-soft hover:text-charcoal"
                          >
                            <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                          </button>
                        </div>
                        <p className="text-xs text-charcoal-muted mt-0.5">
                          {item.product.priceLabel}
                        </p>

                        <div className="mt-3 inline-flex items-center border border-ivory-border">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.product.id, -1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-forest"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs font-medium text-charcoal">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.product.id, 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-forest"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="pt-5">
                    <label
                      htmlFor="bag-note"
                      className="block text-[10px] uppercase tracking-[0.22em] text-gold-dark mb-2"
                    >
                      Delivery City or Special Request
                    </label>
                    <textarea
                      id="bag-note"
                      rows={2}
                      value={customerNote}
                      onChange={(e) => setCustomerNote(e.target.value)}
                      placeholder="Share your delivery city or wholesale quantity..."
                      className="w-full py-2 bg-transparent border-b border-ivory-border focus:border-forest focus:outline-none text-xs text-charcoal resize-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-7 border-t border-ivory-border bg-ivory-deep space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-charcoal-muted">
                    Estimated Summary
                  </span>
                  <span className="font-serif text-xl text-forest">
                    {hasQuoteItems
                      ? knownSubtotalLKR > 0
                        ? `LKR ${knownSubtotalLKR.toLocaleString('en-LK')} + Quote`
                        : 'Price upon request'
                      : `LKR ${knownSubtotalLKR.toLocaleString('en-LK')}`}
                  </span>
                </div>
                <p className="text-[11px] text-charcoal-soft leading-relaxed">
                  Orders and pricing are confirmed directly by Mandodari Ceylon (Pvt) Ltd before
                  payment.
                </p>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 bg-forest hover:bg-forest-light text-white text-[11px] uppercase tracking-[0.2em] font-medium transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-gold" />
                  Order &amp; Inquire via WhatsApp
                </a>

                <a
                  href={emailUrl}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 border border-forest/35 hover:border-forest text-forest text-[10px] uppercase tracking-[0.2em] font-medium transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Send Order Inquiry via Email
                </a>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
