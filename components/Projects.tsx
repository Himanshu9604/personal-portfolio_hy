'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { forwardRef, useEffect, useRef, useState, type MouseEvent } from 'react';
import { SectionHeading } from './Reveal';
import { projects, type Project } from '@/data/portfolio';

const filters = [
  { id: 'all', label: 'All work' },
  { id: 'professional', label: 'Professional' },
  { id: 'personal', label: 'Personal' },
] as const;

type FilterId = (typeof filters)[number]['id'];

function spotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

const ArrowUpRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M7 17 17 7m0 0H8m9 0v9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

type CardProps = { project: Project; index: number; onOpen: (p: Project) => void };

// forwardRef lets AnimatePresence (popLayout) measure cards while they animate out.
const ProjectCard = forwardRef<HTMLElement, CardProps>(function ProjectCard({ project, index, onOpen }, ref) {
  const host = project.url ? new URL(project.url).host : null;
  return (
    <motion.article
      ref={ref}
      layout
      layoutId={`card-${project.id}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.55, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={`project-card accent-${project.accent}`}
      onMouseMove={spotlight}
    >
      <div className="project-inner">
        <div className="project-top">
          <span className="project-kind mono">
            <span className="kind-dot" />
            {project.kind === 'professional' ? 'Professional' : 'Personal'} · {project.platform}
          </span>
          {host && (
            <a href={project.url} target="_blank" rel="noreferrer" className="project-link" aria-label={`Open ${project.name} live site`}>
              {host} <ArrowUpRight />
            </a>
          )}
        </div>

        <motion.h3 layoutId={`title-${project.id}`} className="project-name">
          {project.name}
        </motion.h3>
        <p className="project-summary">{project.summary}</p>

        <ul className="project-points">
          {project.features.slice(0, 3).map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>

        <div className="project-foot">
          <ul className="chips chips-small">
            {project.stack.slice(0, 4).map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
            {project.stack.length > 4 && <li className="chip chip-more">+{project.stack.length - 4}</li>}
          </ul>
          <button className="project-open" onClick={() => onOpen(project)}>
            Case study <ArrowUpRight />
          </button>
        </div>
      </div>
    </motion.article>
  );
});

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        layoutId={`card-${project.id}`}
        className={`modal accent-${project.accent}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`modal-title-${project.id}`}
        onClick={(e) => e.stopPropagation()}
        transition={{ type: 'spring', stiffness: 260, damping: 30 }}
      >
        <div className="modal-head">
          <div>
            <span className="project-kind mono">
              <span className="kind-dot" />
              {project.kind === 'professional' ? 'Professional' : 'Personal'} · {project.platform}
            </span>
            <motion.h3 layoutId={`title-${project.id}`} id={`modal-title-${project.id}`} className="modal-title">
              {project.name}
            </motion.h3>
          </div>
          <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Close case study">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <motion.div
          className="modal-body"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
        >
          <dl className="modal-meta">
            {project.meta.map((m) => (
              <div key={m.label}>
                <dt className="mono">{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>

          <div className="modal-section">
            <h4 className="mono">Overview</h4>
            <p>{project.summary}</p>
          </div>

          <div className="modal-cols">
            <div className="modal-section">
              <h4 className="mono">Key features</h4>
              <ul className="project-points">
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="modal-section">
              <h4 className="mono">My contribution</h4>
              <ul className="project-points">
                {project.contribution.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="modal-section">
            <h4 className="mono">Tech stack</h4>
            <ul className="chips">
              {project.stack.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {project.url && (
            <a href={project.url} target="_blank" rel="noreferrer" className="btn btn-primary modal-cta">
              Visit live site <ArrowUpRight />
            </a>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<FilterId>('all');
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const visible = projects.filter((p) => filter === 'all' || p.kind === filter);
  const count = (id: FilterId) => (id === 'all' ? projects.length : projects.filter((p) => p.kind === id).length);

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          index="04"
          kicker="Selected work"
          title="Products I've built and shipped."
          intro="Enterprise platforms, mobile apps and live products. Open any project for the full case study."
        />

        <div className="filters" role="tablist" aria-label="Filter projects">
          {filters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              className={`filter ${filter === f.id ? 'is-active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {filter === f.id && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className="filter-label">
                {f.label} <span className="filter-count mono">{count(f.id)}</span>
              </span>
            </button>
          ))}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} onOpen={setOpenProject} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>{openProject && <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />}</AnimatePresence>
    </section>
  );
}
