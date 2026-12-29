import { assetUrl } from '../utils/assets';
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CollectionSlug } from '../data/catalog';

interface HorizontalLookbookRailProps {
  onSelectCollection: (slug: CollectionSlug) => void;
}

const LOOKBOOK_FRAMES: {
  src: string;
  chapter: string;
  title: string;
  slug: CollectionSlug;
  crop?: string;
}[] = [
  {
    src: assetUrl('/images/hero-ceylon-sanctuary.jpg'),
    chapter: 'Plate I · Sanctuary',
    title: 'Golden Hour Ceylon Tea & Botanicals',
    slug: 'tea-coffee',
  },
  {
    src: assetUrl('/images/rosemary-hair-oil-clean.png'),
    chapter: 'Plate II · Apothecary',
    title: 'Cold-Infused Rosemary Hair Elixir',
    slug: 'natural-beauty',
  },
  {
    src: assetUrl('/images/editorial-ceylon-spices.jpg'),
    chapter: 'Plate III · Harvest',
    title: 'True Ceylon Cinnamon & Island Spices',
    slug: 'ceylon-spices',
  },
  {
    src: assetUrl('/images/cane-handbags.png'),
    chapter: 'Plate IV · Atelier',
    title: 'Hand-Woven Natural Rattan & Cane',
    slug: 'handmade-bags',
    crop: 'scale-[1.42]',
  },
  {
    src: assetUrl('/images/editorial-herbal-scrub.jpg'),
    chapter: 'Plate V · Ritual',
    title: 'Purifying Kaolin Clay & Herbal Scrub',
    slug: 'natural-beauty',
  },
  {
    src: assetUrl('/images/natural-hats.png'),
    chapter: 'Plate VI · Coast',
    title: 'Sun-Cured Island Palm Hats',
    slug: 'handmade-hats',
    crop: 'scale-[1.42]',
  },
];

export const HorizontalLookbookRail: React.FC<HorizontalLookbookRailProps> = ({
  onSelectCollection,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Gentle scroll-linked horizontal glide
  const railX = useTransform(scrollYProgress, [0, 1], ['2%', '-10%']);

  const scrollByCards = (dir: -1 | 1) => {
    scrollerRef.current?.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="py-24 lg:py-28 bg-[#EDE5D6] border-b border-[#DDD3C1] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-[#8C6C3A] font-semibold">
            Editorial Lookbook
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#112A22] mt-2">
            A Visual Journey Through Ceylon
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            aria-label="Scroll lookbook left"
            className="w-11 h-11 rounded-full border border-[#173D30] text-[#173D30] hover:bg-[#173D30] hover:text-white flex items-center justify-center transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCards(1)}
            aria-label="Scroll lookbook right"
            className="w-11 h-11 rounded-full bg-[#173D30] text-white hover:bg-[#225241] flex items-center justify-center transition-colors"
          >
            <ArrowRight className="w-4 h-4 text-[#E6CB96]" />
          </button>
        </div>
      </div>

      {/* Smooth Horizontal Scroller + Touch Snap + Scroll-Linked Glide */}
      <div
        ref={scrollerRef}
        className="overflow-x-auto snap-x snap-mandatory px-6 lg:px-12 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <motion.div style={{ x: railX }} className="flex gap-5 sm:gap-6 w-max">
          {LOOKBOOK_FRAMES.map((frame) => (
            <button
              key={frame.chapter}
              type="button"
              data-cursor="EXPLORE"
              onClick={() => onSelectCollection(frame.slug)}
              className="snap-start group relative w-[270px] sm:w-[370px] aspect-[4/4.8] rounded-3xl overflow-hidden bg-[#173D30] text-left shrink-0 shadow-editorial"
            >
              <img
                src={frame.src}
                alt={frame.title}
                loading="lazy"
                className={`w-full h-full object-cover transition-transform duration-1000 ease-out ${
                  frame.crop ? `${frame.crop} group-hover:scale-[1.48]` : 'group-hover:scale-[1.06]'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081A14]/92 via-[#081A14]/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#E6CB96] font-semibold">
                  {frame.chapter}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-white mt-1 leading-tight">
                  {frame.title}
                </h3>
              </div>
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
