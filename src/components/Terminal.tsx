import { FormEvent, useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { metrics, personalInfo, workExperiences, bentoSkills } from '../data/portfolioData';

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.2,
      onUpdate: (v) => setN(Math.floor(v)),
    });
    return controls.stop;
  }, [inView, value]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

type Line = { type: 'in' | 'out' | 'err'; text: string };

const helpText = [
  'Available commands:',
  '  help                 Show this help',
  '  skills               List top skills',
  '  contact              Show contact info',
  '  cat experience.txt   Print latest roles',
  '  clear                Clear the terminal',
];

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { type: 'out', text: 'RahulOS v1.0 — type `help` to begin.' },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    const next: Line[] = [...lines, { type: 'in', text: `$ ${raw}` }];

    if (!cmd) {
      setLines(next);
      return;
    }
    if (cmd === 'clear') {
      setLines([]);
      return;
    }
    if (cmd === 'help') {
      helpText.forEach((t) => next.push({ type: 'out', text: t }));
    } else if (cmd === 'skills') {
      bentoSkills.slice(0, 8).forEach((s) =>
        next.push({ type: 'out', text: `• ${s.name.padEnd(22)} ${s.level}%  (${s.category})` })
      );
    } else if (cmd === 'contact') {
      next.push({ type: 'out', text: `email   ${personalInfo.email}` });
      next.push({ type: 'out', text: `phone   ${personalInfo.phone}` });
      next.push({ type: 'out', text: `github  ${personalInfo.githubUrl}` });
      next.push({ type: 'out', text: `linkedin ${personalInfo.linkedInUrl}` });
    } else if (cmd === 'cat experience.txt' || cmd === 'cat experience') {
      workExperiences.forEach((job) => {
        next.push({
          type: 'out',
          text: `${job.title} @ ${job.company} (${job.duration})`,
        });
      });
    } else {
      next.push({ type: 'err', text: `command not found: ${raw}. Try \`help\`.` });
    }
    setLines(next);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    run(input);
    setInput('');
  };

  return (
    <section id="terminal" className="relative py-20 md:py-28">
      <div className="section-shell">
        <p className="section-kicker mb-3">04 — Terminal</p>
        <h2 className="section-title mb-3">Dev console & metrics</h2>
        <p className="mb-10 max-w-2xl text-ink-500 dark:text-ink-300">
          Explore the portfolio the nerdy way — or skim the counters for a quick pulse check.
        </p>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          {metrics.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-5 text-center"
            >
              <p className="font-display text-4xl font-bold text-cyan-600 dark:text-cyan-300">
                <CountUp value={m.value} suffix={m.suffix} />
              </p>
              <p className="mt-2 font-mono text-xs text-ink-500 dark:text-ink-300">{m.label}</p>
            </motion.div>
          ))}
        </div>

        <div
          className="glass overflow-hidden rounded-2xl"
          onClick={() => inputRef.current?.focus()}
        >
          <div className="flex items-center gap-2 border-b border-ink-300/10 px-4 py-3 dark:border-white/10">
            <span className="h-3 w-3 rounded-full bg-rose-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
            <span className="ml-3 font-mono text-[11px] text-ink-400">rahul@portfolio:~</span>
          </div>
          <div className="max-h-72 overflow-y-auto bg-ink-950/90 p-4 font-mono text-xs leading-relaxed text-ink-100">
            {lines.map((line, i) => (
              <p
                key={`${line.text}-${i}`}
                className={
                  line.type === 'in'
                    ? 'text-cyan-300'
                    : line.type === 'err'
                      ? 'text-rose-300'
                      : 'text-ink-200'
                }
              >
                {line.text}
              </p>
            ))}
            <form onSubmit={onSubmit} className="mt-2 flex items-center gap-2">
              <span className="text-emerald-400">$</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="w-full bg-transparent text-ink-50 outline-none"
                aria-label="Terminal input"
                autoComplete="off"
                spellCheck={false}
              />
            </form>
            <div ref={endRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
