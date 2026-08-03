import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, X } from 'lucide-react';
import { projects, type Project, type ProjectFilter } from '../data/portfolioData';

const filters: ProjectFilter[] = ['All', 'Personal', 'Work'];

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-ink-950/70 p-4 backdrop-blur-sm sm:items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        className="glass max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-600 dark:text-cyan-300">
              {project.type}
              {project.company ? ` · ${project.company}` : ''}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-ink-900 dark:text-white">
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="mt-1 text-sm text-ink-500 dark:text-ink-300">{project.subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-ink-300/20 p-2 dark:border-white/10"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
          {project.description}
        </p>

        <h4 className="mt-6 font-mono text-xs uppercase tracking-wider text-ink-400">
          Architecture & technical approach
        </h4>
        <ul className="mt-3 space-y-2">
          {project.architecture.map((item) => (
            <li key={item} className="flex gap-2 text-sm text-ink-600 dark:text-ink-300">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span key={tech} className="tech-pill">
              {tech}
            </span>
          ))}
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-8"
          >
            <Github className="h-4 w-4" />
            View on GitHub
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function Work() {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [active, setActive] = useState<Project | null>(null);

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.type === filter)),
    [filter]
  );

  return (
    <section id="work" className="relative py-20 md:py-28">
      <div className="section-shell">
        <p className="section-kicker mb-3">03 — Work</p>
        <h2 className="section-title mb-3">Projects showcase</h2>
        <p className="mb-8 max-w-2xl text-ink-500 dark:text-ink-300">
          Rich cards with architecture deep-dives — open any project for technical solution details.
        </p>

        <div className="mb-8 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-2 font-mono text-xs transition ${
                filter === item
                  ? 'bg-cyan-500 text-ink-950 shadow-glow-sm'
                  : 'glass text-ink-600 dark:text-ink-200'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {visible.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
              whileHover={{ y: -4 }}
              className="glass-hover group flex flex-col overflow-hidden rounded-2xl"
            >
              <div
                className={`relative min-h-[140px] bg-gradient-to-br ${project.accent} p-5`}
              >
                <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:18px_18px]" />
                <div className="relative">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-white/80">
                    {project.type}
                    {project.featured ? ' · Featured' : ''}
                  </p>
                  <div className="mt-6 rounded-lg border border-white/15 bg-ink-950/50 p-3 font-mono text-[11px] text-cyan-200/90 backdrop-blur">
                    <p className="text-ink-400">// architecture preview</p>
                    <p className="mt-1 truncate">{project.architecture[0]}</p>
                    <p className="truncate text-ink-400">{project.architecture[1]}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 md:p-6">
                <h3 className="font-display text-xl font-semibold text-ink-900 dark:text-white">
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="mt-1 text-sm text-ink-500 dark:text-ink-300">{project.subtitle}</p>
                )}
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-500 dark:text-ink-300">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.slice(0, 5).map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button type="button" onClick={() => setActive(project)} className="btn-secondary !py-2 text-xs">
                    Deep dive
                  </button>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-mono text-xs text-cyan-700 transition hover:text-cyan-500 dark:text-cyan-300"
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
        </div>
      </div>

      <AnimatePresence>
        {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}
