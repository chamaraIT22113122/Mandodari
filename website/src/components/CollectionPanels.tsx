import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS, CollectionSlug } from '../data/catalog';
import { TiltCard3D } from './MotionPrimitives';

interface CollectionPanelsProps {
  onSelectCollection: (slug: CollectionSlug) => void;
}

export const CollectionPanels: React.FC<CollectionPanelsProps> = ({ onSelectCollection }) => {
  const [beauty, spices, teaCoffee, bags, hats] = COLLECTIONS;

  const renderPanel = (
    col: typeof beauty,
    aspectClass: string,
    delay = 0
  ) => (
    <motion.div
      key={col.slug}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4, delay }}
      className="h-full"
    >
      <TiltCard3D maxTilt={4} className="h-full rounded-3xl overflow-hidden shadow-editorial">
        <button
          type="button"
          data-cursor="EXPLORE"
          onClick={() => onSelectCollection(col.slug)}
          className={`group relative block w-full ${aspectClass} text-left overflow-hidden bg-[#173D30]`}
        >
          <img
            src={col.image}
            alt={col.title}
            loading="lazy"
            className={`w-full h-full object-cover transition-transform duration-1000 ease-out ${
              col.imageCropClass
                ? `${col.imageCropClass} group-hover:scale-[1.48]`
                : 'group-hover:scale-[1.06]'
            }`}
          />

          {/* Guaranteed high-contrast dark gradient for pure white typography */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#081A14]/95 via-[#0B221B]/45 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex items-end justify-between gap-4">
            <div className="max-w-md">
              <span className="inline-block text-[10px] uppercase tracking-[0.26em] text-[#E6CB96] font-semibold">
                {col.eyebrow}
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium text-white mt-1 leading-tight">
                {col.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#EFE9DD] mt-2 line-clamp-2 leading-relaxed">
                {col.description}
              </p>
            </div>

            <span className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/30 group-hover:bg-[#D7BC8A] group-hover:border-[#D7BC8A] group-hover:text-[#0D261E] text-white flex items-center justify-center shrink-0 transition-all duration-300">
              <ArrowUpRight className="w-5 h-5" strokeWidth={1.75} />
            </span>
          </div>
        </button>
      </TiltCard3D>
    </motion.div>
  );

  return (
    <section id="collections" className="py-24 lg:py-32 bg-[#F6F1E7]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#8C6C3A] font-semibold">
              Shop by Collection
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#112A22] mt-2">
              Five Expressions of Ceylon
            </h2>
          </div>
          <p className="text-sm text-[#3A4741] max-w-sm leading-relaxed">
            Explore our five curated pillars—from chemical-free Ayurvedic skincare to pure island
            spices and hand-woven cane craft.
          </p>
        </div>

        {/* Modern Bento Grid — Row 1 (Equal Flush Height) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6 items-stretch">
          <div className="lg:col-span-7">{renderPanel(beauty, 'h-[400px] sm:h-[460px] lg:h-[520px]', 0)}</div>
          <div className="lg:col-span-5">{renderPanel(spices, 'h-[400px] sm:h-[460px] lg:h-[520px]', 0.08)}</div>
        </div>

        {/* Modern Bento Grid — Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {renderPanel(teaCoffee, 'aspect-[4/4.4]', 0.05)}
          {renderPanel(bags, 'aspect-[4/4.4]', 0.12)}
          {renderPanel(hats, 'aspect-[4/4.4]', 0.18)}
        </div>
      </div>
    </section>
  );
};
