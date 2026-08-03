import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { bentoSkills, type SkillFilter } from '../data/portfolioData';

const filters: SkillFilter[] = ['All', 'Backend', 'Frontend', 'DevOps'];

const spanClass: Record<string, string> = {
  sm: '',
  md: 'md:col-span-2',
  lg: 'md:col-span-2 lg:col-span-2 lg:row-span-2',
};

export default function Skills() {
  const [filter, setFilter] = useState<SkillFilter>('All');
  const [hovered, setHovered] = useState<string | null>(null);

  const visible = useMemo(
    () => (filter === 'All' ? bentoSkills : bentoSkills.filter((s) => s.category === filter)),
    [filter]
  );

  return (
    <section id="skills" className="relative py-20 md:py-28">
      <div className="section-shell">
        <p className="section-kicker mb-3">01 — Skills</p>
        <h2 className="section-title mb-3">Interactive tech stack</h2>
        <p className="mb-8 max-w-2xl text-ink-500 dark:text-ink-300">
          Bento-style skills with filterable categories and hover-driven experience highlights —
          Backend core, Frontend craft, and Databases & Cloud / DevOps.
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
                  : 'glass text-ink-600 hover:border-cyan-400/40 dark:text-ink-200'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid auto-rows-[140px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((skill, index) => {
            const active = hovered === skill.id;
            return (
              <motion.article
                key={skill.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03 }}
                onMouseEnter={() => setHovered(skill.id)}
                onMouseLeave={() => setHovered(null)}
                className={`glass-hover group relative overflow-hidden rounded-2xl p-5 ${
                  spanClass[skill.span || 'sm']
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-600 dark:text-cyan-300">
                      {skill.category}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-ink-900 dark:text-white">
                      {skill.name}
                    </h3>
                  </div>
                  <span className="font-mono text-sm text-ink-400">{skill.level}%</span>
                </div>

                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-ink-200/60 dark:bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-400"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                  />
                </div>

                <p
                  className={`mt-4 text-sm leading-relaxed text-ink-500 transition dark:text-ink-300 ${
                    active || skill.span === 'lg' ? 'opacity-100' : 'opacity-70'
                  }`}
                >
                  {skill.highlight}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
