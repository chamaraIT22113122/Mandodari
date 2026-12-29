import { assetUrl } from '../utils/assets';
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Luxury Opening Brand Curtain (0.9s refined emerald veil parting upward on first load).
 * Custom cursor removed per user request for clean native pointer control.
 */
export const LuxuryExperienceChrome: React.FC = () => {
  const [showCurtain, setShowCurtain] = useState(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      return !sessionStorage.getItem('mandodari_curtain_seen');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!showCurtain) return;
    const timer = window.setTimeout(() => {
      setShowCurtain(false);
      try {
        sessionStorage.setItem('mandodari_curtain_seen', '1');
      } catch {
        // ignore storage errors
      }
    }, 950);
    return () => window.clearTimeout(timer);
  }, [showCurtain]);

  return (
    <AnimatePresence>
      {showCurtain && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#0B2019] text-white flex flex-col items-center justify-center pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center"
          >
            <div className="w-16 h-16 rounded-full bg-white p-1.5 border-2 border-[#C4A46A] shadow-2xl mb-5">
              <img
                src={assetUrl("/images/logo.png")}
                alt="Mandodari Ceylon"
                className="w-full h-full object-contain"
              />
            </div>
            <p className="font-serif text-3xl sm:text-4xl tracking-[0.14em] text-white">
              MANDODARI CEYLON
            </p>
            <p className="text-[10px] uppercase tracking-[0.38em] text-[#E6CB96] mt-2">
              The Essence of Ceylon
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
