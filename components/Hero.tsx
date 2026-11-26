'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import CodeShowcase from './CodeShowcase';
import { profile } from '@/data/portfolio';

function useTypewriter(words: string[], typeMs = 65, holdMs = 1800) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let timeout: ReturnType<typeof setTimeout> | undefined;
    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), holdMs);
    } else if (deleting && text === '') {
      setDeleting(false);
      setIndex((i) => i + 1);
    } else {
      timeout = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? typeMs / 2 : typeMs,
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, typeMs, holdMs]);

  return text;
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const role = useTypewriter(profile.roles);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const go = () => setReady(true);
    window.addEventListener('hy-intro-done', go);
    const fallback = setTimeout(go, 2600);
    return () => {
      window.removeEventListener('hy-intro-done', go);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <section id="top" className="hero">
      <div className="hero-aurora" aria-hidden>
        <span className="aurora a1" />
        <span className="aurora a2" />
      </div>
      <div className="hero-grid" aria-hidden />
      <div className="hero-fade" aria-hidden />

      <div className="container hero-layout">
      <motion.div className="hero-content" variants={container} initial="hidden" animate={ready ? 'show' : 'hidden'}>
        <motion.p variants={item} className="eyebrow mono">
          <span className="eyebrow-line" />
          Frontend Developer · 4+ years
        </motion.p>

        <motion.h1 variants={item} className="hero-title">
          Himanshu <span className="title-accent">Yadav</span>
        </motion.h1>

        <motion.p variants={item} className="hero-role" aria-live="polite">
          <span className="role-label mono">Expertise</span>
          <span className="role-text">{role}</span>
          <span className="caret" />
        </motion.p>

        <motion.p variants={item} className="hero-tagline">
          {profile.tagline}
        </motion.p>

        <motion.div variants={item} className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View my work
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="#contact" className="btn btn-ghost">
            Get in touch
          </a>
        </motion.div>

        <motion.ul variants={item} className="hero-facts">
          <li>
            <strong>GlobalLogic</strong>
            <span>Team Lead, BMS platform</span>
          </li>
          <li>
            <strong>6</strong>
            <span>Developers led</span>
          </li>
          <li>
            <strong>90%+</strong>
            <span>Test coverage</span>
          </li>
        </motion.ul>
      </motion.div>

      <div className="hero-visual">{ready && <CodeShowcase />}</div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About">
        <span className="mono">Scroll</span>
        <span className="scroll-line" />
      </a>
    </section>
  );
}
