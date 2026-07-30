import { Mail, Phone, Linkedin, Github } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const links = [
    {
      icon: Mail,
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone.replace(/-/g, '')}`,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'rahulsinghmorningstar',
      href: personalInfo.linkedInUrl,
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'rahulsingh14769-alt',
      href: personalInfo.githubUrl,
    },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="section-shell">
        <p className="mono-label mb-4">05 — contact</p>
        <div className="max-w-3xl">
          <h2 className="section-heading mb-6">Available for select opportunities</h2>
          <p className="text-base leading-relaxed text-night-300 md:text-lg">
            Have an exciting systems, modernization, or fullstack project you need help with?
            Send me an email or reach out on LinkedIn.
          </p>
          <a
            href={`mailto:${personalInfo.email}`}
            className="mt-8 inline-block font-mono text-lg text-cyan-brand underline decoration-cyan-brand/40 underline-offset-4 transition hover:text-white hover:decoration-white/50"
          >
            {personalInfo.email}
          </a>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="glass-card flex items-start gap-3 p-5"
              >
                <Icon className="mt-0.5 h-4 w-4 text-cyan-brand" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-night-500">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm text-night-100">{item.value}</p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
