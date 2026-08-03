import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import {
  floatingBadges,
  heroRotations,
  personalInfo,
} from '../data/portfolioData';

export default function Hero() {
  const [rotationIndex, setRotationIndex] = useState(0);
  const [typed, setTyped] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const full = heroRotations[rotationIndex];
    let i = 0;
    setTyped('');
    const typeTimer = window.setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) window.clearInterval(typeTimer);
    }, 42);
    const advance = window.setTimeout(() => {
      setRotationIndex((v) => (v + 1) % heroRotations.length);
    }, full.length * 42 + 1800);
    return () => {
      window.clearInterval(typeTimer);
      window.clearTimeout(advance);
    };
  }, [rotationIndex]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-24 pb-16">
      <div className="pointer-events-none absolute inset-0 ambient-mesh" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,var(--bg)_70%)]" />

      {floatingBadges.map((badge, i) => (
        <motion.div
          key={badge.id}
          className="absolute z-[1] hidden md:block"
          style={{ left: badge.x, top: badge.y }}
          animate={{ y: [0, i % 2 === 0 ? -10 : 10, 0] }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="glass-hover rounded-full px-3 py-1.5 font-mono text-[11px] text-ink-700 shadow-glass dark:text-ink-100">
            {badge.label}
          </div>
        </motion.div>
      ))}

      <div className="section-shell relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulseDot rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
              {personalInfo.availabilityLabel}
            </span>
          </div>

          <p className="section-kicker mb-4">{personalInfo.location}</p>
          <h1 className="font-display text-5xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-6xl md:text-7xl">
            {personalInfo.name}
          </h1>

          <div className="mt-5 flex min-h-[2rem] items-center justify-center font-mono text-sm text-cyan-700 dark:text-cyan-300 sm:text-base">
            <span>{typed}</span>
            <span className="ml-0.5 inline-block h-5 w-[2px] animate-blink bg-cyan-500" />
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-500 dark:text-ink-300 sm:text-lg">
            {personalInfo.headline}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#work" className="btn-primary min-w-[160px]">
              View Projects
              <ArrowDown className="h-4 w-4" />
            </a>
            <button type="button" onClick={copyEmail} className="btn-secondary min-w-[160px]">
              {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Email Copied' : 'Copy Email'}
            </button>
            <a href={personalInfo.resumePath} download className="btn-secondary min-w-[160px]">
              Get Resume
            </a>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            {[
              { href: personalInfo.githubUrl, icon: Github, label: 'GitHub' },
              { href: personalInfo.linkedInUrl, icon: Linkedin, label: 'LinkedIn' },
              { href: `mailto:${personalInfo.email}`, icon: Mail, label: 'Email' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group relative rounded-xl border border-ink-300/20 bg-white/40 p-3 text-ink-600 transition hover:-translate-y-1 hover:border-cyan-400/40 hover:text-cyan-600 dark:border-white/10 dark:bg-white/5 dark:text-ink-200 dark:hover:text-cyan-300"
                  aria-label={item.label}
                >
                  <Icon className="h-5 w-5" />
                  <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 rounded bg-ink-900 px-2 py-1 font-mono text-[10px] text-white opacity-0 transition group-hover:opacity-100">
                    {item.label}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
