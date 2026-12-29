import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { PRODUCTS, Product } from '../data/catalog';
import { TiltCard3D, MagneticButton } from './MotionPrimitives';

interface EditorialStorySectionsProps {
  specialProduct: Product;
  onOpenProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const RITUAL_MODES = [
  {
    id: 'ceylon-spices-tea-mix',
    tabLabel: '01 · Spiced Ceylon Tea',
    eyebrow: 'Single-Origin Highland Infusion',
  },
  {
    id: 'rosemary-hair-oil',
    tabLabel: '02 · Botanical Hair Elixir',
    eyebrow: 'Cold-Infused Scalp Ritual',
  },
  {
    id: 'handmade-cane-handbags',
    tabLabel: '03 · Hand-Woven Craft',
    eyebrow: 'Artisanal Island Silhouette',
  },
];

export const EditorialStorySections: React.FC<EditorialStorySectionsProps> = ({
  specialProduct,
  onOpenProduct,
  onAddToCart,
}) => {
  const [activeModeId, setActiveModeId] = useState(RITUAL_MODES[0].id);

  const activeMode = RITUAL_MODES.find((m) => m.id === activeModeId) ?? RITUAL_MODES[0];
  const activeProduct = PRODUCTS.find((p) => p.id === activeMode.id) ?? specialProduct;

  return (
    <section className="py-24 lg:py-32 bg-[#0D261E] text-white relative overflow-hidden">
      {/* Subtle Drifting Ambient Gold Aura */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 30, -20, 0], y: [0, -20, 15, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #D7BC8A 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#E6CB96] font-semibold">
              Signature Spotlight
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-white mt-2">
              Experience the Signature Rituals
            </h2>
          </div>

          {/* Animated layoutId Mode Switcher */}
          <div className="grid grid-cols-1 sm:inline-flex gap-1.5 sm:gap-2 p-1.5 rounded-2xl sm:rounded-full bg-[#14352A] border border-white/15 w-full sm:w-auto">
            {RITUAL_MODES.map((mode) => {
              const isActive = mode.id === activeMode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setActiveModeId(mode.id)}
                  className={`relative px-4 sm:px-5 py-2.5 rounded-xl sm:rounded-full text-xs uppercase tracking-[0.14em] font-semibold transition-colors text-center ${
                    isActive ? 'text-[#0D261E]' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="ritualStagePill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl sm:rounded-full bg-[#D7BC8A]"
                    />
                  )}
                  <span className="relative z-10">{mode.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeProduct.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center bg-[#14352A] rounded-3xl p-6 sm:p-10 lg:p-12 border border-white/15 shadow-2xl"
          >
            <div className="lg:col-span-6">
              <TiltCard3D
                maxTilt={5}
                className="rounded-2xl overflow-hidden bg-[#0D261E] aspect-[4/4.2]"
              >
                <img
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  className={`w-full h-full object-cover ${activeProduct.imageCropClass ?? ''}`}
                />
              </TiltCard3D>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs uppercase tracking-[0.24em] text-[#E6CB96] font-semibold">
                {activeMode.eyebrow}
              </p>
              <h3 className="font-serif text-4xl sm:text-5xl font-medium text-white mt-2 leading-tight">
                {activeProduct.name}
              </h3>
              <p className="mt-5 text-sm sm:text-base text-[#EFE9DD] leading-[1.8]">
                {activeProduct.fullDescription}
              </p>

              <div className="mt-6 p-5 rounded-2xl bg-[#0D261E] border border-white/10">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#E6CB96] font-semibold mb-2.5">
                  Key Botanicals &amp; Materials
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeProduct.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#173D30] text-xs font-medium text-white border border-white/15"
                    >
                      <Check className="w-3 h-3 text-[#E6CB96]" />
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex items-baseline gap-4">
                <span className="font-serif text-2xl font-medium text-[#E6CB96]">
                  {activeProduct.priceLabel}
                </span>
                <span className="text-xs text-[#CFC7B8] font-medium">
                  Origin: {activeProduct.origin}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton
                  type="button"
                  onClick={() => onAddToCart(activeProduct)}
                  className="px-8 py-4 rounded-full bg-[#D7BC8A] hover:bg-[#E6CB96] text-[#0D261E] text-xs uppercase tracking-[0.2em] font-bold transition-colors"
                >
                  Add to Bag
                </MagneticButton>
                <button
                  type="button"
                  onClick={() => onOpenProduct(activeProduct)}
                  className="group inline-flex items-center gap-2.5 px-6 py-4 rounded-full border border-white/35 text-white hover:border-[#E6CB96] hover:text-[#E6CB96] text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
                >
                  Explore Product
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
