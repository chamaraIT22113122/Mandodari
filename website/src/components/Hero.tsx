import { assetUrl } from '../utils/assets';
import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Product } from '../data/catalog';
import { MagneticButton, KineticMarquee, FloatingGoldMotes } from './MotionPrimitives';

interface HeroProps {
  onExploreCollection: () => void;
  onExploreStory: () => void;
  onOpenProduct?: (product: Product) => void;
}

interface HeroSlide {
  id: string;
  index: string;
  chapter: string;
  eyebrow: string;
  headlineTop: string;
  headlineAccent: string;
  description: string;
  image: string;
  hotspots: {
    x: string;
    y: string;
    title: string;
    detail: string;
  }[];
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'sanctuary',
    index: '01',
    chapter: 'Botanical Sanctuary',
    eyebrow: 'Mandodari Ceylon · Peliyagoda, Sri Lanka',
    headlineTop: 'THE ESSENCE',
    headlineAccent: 'OF CEYLON.',
    description:
      'Discover a world of natural beauty, authentic flavours and timeless craftsmanship, inspired by the heart of Sri Lanka.',
    image: assetUrl('/images/hero-ceylon-sanctuary.jpg'),
    hotspots: [
      {
        x: '38%',
        y: '46%',
        title: 'Cold-Infused Botanical Elixir',
        detail: '100% chemical-free Sri Lankan herbal oil formulations',
      },
      {
        x: '64%',
        y: '55%',
        title: 'Single-Origin Spiced Tea',
        detail: 'Ceylon black tea blended with seven aromatic island spices',
      },
      {
        x: '24%',
        y: '62%',
        title: 'True Ceylon Cinnamon',
        detail: 'Cinnamomum verum — delicately sweet Sri Lankan quills',
      },
    ],
  },
  {
    id: 'spices',
    index: '02',
    chapter: 'Ceylon Spices',
    eyebrow: 'Single-Origin Island Harvest',
    headlineTop: 'HARVESTED',
    headlineAccent: 'IN CEYLON.',
    description:
      'Aromatic True Ceylon Cinnamon, green cardamom, cloves, black pepper and sun-dried ginger milled fresh for daily warmth.',
    image: assetUrl('/images/editorial-ceylon-spices.jpg'),
    hotspots: [
      {
        x: '52%',
        y: '44%',
        title: 'Five-Spice Wellness Blend',
        detail: 'Crafted for spiced tea, highland coffee & Sri Lankan cuisine',
      },
      {
        x: '72%',
        y: '66%',
        title: 'Whole Island Botanicals',
        detail: 'Hand-selected spices with zero artificial flavouring',
      },
    ],
  },
  {
    id: 'rituals',
    index: '03',
    chapter: 'Ayurvedic Rituals',
    eyebrow: 'Chemical-Free Natural Beauty',
    headlineTop: 'ROOTED IN',
    headlineAccent: 'PURE NATURE.',
    description:
      'Hand-poured Veniwel & Sandalwood soaps, Kaolin clay herbal scrubs, and cooling island aloe tailored for radiant skin.',
    image: assetUrl('/images/editorial-herbal-scrub.jpg'),
    hotspots: [
      {
        x: '54%',
        y: '48%',
        title: '2-in-1 Botanical Clay Pack',
        detail: 'Fine natural exfoliants paired with purifying Kaolin Clay',
      },
      {
        x: '76%',
        y: '60%',
        title: 'Fresh Island Botanicals',
        detail: 'Enriched with Sri Lankan turmeric, aloe & gentle plant oils',
      },
    ],
  },
];

const SLIDE_DURATION_MS = 7500;

export const Hero: React.FC<HeroProps> = ({ onExploreCollection, onExploreStory }) => {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [hoveredHotspot, setHoveredHotspot] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, []);

  const activeSlide = HERO_SLIDES[activeSlideIdx];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <>
      <section
        ref={ref}
        onMouseMove={handleMouseMove}
        className="relative min-h-[100svh] lg:h-screen lg:max-h-[1040px] w-full overflow-hidden bg-[#0D261E] text-white flex flex-col justify-between pt-28 sm:pt-32"
      >
        {/* Full-Bleed Multi-Chapter Cinematic Backdrop */}
        <motion.div style={{ y: bgY }} className="absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeSlide.id}
              src={activeSlide.image}
              alt={activeSlide.chapter}
              initial={{ opacity: 0, scale: 1.07 }}
              animate={{ opacity: 1, scale: 1.0 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover object-center"
            />
          </AnimatePresence>

          {/* Editorial Scrim for Crisp Left Typography while Letting Right Scene Shine */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#071712]/92 via-[#0A2019]/58 to-[#071712]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071712]/90 via-transparent to-[#071712]/40" />

          {/* Subtle Interactive Ambient Gold Light Following Cursor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500 hidden lg:block"
            style={{
              background: `radial-gradient(620px circle at ${mousePos.x}% ${mousePos.y}%, rgba(230, 203, 150, 0.14), transparent 60%)`,
            }}
          />
        </motion.div>

        {/* Atmospheric Floating Golden Motes */}
        <FloatingGoldMotes />

        {/* Interactive Floating Botanical Hotspots (Desktop) */}
        <div className="hidden lg:block absolute inset-0 z-20 pointer-events-none">
          {activeSlide.hotspots.map((spot) => {
            const isOpen = hoveredHotspot === spot.title;
            return (
              <div
                key={spot.title}
                style={{ left: spot.x, top: spot.y }}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
                onMouseEnter={() => setHoveredHotspot(spot.title)}
                onMouseLeave={() => setHoveredHotspot(null)}
              >
                <button
                  type="button"
                  aria-label={spot.title}
                  onFocus={() => setHoveredHotspot(spot.title)}
                  onBlur={() => setHoveredHotspot(null)}
                  className="relative w-8 h-8 flex items-center justify-center group"
                >
                  <span className="absolute inset-0 rounded-full bg-[#E6CB96]/35 animate-ping" />
                  <span className="relative w-3.5 h-3.5 rounded-full bg-[#E6CB96] border-2 border-[#0D261E] shadow-lg group-hover:scale-125 transition-transform" />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-1/2 -translate-x-1/2 bottom-10 w-60 p-3.5 rounded-2xl bg-[#0D261E]/95 backdrop-blur-xl border border-[#E6CB96]/40 shadow-2xl text-left"
                    >
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#E6CB96] font-semibold">
                        Botanical Note
                      </p>
                      <p className="font-serif text-lg text-white leading-snug mt-0.5">
                        {spot.title}
                      </p>
                      <p className="text-xs text-[#E5DFD3] mt-1 leading-relaxed">{spot.detail}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Center-Left Editorial Statement */}
        <div className="relative z-10 flex-1 flex items-center max-w-[1400px] mx-auto px-6 lg:px-12 w-full pointer-events-none">
          <div className="max-w-2xl pointer-events-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#E6CB96]/35 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.26em] text-[#F3DFAF] font-medium mb-5 sm:mb-6">
                  <Sparkles className="w-3.5 h-3.5 text-[#E6CB96] shrink-0" />
                  <span className="truncate">{activeSlide.eyebrow}</span>
                </div>

                <h1 className="font-serif text-[44px] sm:text-7xl lg:text-[90px] font-medium leading-[0.98] tracking-[0.01em] text-white">
                  {activeSlide.headlineTop}
                  <br />
                  <span className="italic text-[#E6CB96] font-normal">
                    {activeSlide.headlineAccent}
                  </span>
                </h1>

                <p className="mt-5 sm:mt-6 text-sm sm:text-lg text-[#F4EFE6] max-w-lg leading-[1.7] font-normal">
                  {activeSlide.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-5">
              <MagneticButton
                type="button"
                onClick={onExploreCollection}
                className="group inline-flex items-center justify-center gap-3 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#D7BC8A] hover:bg-[#E6CB96] text-[#0D261E] text-xs uppercase tracking-[0.2em] font-bold shadow-[0_14px_35px_-10px_rgba(215,188,138,0.55)] transition-colors"
              >
                Explore Collection
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  strokeWidth={2}
                />
              </MagneticButton>

              <button
                type="button"
                onClick={onExploreStory}
                className="px-7 py-3.5 sm:py-4 rounded-full border border-white/40 hover:border-[#E6CB96] bg-white/10 backdrop-blur-md text-white hover:text-[#E6CB96] text-xs uppercase tracking-[0.2em] font-semibold transition-colors text-center"
              >
                Our Story
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Architectural 3-Chapter Scene Dock */}
        <div className="relative z-20 max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-12 pb-6 sm:pb-7 pt-8 w-full">
          <div className="grid grid-cols-3 gap-3 sm:gap-8 pt-4 sm:pt-5 border-t border-white/20">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeSlideIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveSlideIdx(idx)}
                  className="group text-left relative pt-3 min-h-[44px]"
                >
                  {/* Animated Progress Line */}
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-white/20 overflow-hidden">
                    {isActive && (
                      <motion.div
                        key={`progress-${slide.id}-${activeSlideIdx}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }}
                        className="h-full bg-[#E6CB96] origin-left"
                      />
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2.5">
                    <span
                      className={`text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] transition-colors ${
                        isActive ? 'text-[#E6CB96]' : 'text-white/55 group-hover:text-white/85'
                      }`}
                    >
                      {slide.index}
                    </span>
                    <span
                      className={`text-[10px] sm:text-sm uppercase tracking-[0.1em] sm:tracking-[0.16em] font-medium truncate transition-colors ${
                        isActive ? 'text-white' : 'text-white/60 group-hover:text-white'
                      }`}
                    >
                      {slide.chapter}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Living Kinetic Botanical Marquee */}
      <KineticMarquee />
    </>
  );
};
