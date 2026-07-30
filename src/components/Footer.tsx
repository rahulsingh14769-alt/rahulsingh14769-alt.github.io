import { Linkedin, Github, Mail } from 'lucide-react';
import { navItems, personalInfo } from '../data/portfolioData';

export function Footer() {
  const socialLinks = [
    { icon: Linkedin, label: 'LinkedIn', href: personalInfo.linkedInUrl },
    { icon: Github, label: 'GitHub', href: personalInfo.githubUrl },
    { icon: Mail, label: 'Email', href: `mailto:${personalInfo.email}` },
  ];

  return (
    <footer className="border-t border-white/5 py-12">
      <div className="section-shell">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <a href="#home" className="font-mono text-base font-semibold">
            <span className="text-cyan-brand">{personalInfo.logoName}</span>
            <span className="text-orchid">._</span>
          </a>

          <div className="flex flex-wrap items-center justify-center gap-5">
            {navItems.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="font-mono text-xs text-night-400 transition hover:text-cyan-brand"
              >
                // {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="border border-white/10 p-2 text-night-300 transition hover:border-cyan-brand/40 hover:text-cyan-brand"
                  aria-label={link.label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <p className="mt-10 text-center font-mono text-xs text-night-500">
          © {new Date().getFullYear()} {personalInfo.name}. Built with care.
        </p>
      </div>
    </footer>
  );
}
