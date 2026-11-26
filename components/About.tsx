'use client';

import { animate, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import Reveal, { SectionHeading } from './Reveal';
import { education, profile, stats } from '@/data/portfolio';

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading index="01" kicker="About" title="Engineering interfaces that scale." />

        <div className="about-grid">
          <Reveal className="about-copy">
            {profile.summary.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="about-side">
            <div className="card about-card">
              <p className="card-label mono">Currently</p>
              <p className="about-now">
                Team Lead · <strong>GlobalLogic</strong>
              </p>
              <p className="muted">Enterprise Building Management System</p>
            </div>
            <div className="card about-card">
              <p className="card-label mono">Education</p>
              <p className="about-now">{education.degree}</p>
              <p className="muted">
                {education.school} · {education.period} · {education.score}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="stats">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="stat">
              <p className="stat-value gradient-text">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="stat-label">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
