import { motion } from 'framer-motion';
import { education, workExperiences } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="section-shell">
        <p className="mono-label mb-4">04 — experience</p>
        <h2 className="section-heading mb-14">Professional Experience</h2>

        <div className="space-y-6">
          {workExperiences.map((job, index) => (
            <motion.article
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="glass-card p-6 md:p-8"
            >
              <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
                <h3 className="font-display text-xl font-semibold text-white md:text-2xl">
                  {job.title}{' '}
                  <span className="text-cyan-brand">@ {job.company}</span>
                </h3>
                <p className="font-mono text-xs text-night-400">{job.duration}</p>
              </div>
              {job.location && (
                <p className="mt-2 font-mono text-xs text-night-500">{job.location}</p>
              )}
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-night-300 md:text-base">
                {job.summary}
              </p>
              <ul className="mt-5 space-y-2">
                {job.achievements.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-night-300">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-orchid" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {job.tech.map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide text-night-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-16">
          <p className="mono-label mb-4">education</p>
          {education.map((edu) => (
            <div key={edu.degree} className="glass-card p-6 md:p-8">
              <h3 className="font-display text-xl font-semibold text-white">{edu.degree}</h3>
              <p className="mt-2 text-night-300">
                {edu.institution} · {edu.location}
              </p>
              <p className="mt-1 font-mono text-xs text-night-500">{edu.duration}</p>
              {edu.details && (
                <p className="mt-3 font-mono text-sm text-cyan-brand">{edu.details}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
