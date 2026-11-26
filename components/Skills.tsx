'use client';

import type { MouseEvent } from 'react';
import Reveal, { SectionHeading } from './Reveal';
import TechIcon from './TechIcon';
import Glyph from './Glyph';
import { engineeringPractices, skillCards } from '@/data/portfolio';

function trackSpotlight(e: MouseEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

/* A small animated phone showing an app screen, for the Mobile card. */
function PhoneMock() {
  return (
    <div className="phone" aria-hidden>
      <div className="phone-notch" />
      <div className="phone-screen">
        <div className="ph-top">
          <span className="ph-dot" />
          <span className="ph-bar w60" />
        </div>
        <div className="ph-search" />
        <div className="ph-chips">
          <span />
          <span />
          <span />
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} className="ph-row" style={{ animationDelay: `${i * 0.25}s` }}>
            <span className="ph-avatar" />
            <div>
              <span className="ph-bar w70" />
              <span className="ph-bar w40" />
            </div>
          </div>
        ))}
        <div className="ph-tabbar">
          <span className="is-on" />
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          index="02"
          kicker="Skills"
          title="The stack I ship with."
          intro="Web and mobile, built on a strong foundation of architecture, testing and performance."
        />

        <div className="bento">
          {skillCards.map((card, i) => (
            <Reveal key={card.title} delay={(i % 3) * 0.06} className={`bento-cell ${card.size ? `is-${card.size}` : ''}`}>
              <div className={`card spotlight bento-card ${card.glyph === 'mobile' ? 'is-mobile' : ''}`} onMouseMove={trackSpotlight}>
                <div className="bento-head">
                  <span className="bento-icon">
                    <Glyph name={card.glyph} />
                  </span>
                  <div className="bento-title">
                    <h3>{card.title}</h3>
                    <p className="muted">{card.caption}</p>
                  </div>
                  {card.stat && (
                    <div className="bento-stat">
                      <strong className="gradient-text">{card.stat.value}</strong>
                      <span>{card.stat.label}</span>
                    </div>
                  )}
                </div>

                {card.glyph === 'mobile' ? (
                  <div className="mobile-body">
                    <PhoneMock />
                    <ul className="mobile-points">
                      <li>
                        <TechIcon name="React Native" size={20} /> React Native
                      </li>
                      <li>Android &amp; iOS</li>
                      <li>ServiceHelpers app</li>
                    </ul>
                  </div>
                ) : (
                  <>
                    {card.logos.length > 0 && (
                      <ul className="logo-grid">
                        {card.logos.map((name) => (
                          <li key={name} className="logo-tile" title={name}>
                            <TechIcon name={name} size={28} />
                            <span>{name}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {card.extras && (
                      <ul className="chips chips-small bento-extras">
                        {card.extras.map((x) => (
                          <li key={x} className="chip">
                            {x}
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="practices">
          <div className="practices-head">
            <span className="bento-icon">
              <Glyph name="perf" />
            </span>
            <div>
              <h3>Engineering practices</h3>
              <p className="muted">How I keep large frontends fast, consistent and easy to grow.</p>
            </div>
          </div>
          <ol className="practices-list">
            {engineeringPractices.map((p, i) => (
              <li key={p.title}>
                <span className="practice-num mono">{String(i + 1).padStart(2, '0')}</span>
                <strong>{p.title}</strong>
                <span className="muted">{p.detail}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
