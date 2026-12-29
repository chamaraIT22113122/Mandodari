import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, Check, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { PRODUCTS, Product, STORE_INFO } from '../data/catalog';

interface GiftBoxBuilderProps {
  onAddMultipleToCart: (products: Product[]) => void;
}

const BOX_STYLES = [
  { id: 'cane-box', label: 'Hand-Woven Cane Gift Box', desc: 'Artisanal Sri Lankan rattan weave' },
  { id: 'linen-pouch', label: 'Ivory Linen Keepsake Pouch', desc: 'Soft reusable botanical fabric' },
];

export const GiftBoxBuilder: React.FC<GiftBoxBuilderProps> = ({ onAddMultipleToCart }) => {
  const [boxStyle, setBoxStyle] = useState(BOX_STYLES[0].id);
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'ceylon-spices-tea-mix',
    'rosemary-hair-oil',
    'mandodari-handmade-herbal-soap',
  ]);
  const [giftNote, setGiftNote] = useState(
    'Wishing you warmth, calm, and the timeless essence of Ceylon.'
  );

  const selectedProducts = selectedIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const toggleProduct = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const activeBoxLabel = BOX_STYLES.find((b) => b.id === boxStyle)?.label ?? BOX_STYLES[0].label;

  const whatsappGiftUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    [
      'Hello Mandodari Ceylon! I would like to order a Custom Curated Gift Box:',
      `Packaging: ${activeBoxLabel}`,
      '',
      'Selected 3 Products:',
      ...selectedProducts.map((p, idx) => `${idx + 1}. ${p.name} (SKU: ${p.sku})`),
      '',
      giftNote ? `Handwritten Gift Card Note: "${giftNote}"` : '',
      '',
      'Please share pricing & delivery options for this gift box.',
    ]
      .filter(Boolean)
      .join('\n')
  )}`;

  return (
    <section className="py-24 lg:py-32 bg-[#F6F1E7] border-b border-[#DDD3C1]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="mb-12">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.28em] text-[#8C6C3A] font-semibold">
            <Gift className="w-4 h-4" />
            Bespoke Sri Lankan Gifting
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#112A22] mt-2">
            Curate Your Ceylon Ritual Box
          </h2>
          <p className="text-sm sm:text-base text-[#3A4741] mt-3 max-w-xl leading-relaxed">
            Choose your keepsake packaging, pick any three Mandodari Ceylon creations, and compose
            a personal card note—previewed live before ordering.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Configurator Controls */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Packaging */}
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#8C6C3A] font-semibold mb-3">
                1. Choose Keepsake Presentation
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {BOX_STYLES.map((style) => {
                  const active = boxStyle === style.id;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setBoxStyle(style.id)}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        active
                          ? 'bg-[#173D30] text-white border-[#173D30] shadow-md'
                          : 'bg-[#FAF7F2] text-[#112A22] border-[#DDD3C1] hover:border-[#173D30]'
                      }`}
                    >
                      <p className="font-serif text-xl font-medium">{style.label}</p>
                      <p
                        className={`text-xs mt-1 ${
                          active ? 'text-[#E5DFD3]' : 'text-[#4A5952]'
                        }`}
                      >
                        {style.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Pick 3 Products */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs uppercase tracking-[0.22em] text-[#8C6C3A] font-semibold">
                  2. Select Three Formulations ({selectedIds.length}/3)
                </p>
                <span className="text-xs text-[#4A5952]">Click any item to swap</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {PRODUCTS.slice(0, 9).map((product) => {
                  const isPicked = selectedIds.includes(product.id);
                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => toggleProduct(product.id)}
                      className={`group relative flex items-center gap-3 p-2.5 rounded-2xl border text-left transition-all ${
                        isPicked
                          ? 'bg-[#173D30] text-white border-[#173D30]'
                          : 'bg-[#FAF7F2] text-[#112A22] border-[#DDD3C1] hover:border-[#8C6C3A]'
                      }`}
                    >
                      <div className="w-12 h-14 rounded-xl overflow-hidden bg-[#EDE5D6] shrink-0">
                        <img
                          src={product.image}
                          alt={product.name}
                          className={`w-full h-full object-cover ${product.imageCropClass ?? ''}`}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-serif text-base leading-tight font-medium truncate">
                          {product.name}
                        </p>
                        <p
                          className={`text-[10px] mt-0.5 truncate ${
                            isPicked ? 'text-[#E6CB96]' : 'text-[#6B7570]'
                          }`}
                        >
                          {product.categoryLabel}
                        </p>
                      </div>
                      {isPicked && (
                        <span className="w-5 h-5 rounded-full bg-[#E6CB96] text-[#0D261E] flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" strokeWidth={2.5} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Personal Gift Note */}
            <div>
              <label
                htmlFor="gift-card-note"
                className="block text-xs uppercase tracking-[0.22em] text-[#8C6C3A] font-semibold mb-2.5"
              >
                3. Handwritten Card Message
              </label>
              <textarea
                id="gift-card-note"
                rows={2}
                maxLength={140}
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="Write a personal note to be printed on our ivory cotton card..."
                className="w-full px-4 py-3 rounded-2xl bg-[#FAF7F2] border border-[#C9BFA9] focus:border-[#173D30] focus:outline-none text-sm text-[#112A22] resize-none"
              />
            </div>
          </div>

          {/* Right: Live Visual Gift Box Preview */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-3xl bg-[#0D261E] text-white p-6 sm:p-8 border border-[#C4A46A]/40 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#E6CB96] font-semibold">
                    Live Gift Box Preview
                  </p>
                  <h3 className="font-serif text-2xl text-white mt-0.5">{activeBoxLabel}</h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-[#E6CB96]">
                  {selectedProducts.length} / 3
                </span>
              </div>

              {/* 3 Visual Slots */}
              <div className="grid grid-cols-3 gap-3 mt-6">
                {[0, 1, 2].map((slotIdx) => {
                  const prod = selectedProducts[slotIdx];
                  return (
                    <motion.div
                      key={slotIdx}
                      layout
                      className="relative aspect-[3/3.8] rounded-2xl bg-[#173D30] border border-white/15 overflow-hidden flex items-center justify-center"
                    >
                      {prod ? (
                        <>
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className={`w-full h-full object-cover ${prod.imageCropClass ?? ''}`}
                          />
                          <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-[#081A14]/95 to-transparent">
                            <p className="text-[10px] leading-tight text-white font-medium line-clamp-2">
                              {prod.name}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleProduct(prod.id)}
                            aria-label={`Remove ${prod.name}`}
                            className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#0D261E]/90 text-white flex items-center justify-center hover:bg-red-700"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </>
                      ) : (
                        <span className="text-[10px] uppercase tracking-widest text-white/40">
                          Slot {slotIdx + 1}
                        </span>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Live Ivory Cotton Gift Card Preview */}
              <div className="mt-6 p-5 rounded-2xl bg-[#FAF7F2] text-[#112A22] border border-[#C4A46A]">
                <p className="text-[9px] uppercase tracking-[0.3em] text-[#8C6C3A] font-semibold">
                  Mandodari Ceylon · Gift Note
                </p>
                <p className="font-serif italic text-lg text-[#112A22] mt-2 leading-snug min-h-[48px]">
                  “{giftNote || 'Your personal note will appear here...'}”
                </p>
              </div>

              {/* Actions */}
              <div className="mt-6 space-y-3">
                <a
                  href={whatsappGiftUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-5 rounded-full bg-[#D7BC8A] hover:bg-[#E6CB96] text-[#0D261E] text-xs uppercase tracking-[0.18em] font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order Custom Gift Box on WhatsApp
                </a>

                <button
                  type="button"
                  disabled={selectedProducts.length === 0}
                  onClick={() => onAddMultipleToCart(selectedProducts)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full border border-white/30 hover:border-[#E6CB96] text-white hover:text-[#E6CB96] text-xs uppercase tracking-[0.18em] font-semibold transition-colors disabled:opacity-40"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add Selected Items to Bag
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
