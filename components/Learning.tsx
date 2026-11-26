'use client';

import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import Reveal, { SectionHeading } from './Reveal';
import Glyph from './Glyph';
import { learning } from '@/data/portfolio';

const lines = [
  { prompt: true, text: 'hy learn --status' },
  { text: '▸ system-design      HLD · LLD · scalability' },
  { text: '▸ generative-ai      LLMs · API integration' },
  { text: '▸ prompt-engineering patterns · structured output' },
  { text: '▸ rag                retrieve → augment → generate' },
  { text: '▸ vector-db          embeddings · similarity search' },
  { ok: true, text: '✓ in progress, shipping AI-powered frontends next' },
];

function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setShown((n) => (n >= lines.length ? n : n + 1)), 420);
    return () => clearInterval(id);
  }, [inView]);

  return (
    <div ref={ref} className="terminal" aria-label="Topics I am learning">
      <div className="terminal-bar">
        <span />
        <span />
        <span />
        <p className="mono">~/himanshu/learning</p>
      </div>
      <div className="terminal-body mono">
        {lines.slice(0, shown).map((l, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            className={l.prompt ? 't-prompt' : l.ok ? 't-ok' : ''}
          >
            {l.prompt && <span className="t-dollar">$ </span>}
            {l.text}
          </motion.p>
        ))}
        {shown < lines.length && <span className="t-cursor" />}
      </div>
    </div>
  );
}

export default function Learning() {
  return (
    <section id="learning" className="section">
      <div className="container">
        <SectionHeading
          index="06"
          kicker="AI & Learning"
          title="Building toward AI-powered frontends."
          intro="What I'm actively studying right now: the system design and AI foundations behind modern products."
        />

        <div className="learning-grid">
          <Reveal className="learning-terminal">
            <Terminal />
          </Reveal>

          <div className="learning-cards">
            {learning.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="card learn-card">
                  <div className="learn-head">
                    <span className="learn-icon">
                      <Glyph name={item.glyph} />
                    </span>
                    <h3>{item.title}</h3>
                    <span className="learn-badge mono">
                      <span className="learn-pulse" />
                      Learning
                    </span>
                  </div>
                  <ul>
                    {item.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
