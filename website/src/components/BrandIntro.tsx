import { assetUrl } from '../utils/assets';
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { TiltCard3D } from './MotionPrimitives';

interface BrandIntroProps {
  onExploreStory: () => void;
}

export const BrandIntro: React.FC<BrandIntroProps> = ({ onExploreStory }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const floatY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <section
      ref={sectionRef}
      className="py-24 lg:py-32 bg-[#FAF7F2] border-b border-[#DDD3C1] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <span className="inline-block text-xs uppercase tracking-[0.28em] text-[#8C6C3A] font-semibold">
              The House of Mandodari
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[58px] leading-[1.06] font-medium text-[#112A22] mt-4">
              Rooted in Nature.
              <br />
              <span className="italic font-normal text-[#173D30]">Inspired by Ceylon.</span>
            </h2>
            <p className="mt-7 text-sm sm:text-base text-[#3A4741] leading-[1.85]">
              Small-batch natural skincare, authentic Ceylon spices, and hand-woven cane craft—made
              without harsh chemicals in Peliyagoda, Sri Lanka.
            </p>
            <button
              type="button"
              onClick={onExploreStory}
              className="group mt-9 inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#173D30] hover:bg-[#225241] text-white text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              Explore Our Story
              <ArrowRight
                className="w-4 h-4 text-[#E6CB96] group-hover:translate-x-1 transition-transform"
                strokeWidth={1.75}
              />
            </button>
          </motion.div>

          {/* Right Layered Parallax Visual Composition */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-5 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7 }}
              className="col-span-8"
            >
              <TiltCard3D maxTilt={4} className="rounded-3xl overflow-hidden shadow-editorial aspect-[4/4.6] bg-[#EDE5D6]">
                <img
                  src={assetUrl("/images/rosemary-hair-oil-clean.png")}
                  alt="Mandodari Ceylon botanical hair elixir"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </TiltCard3D>
            </motion.div>

            <motion.div style={{ y: floatY }} className="col-span-4 space-y-5">
              <TiltCard3D maxTilt={5} className="rounded-3xl overflow-hidden shadow-editorial aspect-[3/4] bg-[#EDE5D6]">
                <img
                  src={assetUrl("/images/skincare-gift-set.png")}
                  alt="Mandodari Ceylon coastal natural skincare set"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </TiltCard3D>
              <div className="p-4 rounded-2xl bg-[#EDE5D6] border border-[#DDD3C1]">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#8C6C3A] font-semibold">
                  Founded by Surangi Mandodari
                </p>
                <p className="text-xs text-[#112A22] mt-1 leading-relaxed font-medium">
                  5+ years of handmade Ceylon botanicals · Good Market Sri Lanka &amp; NIA Awards
                  honoree.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
