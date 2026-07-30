import { motion } from 'framer-motion';
import { Code2, Layers3, Network } from 'lucide-react';
import { expertiseItems, quote } from '../data/portfolioData';

const icons = [Code2, Layers3, Network];

export default function Expertise() {
  return (
    <section id="expertise" className="relative py-24 md:py-32">
      <div className="section-shell">
        <p className="mono-label mb-4">02 — expertise</p>
        <h2 className="section-heading mb-14">My Expertise</h2>

        <div className="grid gap-5 md:grid-cols-3">
          {expertiseItems.map((item, index) => {
            const Icon = icons[index] ?? Code2;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="glass-card group relative p-7 md:p-8"
              >
                <div className="mb-8 flex items-start justify-between">
                  <span className="font-mono text-5xl font-semibold text-white/10 transition group-hover:text-cyan-brand/20">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <Icon className="h-7 w-7 text-cyan-brand" />
                </div>
                <h3 className="font-display text-xl font-semibold text-white">
                  {item.title}
                  <span className="mt-1 block font-mono text-sm font-normal text-orchid">
                    {item.subtitle}
                  </span>
                </h3>
                <p className="mt-5 text-sm leading-relaxed text-night-300">{item.description}</p>
              </motion.article>
            );
          })}
        </div>

        <motion.blockquote
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-20 max-w-3xl text-center"
        >
          <p className="font-display text-2xl font-medium leading-snug text-white/90 md:text-3xl">
            “{quote.text}”
          </p>
          <footer className="mt-5 font-mono text-xs tracking-wider text-night-400">
            — {quote.attribution}
          </footer>
        </motion.blockquote>
      </div>
    </section>
  );
}
