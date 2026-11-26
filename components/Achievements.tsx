'use client';

import type { MouseEvent } from 'react';
import Reveal, { SectionHeading } from './Reveal';
import Glyph from './Glyph';
import { achievements, certifications } from '@/data/portfolio';

function track(e: MouseEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

/* A hexagonal medal: outer ring, inner hexagon and the award glyph. */
function Medal({ tier }: { tier: string }) {
  return (
    <div className={`medal tier-${tier}`} aria-hidden>
      <svg viewBox="0 0 64 64" width="64" height="64" fill="none">
        <path className="medal-ring" d="M32 3 57 17.5v29L32 61 7 46.5v-29Z" strokeWidth="1.5" />
        <path className="medal-core" d="M32 11 50 21.5v21L32 53 14 42.5v-21Z" />
      </svg>
      <span className="medal-icon">
        <Glyph name="award" size={22} />
      </span>
    </div>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <SectionHeading
          index="07"
          kicker="Recognition"
          title="Awards & certifications."
          intro="Recognition from GlobalLogic leadership and verified industry credentials."
        />

        <div className="recognition">
          <div className="awards-grid">
            {achievements.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.07}>
                <div className={`award-card tier-${a.tier}`} onMouseMove={track}>
                  <span className="award-border" aria-hidden />
                  <div className="award-inner">
                    <Medal tier={a.tier} />
                    <div>
                      <p className="award-org mono">{a.org}</p>
                      <h3>{a.title}</h3>
                      <p className="muted">{a.detail}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="certs">
            {certifications.map((c, i) => (
              <Reveal key={c.title} delay={0.1 + i * 0.08}>
                <div className="cert-card" onMouseMove={track}>
                  <span className="cert-scan" aria-hidden />
                  <div className="cert-top">
                    <span className="cert-icon">
                      <Glyph name="cert" size={22} />
                    </span>
                    <span className="cert-verified mono">
                      <Glyph name="check" size={13} /> Certified
                    </span>
                  </div>
                  <p className="cert-area mono">{c.area}</p>
                  <h3 className="cert-title">{c.title}</h3>
                  <div className="cert-foot">
                    <span className="muted">Issued by</span>
                    <strong>{c.org}</strong>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
