import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

type TargetKind = 'circle' | 'square' | 'ring';

interface Target {
  id: number;
  x: number;
  y: number;
  size: number;
  kind: TargetKind;
  hue: number;
  caught: boolean;
}

const GOAL = 5;
const STORAGE_KEY = 'welcome-game-done';

function makeTargets(): Target[] {
  const kinds: TargetKind[] = ['circle', 'square', 'ring'];
  return Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: 12 + Math.random() * 76,
    y: 18 + Math.random() * 58,
    size: 42 + Math.random() * 28,
    kind: kinds[i % kinds.length],
    hue: i % 2 === 0 ? 190 : 265,
    caught: false,
  }));
}

function ShapeGlyph({ kind, hue }: { kind: TargetKind; hue: number }) {
  const color = `hsl(${hue} 90% 65%)`;
  if (kind === 'circle') {
    return (
      <span
        className="block h-full w-full rounded-full border-2"
        style={{ borderColor: color, background: `hsla(${hue},90%,65%,0.15)` }}
      />
    );
  }
  if (kind === 'square') {
    return (
      <span
        className="block h-full w-full rotate-12 rounded-md border-2"
        style={{ borderColor: color, background: `hsla(${hue},90%,65%,0.15)` }}
      />
    );
  }
  return (
    <span className="relative block h-full w-full">
      <span className="absolute inset-0 rounded-full border-2" style={{ borderColor: color }} />
      <span className="absolute inset-[28%] rounded-full border-2" style={{ borderColor: color }} />
    </span>
  );
}

/**
 * First-visit welcome mini-game: catch floating nodes.
 * Skippable; remembered for the browser session.
 * Replay via navbar gamepad or `replay-welcome-game` window event.
 */
export function WelcomeGame() {
  const [visible, setVisible] = useState(false);
  const [targets, setTargets] = useState<Target[]>(() => makeTargets());
  const [won, setWon] = useState(false);
  const caught = useMemo(() => targets.filter((t) => t.caught).length, [targets]);

  const openGame = () => {
    setTargets(makeTargets());
    setWon(false);
    setVisible(true);
  };

  useEffect(() => {
    const onReplay = () => openGame();
    window.addEventListener('replay-welcome-game', onReplay);

    let timeoutId = 0;
    if (sessionStorage.getItem(STORAGE_KEY) !== '1') {
      timeoutId = window.setTimeout(() => openGame(), 600);
    }

    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener('replay-welcome-game', onReplay);
    };
  }, []);

  const dismiss = () => {
    sessionStorage.setItem(STORAGE_KEY, '1');
    setVisible(false);
  };

  const catchTarget = (id: number) => {
    setTargets((prev) => {
      const next = prev.map((t) => (t.id === id ? { ...t, caught: true } : t));
      const score = next.filter((t) => t.caught).length;
      if (score >= GOAL) {
        setWon(true);
        window.setTimeout(dismiss, 1600);
      }
      return next;
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink-950/75 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0 }}
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/10 bg-ink-900/90 p-5 shadow-glass sm:p-7"
          >
            <button
              type="button"
              onClick={dismiss}
              className="absolute right-3 top-3 rounded-lg border border-white/10 p-2 text-ink-300 transition hover:text-white"
              aria-label="Skip welcome game"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-8">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                Welcome protocol
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                {won ? 'Welcome aboard, explorer' : `Catch ${GOAL} nodes to enter`}
              </h2>
              <p className="mt-2 text-sm text-ink-300">
                {won
                  ? `${personalInfo.name}'s systems are online. Enjoy the tour.`
                  : 'Tap the floating circles & squares — a tiny handshake before the portfolio.'}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-400"
                  animate={{ width: `${(Math.min(caught, GOAL) / GOAL) * 100}%` }}
                />
              </div>
              <span className="font-mono text-xs text-cyan-300">
                {Math.min(caught, GOAL)}/{GOAL}
              </span>
            </div>

            <div className="relative mt-5 h-64 overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.12),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(167,139,250,0.12),transparent_40%),#070b12] sm:h-72">
              {targets.map((t) =>
                t.caught ? null : (
                  <motion.button
                    key={t.id}
                    type="button"
                    onClick={() => catchTarget(t.id)}
                    className="absolute grid place-items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    style={{
                      left: `${t.x}%`,
                      top: `${t.y}%`,
                      width: t.size,
                      height: t.size,
                    }}
                    animate={{
                      x: [0, 18, -12, 0],
                      y: [0, -16, 10, 0],
                      rotate: [0, 12, -8, 0],
                    }}
                    transition={{
                      duration: 4 + (t.id % 4),
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: t.id * 0.12,
                    }}
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={`Catch ${t.kind}`}
                  >
                    <ShapeGlyph kind={t.kind} hue={t.hue} />
                    <span className="pointer-events-none absolute font-mono text-[10px] font-bold text-white/80">
                      RS
                    </span>
                  </motion.button>
                )
              )}

              {won && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 grid place-items-center bg-ink-950/50 backdrop-blur-sm"
                >
                  <p className="font-display text-xl font-semibold text-cyan-300 sm:text-2xl">
                    Systems unlocked ✓
                  </p>
                </motion.div>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[11px] text-ink-400">
                Tip: shapes drift — track and tap them.
              </p>
              <button type="button" onClick={dismiss} className="btn-secondary !py-2 text-xs">
                Skip intro
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
