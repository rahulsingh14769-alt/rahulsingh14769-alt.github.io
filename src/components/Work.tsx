import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { projects, type ProjectFilter } from '../data/portfolioData';

const filters: ProjectFilter[] = ['All', 'Personal', 'Work'];

export default function Work() {
  const [filter, setFilter] = useState<ProjectFilter>('All');

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.type === filter)),
    [filter]
  );

  const featured = projects.find((p) => p.featured);

  return (
    <section id="work" className="relative py-24 md:py-32">
      <div className="section-shell">
        <p className="mono-label mb-4">03 — work</p>
        <h2 className="section-heading mb-6">My Work</h2>
        <p className="mb-12 max-w-3xl text-base leading-relaxed text-night-300 md:text-lg">
          Deployed scalable microservices and fullstack platforms across banking, telecom, and
          insurance. Selected work spans modernization programs and personal systems that demonstrate
          architecture, resilience, and product delivery.
        </p>

        {featured && (
          <motion.a
            href={featured.link || '#work'}
            target={featured.link ? '_blank' : undefined}
            rel={featured.link ? 'noopener noreferrer' : undefined}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card mb-12 block overflow-hidden"
          >
            <div className="grid md:grid-cols-[1.1fr_1fr]">
              <div className="relative min-h-[220px] bg-[radial-gradient(circle_at_30%_20%,rgba(255,188,125,0.25),transparent_45%),linear-gradient(135deg,#1a1c24,#0f1016)] p-8 md:min-h-[280px]">
                <p className="mono-label text-cyan-brand">Featured project</p>
                <h3 className="mt-6 font-display text-3xl font-semibold text-white md:text-4xl">
                  {featured.title}
                </h3>
                <p className="mt-3 font-mono text-sm text-orchid">{featured.subtitle}</p>
              </div>
              <div className="flex flex-col justify-center p-7 md:p-10">
                <p className="text-sm leading-relaxed text-night-300 md:text-base">
                  {featured.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {featured.techStack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/10 px-2.5 py-1 font-mono text-[11px] text-night-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.a>
        )}

        <div className="mb-8 flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs text-night-400">Filter by</span>
          {filters.map((item) => {
            const count =
              item === 'All' ? projects.length : projects.filter((p) => p.type === item).length;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`font-mono text-xs transition ${
                  filter === item
                    ? 'text-cyan-brand'
                    : 'text-night-400 hover:text-night-100'
                }`}
              >
                {item === 'All' ? 'All' : `/ ${item}`}{' '}
                <span className="text-night-500">{String(count).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, delay: index * 0.03 }}
                className="glass-card p-6 md:p-8"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-3xl">
                    <div className="mb-3 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-night-400">
                      <span>{project.type}</span>
                      {project.company && <span>· {project.company}</span>}
                      {project.duration && <span>· {project.duration}</span>}
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-white">
                      {project.title}
                    </h3>
                    {project.subtitle && (
                      <p className="mt-1 font-mono text-sm text-orchid">{project.subtitle}</p>
                    )}
                    <p className="mt-4 text-sm leading-relaxed text-night-300">
                      {project.description}
                    </p>
                    <ul className="mt-5 space-y-2">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm leading-relaxed text-night-300"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-brand" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex shrink-0 flex-col gap-4 lg:w-56 lg:items-end">
                    <div className="flex flex-wrap gap-2 lg:justify-end">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-white/10 px-2 py-1 font-mono text-[11px] text-night-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-mono text-xs text-cyan-brand transition hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                        <ExternalLink className="h-3 w-3 opacity-70" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
