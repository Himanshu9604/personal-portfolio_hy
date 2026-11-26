'use client';

import { useState } from 'react';
import Reveal from './Reveal';
import { profile } from '@/data/portfolio';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal className="contact-card">
          <div className="contact-orb" aria-hidden />
          <p className="kicker">
            <span className="kicker-index">08</span>
            <span className="kicker-line" />
            Contact
          </p>
          <h2 className="contact-title">
            Let&apos;s build something <span className="gradient-text">great</span> together.
          </h2>
          <p className="section-intro">
            I&apos;m open to Frontend Developer and React.js roles. The fastest way to reach me is email.
          </p>

          <div className="contact-actions">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              Say hello <span aria-hidden>→</span>
            </a>
            <button className="btn btn-ghost mono" onClick={copyEmail}>
              {copied ? 'Copied ✓' : profile.email}
            </button>
          </div>

          <div className="socials">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer">
              Resume ↗
            </a>
          </div>
        </Reveal>
      </div>

      <footer className="footer container">
        <span className="mono">© {new Date().getFullYear()} {profile.name}</span>
      </footer>
    </section>
  );
}
