import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Interactive 3D perspective tilt card with subtle cursor-tracking specular sheen.
 */
export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  maxTilt = 6,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 260,
    damping: 22,
  });

  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    x.set(px - 0.5);
    y.set(py - 0.5);
    setGlow({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setGlow((g) => ({ ...g, active: false }));
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: 900,
      }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: glow.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${glow.x}% ${glow.y}%, rgba(215, 188, 138, 0.18), transparent 65%)`,
        }}
      />
    </motion.div>
  );
};

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

/**
 * Subtle magnetic button with spring-physics cursor attraction & gold shimmer sweep.
 */
export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  ...props
}) => {
  const ref = useRef<HTMLButtonElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 300, damping: 20 });
  const sy = useSpring(my, { stiffness: 300, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (rect.left + rect.width / 2)) * 0.18);
    my.set((e.clientY - (rect.top + rect.height / 2)) * 0.18);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className={`btn-shimmer ${className}`}
      {...(props as any)}
    >
      {children}
    </motion.button>
  );
};

/**
 * Floating golden botanical motes for atmospheric cinematic hero depth.
 */
export const FloatingGoldMotes: React.FC = () => {
  const motes = [
    { left: '12%', size: 4, duration: 11, delay: 0 },
    { left: '28%', size: 3, duration: 14, delay: 2 },
    { left: '46%', size: 5, duration: 12, delay: 1 },
    { left: '63%', size: 3, duration: 15, delay: 3 },
    { left: '78%', size: 4, duration: 10, delay: 0.5 },
    { left: '89%', size: 3, duration: 13, delay: 2.5 },
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-10">
      {motes.map((m, i) => (
        <motion.span
          key={i}
          style={{ left: m.left, width: m.size, height: m.size }}
          initial={{ y: '105vh', opacity: 0 }}
          animate={{
            y: ['100vh', '-10vh'],
            opacity: [0, 0.75, 0.75, 0],
            x: [0, 18, -14, 10],
          }}
          transition={{
            duration: m.duration,
            delay: m.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full bg-[#E6CB96] shadow-[0_0_12px_rgba(230,203,150,0.9)]"
        />
      ))}
    </div>
  );
};

/**
 * Infinite smooth kinetic botanical marquee strip.
 */
export const KineticMarquee: React.FC = () => {
  const items = [
    'TRUE CEYLON CINNAMON',
    'VENIWEL & WILD TURMERIC',
    'COLD-INFUSED ROSEMARY ELIXIR',
    'SINGLE-ORIGIN CEYLON TEA',
    'HAND-WOVEN NATURAL CANE',
    '100% CHEMICAL-FREE BOTANICALS',
    'CRAFTED IN PELIYAGODA, SRI LANKA',
  ];

  return (
    <div className="bg-[#0D261E] text-[#FAF7F2] border-y border-[#C4A46A]/30 overflow-hidden py-4 select-none">
      <motion.div
        className="flex items-center gap-10 whitespace-nowrap w-max"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 32, ease: 'linear', repeat: Infinity }}
      >
        {[...items, ...items].map((label, i) => (
          <span
            key={`${label}-${i}`}
            className="inline-flex items-center gap-10 text-[11px] uppercase tracking-[0.28em] font-medium text-[#FAF7F2]"
          >
            <span>{label}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#D7BC8A]" />
          </span>
        ))}
      </motion.div>
    </div>
  );
};
