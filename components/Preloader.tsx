'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { LogoMark } from './Logo';

// A short intro: the monogram draws itself, then the curtain lifts. Shown once per browser session.
export default function Preloader() {
  const [phase, setPhase] = useState<'show' | 'hide' | 'gone'>('show');

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem('hy-intro') === '1';
      sessionStorage.setItem('hy-intro', '1');
    } catch {
      /* storage blocked: just play the intro */
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = seen || reduced ? 250 : 1700;

    const hide = setTimeout(() => {
      setPhase('hide');
      window.dispatchEvent(new Event('hy-intro-done'));
    }, delay);
    // Safety net: always remove the overlay, even if the exit animation never completes.
    const remove = setTimeout(() => setPhase('gone'), delay + 1200);

    return () => {
      clearTimeout(hide);
      clearTimeout(remove);
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <AnimatePresence>
      {phase === 'show' && (
        <motion.div
          className="preloader"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden
        >
          <motion.div exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }} className="preloader-inner">
            <LogoMark size={72} draw />
            <motion.p
              className="preloader-name"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              Himanshu Yadav
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
