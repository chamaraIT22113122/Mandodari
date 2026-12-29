import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Compass, Leaf, HandHeart, Sparkles } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';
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

      {/* CTA Footer Strip */}
      <section className="py-16 max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.26em] text-[#8C6C3A] font-semibold">
            Experience Ceylon
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#112A22] mt-1">
            Explore Our Collections or Connect With Us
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
      </section>
    </div>
  );
};
