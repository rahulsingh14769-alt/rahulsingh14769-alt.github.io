import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { education, workExperiences } from '../data/portfolioData';

export default function Experience() {
  const [openId, setOpenId] = useState<string | null>(workExperiences[0]?.id ?? null);
  const [expandedTech, setExpandedTech] = useState<Record<string, boolean>>({});

  return (
    <section id="experience" className="relative py-20 md:py-28">
      <div className="section-shell">
        <p className="section-kicker mb-3">02 — Experience</p>
        <h2 className="section-title mb-12">Career timeline</h2>

        <div className="relative space-y-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-cyan-400 before:via-violet-400/50 before:to-transparent md:before:left-1/2">
          {workExperiences.map((job, index) => {
            const open = openId === job.id;
            const showAllTech = expandedTech[job.id];
            const tech = showAllTech ? job.tech : job.tech.slice(0, 4);
            return (
              <motion.article
                key={job.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: index * 0.05 }}
                className={`relative pl-10 md:w-[calc(50%-1.5rem)] md:pl-0 ${
                  index % 2 === 0 ? 'md:mr-auto md:pr-8 md:text-right' : 'md:ml-auto md:pl-8'
                }`}
              >
                <span
                  className={`absolute top-5 h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-glow-sm left-[7px] md:left-auto ${
                    index % 2 === 0
                      ? 'md:right-[-1.9rem]'
                      : 'md:left-[-1.9rem]'
                  }`}
                />

                <div className="glass-hover rounded-2xl p-5 md:p-6 text-left">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-cyan-500/15 px-2.5 py-1 font-mono text-[10px] text-cyan-700 dark:text-cyan-300">
                      {job.duration}
                    </span>
                    {job.location && (
                      <span className="font-mono text-[10px] text-ink-400">{job.location}</span>
                    )}
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-ink-900 dark:text-white">
                    {job.title}
                  </h3>
                  <p className="mt-1 text-cyan-700 dark:text-cyan-300">@ {job.company}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-500 dark:text-ink-300">
                    {job.summary}
                  </p>

                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : job.id)}
                    className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-cyan-700 dark:text-cyan-300"
                  >
                    Impact & Highlights
                    <ChevronDown className={`h-3.5 w-3.5 transition ${open ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="mt-3 space-y-2 overflow-hidden"
                      >
                        {job.achievements.map((item) => (
                          <li key={item} className="flex gap-2 text-sm text-ink-600 dark:text-ink-300">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {tech.map((t) => (
                      <span key={t} className="tech-pill">
                        {t}
                      </span>
                    ))}
                    {job.tech.length > 4 && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedTech((prev) => ({ ...prev, [job.id]: !prev[job.id] }))
                        }
                        className="tech-pill hover:border-cyan-400/40"
                      >
                        {showAllTech ? 'Show less' : `+${job.tech.length - 4}`}
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-14">
          {education.map((edu) => (
            <div key={edu.degree} className="glass rounded-2xl p-6">
              <p className="section-kicker mb-2">Education</p>
              <h3 className="font-display text-xl font-semibold text-ink-900 dark:text-white">
                {edu.degree}
              </h3>
              <p className="mt-1 text-ink-500 dark:text-ink-300">
                {edu.institution} · {edu.location}
              </p>
              <p className="mt-1 font-mono text-xs text-ink-400">{edu.duration}</p>
              {edu.details && (
                <p className="mt-2 font-mono text-sm text-cyan-700 dark:text-cyan-300">
                  {edu.details}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
