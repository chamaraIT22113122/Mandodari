import { assetUrl } from '../utils/assets';
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Luxury Mandodari Ceylon Logo Reveal Animation — plays smoothly on every page refresh.
 * Features a drawing antique-gold SVG ring, glowing crest entrance, and masked brand reveal.
 */
export const LuxuryExperienceChrome: React.FC = () => {
  const [showCurtain, setShowCurtain] = useState(() => {
    try {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!showCurtain) return;
    const timer = window.setTimeout(() => setShowCurtain(false), 1250);
    return () => window.clearTimeout(timer);
  }, [showCurtain]);

  return (
    <AnimatePresence>
      {showCurtain && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#0B2019] text-white flex flex-col items-center justify-center pointer-events-none overflow-hidden"
        >
          {/* Ambient radial gold aura behind logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 0.35, scale: 1.15 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: 'easeOut' }}
            className="absolute w-80 h-80 rounded-full blur-3xl"
            style={{ background: 'radial-gradient(circle, #D7BC8A 0%, transparent 70%)' }}
          />

          <motion.div
            exit={{ opacity: 0, y: -28, scale: 0.96 }}
            transition={{ duration: 0.4 }}
            className="relative flex flex-col items-center"
          >
            {/* Animated Drawing Gold Crest Ring + Logo */}
            <div className="relative w-28 h-28 flex items-center justify-center mb-6">
              <svg
                viewBox="0 0 120 120"
                className="absolute inset-0 w-full h-full -rotate-90"
                aria-hidden="true"
              >
                <motion.circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="#E6CB96"
                  strokeWidth="1.5"
                  strokeDasharray="340"
                  initial={{ strokeDashoffset: 340, opacity: 0.4 }}
                  animate={{ strokeDashoffset: 0, opacity: 1 }}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>

              <motion.div
                initial={{ opacity: 0, scale: 0.72, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="w-20 h-20 rounded-full bg-white p-2 border border-[#C4A46A] shadow-[0_0_40px_rgba(230,203,150,0.4)] flex items-center justify-center"
              >
                <img
                  src={assetUrl('/images/logo.png')}
                  alt="Mandodari Ceylon"
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </div>

            {/* Masked Brand Wordmark Reveal */}
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-3xl sm:text-4xl tracking-[0.16em] text-white"
              >
                MANDODARI CEYLON
              </motion.p>
            </div>

            {/* Expanding Antique-Gold Hairline */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="w-36 h-[1px] bg-gradient-to-r from-transparent via-[#E6CB96] to-transparent my-3 origin-center"
            />

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="text-[10px] uppercase tracking-[0.4em] text-[#E6CB96]"
            >
              The Essence of Ceylon
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
