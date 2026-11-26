'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Fragment, useState } from 'react';
import Reveal, { SectionHeading } from './Reveal';
import { architectures } from '@/data/portfolio';

export default function SystemDesign() {
  const [activeId, setActiveId] = useState(architectures[0].id);
  const active = architectures.find((a) => a.id === activeId) ?? architectures[0];

  return (
    <section id="architecture" className="section">
      <div className="container">
        <SectionHeading
          index="05"
          kicker="System Design"
          title="How the pieces fit together."
          intro="A look at how I structure frontends: clear layers, predictable data flow and quality built in."
        />

        <Reveal>
          <div className="arch-tabs" role="tablist" aria-label="Choose a system">
            {architectures.map((a) => (
              <button
                key={a.id}
                role="tab"
                aria-selected={a.id === activeId}
                className={`arch-tab ${a.id === activeId ? 'is-active' : ''}`}
                onClick={() => setActiveId(a.id)}
              >
                {a.name}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="card arch-board">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              <p className="arch-caption">{active.caption}</p>

              <div className="arch-flow">
                {active.layers.map((layer, i) => (
                  <Fragment key={layer.title}>
                    <motion.div
                      className="arch-node"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.12, duration: 0.45 }}
                    >
                      <span className="arch-step mono">L{i + 1}</span>
                      <h3>{layer.title}</h3>
                      <ul>
                        {layer.items.map((it) => (
                          <li key={it}>{it}</li>
                        ))}
                      </ul>
                    </motion.div>
                    {i < active.layers.length - 1 && (
                      <div className="arch-link" aria-hidden>
                        <span className="arch-packet" style={{ animationDelay: `${i * 0.4}s` }} />
                      </div>
                    )}
                  </Fragment>
                ))}
              </div>

              <div className="arch-principles">
                <span className="card-label mono">Built in</span>
                <ul className="chips chips-small">
                  {active.principles.map((p) => (
                    <li key={p} className="chip chip-accent">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
