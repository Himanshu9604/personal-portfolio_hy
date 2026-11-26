'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';
import Reveal, { SectionHeading } from './Reveal';
import { experience } from '@/data/portfolio';

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading index="03" kicker="Experience" title="Where I've built and led." />

        <div className="timeline" ref={ref}>
          <div className="timeline-rail" aria-hidden>
            <motion.div className="timeline-fill" style={{ scaleY }} />
          </div>

          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.05} className="timeline-item">
              <span className={`timeline-node ${job.current ? 'is-current' : ''}`} aria-hidden />
              <div className="card job-card">
                <div className="job-top">
                  <div>
                    <h3 className="job-company">{job.company}</h3>
                    <p className="job-role">{job.role}</p>
                    {job.context && <p className="job-context mono">{job.context}</p>}
                  </div>
                  <span className={`job-period mono ${job.current ? 'is-current' : ''}`}>{job.period}</span>
                </div>
                <ul className="job-points">
                  {job.points.map((p) => (
                    <li key={p.slice(0, 32)}>{p}</li>
                  ))}
                </ul>
                <ul className="chips chips-small">
                  {job.stack.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
