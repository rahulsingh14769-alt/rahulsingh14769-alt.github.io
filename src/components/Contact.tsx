import { FormEvent, useState } from 'react';
import { Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Valid email required';
    if (form.message.trim().length < 10) next.message = 'Message should be at least 10 characters';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="relative py-20 md:py-28">
      <div className="section-shell">
        <p className="section-kicker mb-3">05 — Contact</p>
        <h2 className="section-title mb-3">Let&apos;s build something durable</h2>
        <p className="mb-10 max-w-2xl text-ink-500 dark:text-ink-300">
          Drop a note — or ping me directly. I usually reply within a day.
        </p>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <form onSubmit={onSubmit} className="glass rounded-2xl p-6 md:p-8" noValidate>
            <div className="mb-5 flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-pulseDot rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-xs text-emerald-700 dark:text-emerald-300">
                {personalInfo.availabilityLabel}
              </span>
            </div>

            <label className="mb-4 block">
              <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-ink-400">
                Name
              </span>
              <input
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full rounded-xl border border-ink-300/20 bg-white/50 px-3 py-2.5 text-sm outline-none transition focus:border-cyan-400/50 dark:border-white/10 dark:bg-white/5"
                placeholder="Your name"
              />
              {errors.name && <span className="mt-1 block text-xs text-rose-400">{errors.name}</span>}
            </label>

            <label className="mb-4 block">
              <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-ink-400">
                Email
              </span>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="w-full rounded-xl border border-ink-300/20 bg-white/50 px-3 py-2.5 text-sm outline-none transition focus:border-cyan-400/50 dark:border-white/10 dark:bg-white/5"
                placeholder="you@company.com"
              />
              {errors.email && (
                <span className="mt-1 block text-xs text-rose-400">{errors.email}</span>
              )}
            </label>

            <label className="mb-5 block">
              <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-ink-400">
                Message
              </span>
              <textarea
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                rows={5}
                className="w-full resize-y rounded-xl border border-ink-300/20 bg-white/50 px-3 py-2.5 text-sm outline-none transition focus:border-cyan-400/50 dark:border-white/10 dark:bg-white/5"
                placeholder="Tell me about the role, system, or idea..."
              />
              {errors.message && (
                <span className="mt-1 block text-xs text-rose-400">{errors.message}</span>
              )}
            </label>

            <button type="submit" className="btn-primary">
              <Send className="h-4 w-4" />
              {sent ? 'Opening mail client…' : 'Send message'}
            </button>
          </form>

          <div className="space-y-4">
            {[
              { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
              { icon: Phone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/-/g, '')}` },
              { icon: Linkedin, label: 'LinkedIn', value: 'rahulsinghmorningstar', href: personalInfo.linkedInUrl },
              { icon: Github, label: 'GitHub', value: 'rahulsingh14769-alt', href: personalInfo.githubUrl },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="glass-hover flex items-center gap-4 rounded-2xl p-5"
                >
                  <span className="rounded-xl bg-cyan-500/10 p-2.5 text-cyan-600 dark:text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-400">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-sm font-medium text-ink-800 dark:text-ink-100">
                      {item.value}
                    </span>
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
