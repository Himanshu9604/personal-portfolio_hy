'use client';

import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';

/* An editor window that types out a React + Next.js component, line by line,
   with syntax highlighting, then shows a "compiled" status. Loops gently. */

type Tok = [cls: string, text: string];

const CODE: Tok[][] = [
  [['c', '// app/page.tsx · Next.js App Router']],
  [['k', 'import'], ['p', ' { '], ['v', 'Hero'], ['p', ' } '], ['k', 'from'], ['s', " '@/components/Hero'"], ['p', ';']],
  [['k', 'import'], ['p', ' { '], ['v', 'useProjects'], ['p', ' } '], ['k', 'from'], ['s', " '@/hooks/useProjects'"], ['p', ';']],
  [],
  [['k', 'export default function'], ['f', ' Portfolio'], ['p', '() {']],
  [['p', '  '], ['k', 'const'], ['p', ' { '], ['v', 'projects'], ['p', ' } = '], ['f', 'useProjects'], ['p', '();']],
  [],
  [['p', '  '], ['k', 'return'], ['p', ' (']],
  [['p', '    <'], ['t', 'Hero']],
  [['a', '      name'], ['p', '='], ['s', '"Himanshu Yadav"']],
  [['a', '      role'], ['p', '='], ['s', '"Frontend Developer"']],
  [['a', '      stack'], ['p', '={['], ['s', "'React'"], ['p', ', '], ['s', "'Next.js'"], ['p', ', '], ['s', "'TypeScript'"], ['p', ', '], ['s', "'React Native'"], ['p', ']}']],
  [['a', '      experience'], ['p', '='], ['s', '"4+ years"']],
  [['p', '    >']],
  [['p', '      {'], ['v', 'projects'], ['p', '.'], ['f', 'map'], ['p', '(('], ['v', 'p'], ['p', ') => <'], ['t', 'ProjectCard'], ['a', ' key'], ['p', '={'], ['v', 'p'], ['p', '.id} {...'], ['v', 'p'], ['p', '} />)}']],
  [['p', '    </'], ['t', 'Hero'], ['p', '>']],
  [['p', '  );']],
  [['p', '}']],
];

const TOTAL = CODE.reduce((n, line) => n + line.reduce((m, [, t]) => m + t.length, 0) + 1, 0);

export default function CodeShowcase() {
  const [typed, setTyped] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const r = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReduced(r);
    if (r) {
      setTyped(TOTAL);
      return;
    }
    let n = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      n += 3;
      if (n >= TOTAL) {
        setTyped(TOTAL);
        timer = setTimeout(() => {
          n = 0;
          setTyped(0);
          timer = setTimeout(tick, 600);
        }, 7000);
        return;
      }
      setTyped(n);
      timer = setTimeout(tick, 18);
    };
    timer = setTimeout(tick, 1400);
    return () => clearTimeout(timer);
  }, []);

  const done = typed >= TOTAL;

  // Render the code up to `typed` characters, keeping token colours.
  const rendered = useMemo(() => {
    let left = typed;
    let cursorLine = -1;
    const out = CODE.map((line, li) => {
      if (left <= 0) return null;
      const toks: JSX.Element[] = [];
      for (let ti = 0; ti < line.length && left > 0; ti++) {
        const [cls, text] = line[ti];
        const slice = text.slice(0, left);
        left -= slice.length;
        toks.push(
          <span key={ti} className={`tk-${cls}`}>
            {slice}
          </span>,
        );
      }
      cursorLine = li;
      left -= 1; // newline
      return toks;
    });
    return { out, cursorLine };
  }, [typed]);

  return (
    <div className="showcase">
      <motion.div
        className="editor"
        initial={{ opacity: 0, y: 30, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="editor-bar">
          <span className="dot red" />
          <span className="dot amber" />
          <span className="dot green" />
          <div className="editor-tabs">
            <span className="editor-tab is-active">
              <i className="tab-ts">TS</i> page.tsx
            </span>
            <span className="editor-tab">
              <i className="tab-ts">TS</i> Hero.tsx
            </span>
          </div>
        </div>

        <div className="editor-body mono">
          <div className="gutter" aria-hidden>
            {CODE.map((_, i) => (
              <span key={i}>{i + 1}</span>
            ))}
          </div>
          <pre className="code" aria-label="Example React component">
            {CODE.map((_, i) => (
              <div key={i} className="code-line">
                {rendered.out[i]}
                {!reduced && i === rendered.cursorLine && <span className="code-caret" />}
                {'​'}
              </div>
            ))}
          </pre>
        </div>

        <div className={`editor-status mono ${done ? 'is-done' : ''}`}>
          <span className="status-left">
            <span className="status-led" />
            {done ? 'Compiled successfully' : 'Compiling…'}
          </span>
          <span className="status-right">
            <span>TypeScript</span>
            <span>Next.js</span>
            <span>{done ? '0 errors' : '—'}</span>
          </span>
        </div>
      </motion.div>

      <motion.div
        className="float-badge fb-1"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 0.7 }}
      >
        <span className="fb-icon">✓</span>
        <div>
          <strong>Tests passing</strong>
          <span>90%+ coverage</span>
        </div>
      </motion.div>

      <motion.div
        className="float-badge fb-2"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.3, duration: 0.7 }}
      >
        <span className="fb-icon fb-mobile">⚛</span>
        <div>
          <strong>React Native</strong>
          <span>Android &amp; iOS</span>
        </div>
      </motion.div>

      <motion.div
        className="float-badge fb-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.7 }}
      >
        <span className="fb-icon fb-api">{'{}'}</span>
        <div>
          <strong>GET /api/projects</strong>
          <span>200 OK · Redux Toolkit</span>
        </div>
      </motion.div>
    </div>
  );
}
