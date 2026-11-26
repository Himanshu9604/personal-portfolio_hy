'use client';

import { motion, type Variants } from 'framer-motion';
import { useId } from 'react';

// pathLength is a supported SVG motion value; the cast works around a framer-motion typing quirk.
const stroke = {
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1 },
} as unknown as Variants;

/* HY monogram: bold white letters on a deep indigo tile, with a gold
   terminal-cursor that blinks after the Y. */
export function LogoMark({ size = 36, draw = false }: { size?: number; draw?: boolean }) {
  const id = useId().replace(/:/g, '');
  const initial = draw ? 'hidden' : false;

  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden className="logo-svg">
      <defs>
        <linearGradient id={`tile-${id}`} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#9aabff" />
          <stop offset="0.55" stopColor="#6b7cf2" />
          <stop offset="1" stopColor="#4453c9" />
        </linearGradient>
        <linearGradient id={`shine-${id}`} x1="20" y1="0" x2="20" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <motion.rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="11"
        fill={`url(#tile-${id})`}
        initial={draw ? { opacity: 0, scale: 0.8 } : false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: '20px 20px' }}
      />
      <rect x="1" y="1" width="38" height="20" rx="11" fill={`url(#shine-${id})`} />
      <rect x="1.5" y="1.5" width="37" height="37" rx="10.5" stroke="#ffffff" strokeOpacity="0.22" />

      <motion.path
        d="M9.5 12v16M9.5 20h8M17.5 12v16M21.5 12l4.5 7M30.5 12 26 19v9"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={stroke}
        initial={initial}
        animate="show"
        transition={{ duration: 1, delay: draw ? 0.3 : 0, ease: [0.65, 0, 0.35, 1] }}
      />
      <rect className="logo-cursor" x="31.5" y="26" width="4" height="2.6" rx="1.2" fill="#f0cf94" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="logo">
      <span className="logo-mark">
        <LogoMark size={38} />
      </span>
      <span className="logo-text">
        <span className="logo-name">
          Himanshu <span className="logo-name-accent">Yadav</span>
        </span>
        <span className="logo-role">Frontend Developer</span>
      </span>
    </span>
  );
}
