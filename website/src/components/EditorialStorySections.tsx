import { assetUrl } from '../utils/assets';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Leaf, Sparkles, Compass, HandHeart, Check } from 'lucide-react';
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
    highlight: 'True Ceylon Cinnamon, Green Cardamom, Cloves, Black Pepper & Dried Ginger',
  },
  {
    id: 'rosemary-hair-oil',
    tabLabel: '02 · Botanical Hair Elixir',
    eyebrow: 'Cold-Infused Scalp Ritual',
    highlight: 'Rosemary, Virgin Coconut, Sweet Almond, Castor, Fenugreek & Black Seed',
  },
  {
    id: 'handmade-cane-handbags',
    tabLabel: '03 · Hand-Woven Craft',
    eyebrow: 'Artisanal Island Silhouette',
    highlight: '100% Sustainably Harvested Sri Lankan Rattan & Natural Cane',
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
    <>
      {/* SECTION 07 — Cinematic High-Contrast Storytelling */}
      <section
        id="our-story"
        className="relative py-24 lg:py-32 bg-[#0D261E] text-white overflow-hidden"
      >
        {/* Subtle Drifting Ambient Gold Aura */}
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 30, -20, 0], y: [0, -20, 15, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #D7BC8A 0%, transparent 70%)' }}
        />
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6"
            >
              <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 border border-[#E6CB96]/30 text-[11px] uppercase tracking-[0.26em] text-[#E6CB96] font-semibold">
                Heritage &amp; Craft
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[62px] leading-[1.06] font-medium text-white mt-5">
                More Than Products.
                <br />
                <span className="italic text-[#E6CB96] font-normal">A Story of Ceylon.</span>
              </h2>
              <p className="mt-6 text-base text-[#EFE9DD] leading-[1.8] max-w-xl">
                What began five years ago with a single wooden soap mould handmade by Surangi
                Mandodari’s husband has blossomed into a recognized Sri Lankan natural beauty and
                Ceylon spice house—celebrated at Good Market Sri Lanka, Saviyaka Abhiman (BMICH),
                the Pakistan Lifestyle Exhibition, and the NIA Awards for Innovation &amp;
                Commercialization.
              </p>

              <div className="mt-9 grid grid-cols-2 sm:grid-cols-3 gap-3.5 max-w-xl">
                <div className="p-4 rounded-2xl bg-[#173D30] border border-white/10">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#E6CB96] font-semibold">
                    Recognition
                  </p>
                  <p className="font-serif text-xl text-white mt-1">NIA Awards 2026</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#173D30] border border-white/10">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#E6CB96] font-semibold">
                    Community
                  </p>
                  <p className="font-serif text-xl text-white mt-1">Good Market SL</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#173D30] border border-white/10 col-span-2 sm:col-span-1">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#E6CB96] font-semibold">
                    Heritage
                  </p>
                  <p className="font-serif text-xl text-white mt-1">5+ Years Crafted</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="lg:col-span-6 grid grid-cols-12 gap-4"
            >
              <div className="col-span-7 aspect-[3/4] rounded-3xl bg-[#173D30] overflow-hidden shadow-2xl">
                <img
                  src={assetUrl("/images/editorial-ceylon-spices.jpg")}
                  alt="Authentic Ceylon Spices harvest"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-5 flex flex-col gap-4">
                <div className="flex-1 rounded-3xl bg-[#173D30] overflow-hidden shadow-xl">
                  <img
                    src={assetUrl("/images/editorial-herbal-scrub.jpg")}
                    alt="Natural Ayurvedic botanical clay scrub"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 rounded-3xl bg-[#173D30] overflow-hidden shadow-xl">
                  <img
                    src={assetUrl("/images/editorial-aloe-gel.jpg")}
                    alt="Fresh island Aloe Vera gel"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 08 — Interactive 3-Mode Ceylon Ritual Stage */}
      <section className="py-24 lg:py-32 bg-[#F6F1E7] border-b border-[#DDD3C1]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#8C6C3A] font-semibold">
                Interactive Sensory Stage
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#112A22] mt-2">
                Experience the Signature Rituals
              </h2>
            </div>

            {/* Animated layoutId Mode Switcher (Stacks cleanly on mobile) */}
            <div className="grid grid-cols-1 sm:inline-flex gap-1.5 sm:gap-2 p-1.5 rounded-2xl sm:rounded-full bg-[#EDE5D6] border border-[#DDD3C1] w-full sm:w-auto">
              {RITUAL_MODES.map((mode) => {
                const isActive = mode.id === activeMode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setActiveModeId(mode.id)}
                    className={`relative px-4 sm:px-5 py-2.5 rounded-xl sm:rounded-full text-xs uppercase tracking-[0.14em] font-semibold transition-colors text-center ${
                      isActive ? 'text-white' : 'text-[#112A22] hover:text-[#173D30]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="ritualStagePill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-xl sm:rounded-full bg-[#173D30]"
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
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center bg-[#FAF7F2] rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#DDD3C1] shadow-editorial"
            >
              <div className="lg:col-span-6">
                <TiltCard3D maxTilt={5} className="rounded-2xl overflow-hidden bg-[#EDE5D6] aspect-[4/4.2]">
                  <img
                    src={activeProduct.image}
                    alt={activeProduct.name}
                    className={`w-full h-full object-cover ${activeProduct.imageCropClass ?? ''}`}
                  />
                </TiltCard3D>
              </div>

              <div className="lg:col-span-6">
                <p className="text-xs uppercase tracking-[0.24em] text-[#8C6C3A] font-semibold">
                  {activeMode.eyebrow}
                </p>
                <h3 className="font-serif text-4xl sm:text-5xl font-medium text-[#112A22] mt-2 leading-tight">
                  {activeProduct.name}
                </h3>
                <p className="mt-5 text-sm sm:text-base text-[#3A4741] leading-[1.8]">
                  {activeProduct.fullDescription}
                </p>

                <div className="mt-6 p-5 rounded-2xl bg-[#EDE5D6] border border-[#DDD3C1]">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6C3A] font-semibold mb-2.5">
                    Key Botanicals &amp; Materials
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeProduct.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF7F2] text-xs font-medium text-[#112A22] border border-[#DDD3C1]"
                      >
                        <Check className="w-3 h-3 text-[#173D30]" />
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex items-baseline gap-4">
                  <span className="font-serif text-2xl font-medium text-[#112A22]">
                    {activeProduct.priceLabel}
                  </span>
                  <span className="text-xs text-[#4A5952] font-medium">
                    Origin: {activeProduct.origin}
                  </span>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <MagneticButton
                    type="button"
                    onClick={() => onAddToCart(activeProduct)}
                    className="px-8 py-4 rounded-full bg-[#173D30] hover:bg-[#225241] text-white text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
                  >
                    Add to Bag
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={() => onOpenProduct(activeProduct)}
                    className="group inline-flex items-center gap-2.5 px-6 py-4 rounded-full border border-[#173D30] text-[#112A22] hover:bg-[#173D30] hover:text-white text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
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

      {/* SECTION 09 — Brand Values */}
      <section className="py-20 lg:py-24 bg-[#FAF7F2] border-b border-[#DDD3C1]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Compass,
                title: 'Authentic Ceylon Identity',
                desc: 'Rooted in Peliyagoda, celebrating Sri Lankan botanicals, tea, spices, and island craft.',
              },
              {
                icon: Leaf,
                title: 'Natural Inspiration',
                desc: 'Chemical-free skincare and pure herbal blends guided by traditional Sri Lankan ingredients.',
              },
              {
                icon: HandHeart,
                title: 'Traditional Craftsmanship',
                desc: 'Handmade herbal soaps, cold-blended oils, and hand-woven cane bags and palm hats.',
              },
              {
                icon: Sparkles,
                title: 'Thoughtful Curation',
                desc: 'Selected for daily beauty rituals, warming spiced beverages, and effortless island living.',
              },
            ].map(({ icon: Icon, title, desc }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="group p-6 rounded-2xl bg-[#F6F1E7] border border-[#DDD3C1] hover:border-[#C4A46A] hover:shadow-editorial transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-full bg-[#173D30] text-[#E6CB96] flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  <Icon className="w-5 h-5" strokeWidth={1.6} />
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#112A22]">{title}</h3>
                <p className="mt-2.5 text-xs sm:text-sm text-[#3A4741] leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
