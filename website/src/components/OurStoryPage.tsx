import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Leaf,
  HandHeart,
  Sparkles,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from 'lucide-react';
import { STORE_INFO, INSTAGRAM_POSTS } from '../data/catalog';
import { assetUrl } from '../utils/assets';

interface OurStoryPageProps {
  onBackHome: () => void;
  onExploreShop: () => void;
  onOpenContact: () => void;
}

const TIMELINE = [
  {
    year: '5 Years Ago',
    title: 'A Single Handmade Wooden Mould',
    desc: 'Mandodari Ceylon began in Surangi Mandodari’s home with a single wooden soap mould handcrafted by her husband and a deep passion for natural, chemical-free Sri Lankan skincare.',
    image: assetUrl('/images/ig/ig-wooden-mould.jpg'),
  },
  {
    year: 'Growing the Craft',
    title: 'From Herbal Soaps to Ceylon Botanicals & Spices',
    desc: 'Expanding from handmade soaps into cold-infused Rosemary hair elixirs, Avocado & Sweet Almond body oils, single-origin Ceylon spiced tea & coffee, and hand-woven cane fashion.',
    image: assetUrl('/images/ig/ig-five-years-soap.jpg'),
  },
  {
    year: 'Community',
    title: 'Good Market Sri Lanka & Global Friends',
    desc: 'Becoming a familiar artisan presence at Good Market Sri Lanka, welcoming visitors from the USA, Taiwan, and around the world to experience authentic Ceylon craftsmanship.',
    image: assetUrl('/images/ig/ig-good-market-usa.jpg'),
  },
  {
    year: '2026 Milestone',
    title: 'NIA Awards & National Exhibitions',
    desc: 'Honoured at the NIA Awards (Segment III: Innovation & Commercialization) and showcased at Saviyaka Abhiman 2026 (BMICH) and the Pakistan Lifestyle Exhibition.',
    image: assetUrl('/images/ig/ig-nia-award.jpg'),
  },
];

export const OurStoryPage: React.FC<OurStoryPageProps> = ({
  onBackHome,
  onExploreShop,
  onOpenContact,
}) => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((i) => (i === null ? null : (i + 1) % INSTAGRAM_POSTS.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + INSTAGRAM_POSTS.length) % INSTAGRAM_POSTS.length
        );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  const activePhoto = lightboxIdx !== null ? INSTAGRAM_POSTS[lightboxIdx] : null;

  return (
    <div className="pt-[108px] bg-[#F6F1E7] min-h-screen">
      {/* Editorial Hero Header */}
      <section className="bg-[#0D261E] text-white border-b border-[#C4A46A]/30">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#E6CB96] hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </button>
            <p className="text-xs uppercase tracking-[0.28em] text-[#E6CB96] font-semibold">
              Our Story · {STORE_INFO.founderName}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium mt-3 leading-[1.06]">
              Naturally Inspired,{' '}
              <span className="italic text-[#E6CB96] font-normal">Handmade with Love.</span>
            </h1>
            <p className="mt-6 text-base text-[#EFE9DD] leading-[1.8] max-w-2xl">
              {STORE_INFO.originStatement}
            </p>
          </div>

          <div className="lg:col-span-5 aspect-[4/4.2] rounded-3xl overflow-hidden bg-[#173D30] shadow-2xl border border-white/15">
            <img
              src={assetUrl('/images/ig/ig-exhibition-2026.jpg')}
              alt="Mandodari Ceylon exhibition showcase"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4-Chapter Journey Timeline */}
      <section className="py-20 lg:py-28 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="mb-14">
          <p className="text-xs uppercase tracking-[0.28em] text-[#8C6C3A] font-semibold">
            Five Years of Heritage
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#112A22] mt-2">
            From One Wooden Mould to the World
          </h2>
        </div>

        <div className="space-y-10">
          {TIMELINE.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 rounded-3xl bg-[#FAF7F2] border border-[#DDD3C1]"
            >
              <div
                className={`lg:col-span-5 aspect-[16/11] rounded-2xl overflow-hidden bg-[#EDE5D6] ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#173D30] text-[#E6CB96] text-[10px] uppercase tracking-[0.22em] font-semibold">
                  {item.year}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#112A22] mt-4">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-[#3A4741] leading-[1.85]">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-[#EDE5D6] border-y border-[#DDD3C1]">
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
                title: 'Chemical-Free Purity',
                desc: 'Pure herbal blends and cold-pressed oils guided by traditional Sri Lankan ingredients.',
              },
              {
                icon: HandHeart,
                title: 'Artisanal Craft',
                desc: 'Small-batch handmade soaps, botanical oils, and hand-woven cane bags and palm hats.',
              },
              {
                icon: Sparkles,
                title: 'Global Sharing',
                desc: 'Sharing the natural goodness of Ceylon with local customers and international visitors.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-6 rounded-2xl bg-[#FAF7F2] border border-[#DDD3C1]"
              >
                <div className="w-11 h-11 rounded-full bg-[#173D30] text-[#E6CB96] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" strokeWidth={1.6} />
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#112A22]">{title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-[#3A4741] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Moments & Milestones Gallery */}
      <section className="py-20 lg:py-28 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#8C6C3A] font-semibold">
              Photo Archive
            </p>
            <h2 className="font-serif text-4xl font-medium text-[#112A22] mt-2">
              Moments &amp; Milestones
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onExploreShop}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#173D30] hover:bg-[#225241] text-white text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
            >
              Shop Collection
              <ArrowRight className="w-4 h-4 text-[#E6CB96]" />
            </button>
            <button
              type="button"
              onClick={onOpenContact}
              className="px-6 py-3.5 rounded-full border border-[#173D30] text-[#112A22] hover:bg-[#173D30] hover:text-white text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
            >
              Contact Us
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {INSTAGRAM_POSTS.map((post, idx) => (
            <button
              key={post.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative aspect-[4/3.6] rounded-2xl overflow-hidden bg-[#173D30] text-left shadow-sm hover:shadow-editorial transition-shadow"
            >
              <img
                src={post.image}
                alt={post.caption}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081A14]/90 via-[#081A14]/30 to-transparent" />
              <span className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/15 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#E6CB96] font-semibold">
                  {post.tag} · {post.date}
                </p>
                <p className="text-xs text-white line-clamp-2 mt-1">{post.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIdx !== null && (
          <div
            className="fixed inset-0 z-50 bg-[#071712]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.tag}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#0D261E] border border-[#C4A46A]/40 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#0D261E]/85 border border-white/20 text-white hover:bg-[#E6CB96] hover:text-[#0D261E] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="md:col-span-7 bg-[#071712] aspect-square md:aspect-auto md:min-h-[440px]">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.caption}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between text-white">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#E6CB96] font-semibold">
                    {activePhoto.tag} · {activePhoto.date}
                  </p>
                  <p className="mt-4 text-sm text-[#EFE9DD] leading-relaxed">
                    {activePhoto.caption}
                  </p>
                </div>
                <div className="mt-8 pt-5 border-t border-white/15 flex items-center justify-between">
                  <span className="text-xs text-[#CFC7B8]">
                    {lightboxIdx + 1} / {INSTAGRAM_POSTS.length}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx(
                          (lightboxIdx - 1 + INSTAGRAM_POSTS.length) % INSTAGRAM_POSTS.length
                        )
                      }
                      aria-label="Previous"
                      className="w-10 h-10 rounded-full border border-white/25 hover:border-[#E6CB96] flex items-center justify-center"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx((lightboxIdx + 1) % INSTAGRAM_POSTS.length)}
                      aria-label="Next"
                      className="w-10 h-10 rounded-full bg-[#D7BC8A] text-[#0D261E] flex items-center justify-center"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
