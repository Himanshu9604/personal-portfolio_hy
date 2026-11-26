'use client';

import { useState } from 'react';
import { DEVICON, techIcons } from '@/data/portfolio';

/* A tech logo from Devicon, falling back to a neat initials badge if the image can't load. */
export default function TechIcon({ name, size = 22 }: { name: string; size?: number }) {
  const meta = techIcons[name];
  const [failed, setFailed] = useState(false);

  if (!meta || failed) {
    const initials = name
      .replace(/[^A-Za-z0-9 ]/g, ' ')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();
    return (
      <span className="tech-fallback mono" style={{ width: size, height: size, fontSize: size * 0.4 }} aria-hidden>
        {initials}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${DEVICON}${meta.icon}.svg`}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className={meta.invert ? 'tech-img invert' : 'tech-img'}
      onError={() => setFailed(true)}
    />
  );
}
