import { Github, Linkedin, Mail } from 'lucide-react';
import { navItems, personalInfo } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-ink-300/10 py-12 dark:border-white/5">
      <div className="section-shell flex flex-col items-center justify-between gap-8 md:flex-row">
        <a href="#home" className="font-mono text-base font-semibold">
          <span className="text-cyan-600 dark:text-cyan-300">{personalInfo.logoName}</span>
          <span className="text-violet-500">._</span>
        </a>
        <div className="flex flex-wrap justify-center gap-4">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="font-mono text-xs text-ink-500 transition hover:text-cyan-600 dark:text-ink-400 dark:hover:text-cyan-300"
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="flex gap-2">
          {[
            { href: personalInfo.linkedInUrl, icon: Linkedin, label: 'LinkedIn' },
            { href: personalInfo.githubUrl, icon: Github, label: 'GitHub' },
            { href: `mailto:${personalInfo.email}`, icon: Mail, label: 'Email' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="rounded-lg border border-ink-300/20 p-2 text-ink-500 transition hover:border-cyan-400/40 hover:text-cyan-600 dark:border-white/10 dark:text-ink-300"
                aria-label={item.label}
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </div>
      <p className="mt-8 text-center font-mono text-xs text-ink-400">
        © {new Date().getFullYear()} {personalInfo.name}. Crafted with React + Tailwind + Motion.
      </p>
    </footer>
  );
}
