import { useEffect, useState } from 'react';
import { Gamepad2, Menu, Moon, MousePointer2, Sun, X } from 'lucide-react';
import { navItems, personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const { theme, toggleTheme, cursorEnabled, toggleCursor } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      let current = 'home';
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 120) current = item.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        scrolled ? 'border-b border-white/5 bg-ink-950/70 backdrop-blur-xl dark:bg-ink-950/70' : ''
      } ${scrolled && theme === 'light' ? 'bg-white/70' : ''}`}
    >
      <div className="section-shell flex h-16 items-center justify-between md:h-[4.25rem]">
        <a href="#home" className="font-mono text-base font-semibold tracking-tight">
          <span className="text-cyan-600 dark:text-cyan-300">{personalInfo.logoName}</span>
          <span className="text-violet-500 dark:text-violet-400">._</span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`font-mono text-xs tracking-wide transition ${
                active === item.id
                  ? 'text-cyan-600 dark:text-cyan-300'
                  : 'text-ink-500 hover:text-ink-900 dark:text-ink-300 dark:hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('replay-welcome-game'))}
            className="hidden rounded-lg border border-ink-300/20 p-2 text-ink-600 transition hover:border-cyan-400/40 hover:text-cyan-600 dark:border-white/10 dark:text-ink-200 dark:hover:text-cyan-300 sm:inline-flex"
            aria-label="Play welcome game"
            title="Play welcome game"
          >
            <Gamepad2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={toggleCursor}
            className="hidden rounded-lg border border-ink-300/20 p-2 text-ink-600 transition hover:border-cyan-400/40 hover:text-cyan-600 dark:border-white/10 dark:text-ink-200 dark:hover:text-cyan-300 sm:inline-flex"
            aria-label="Toggle cursor effect"
            title="Toggle cursor effect"
          >
            <MousePointer2 className={`h-4 w-4 ${cursorEnabled ? 'text-cyan-500' : ''}`} />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg border border-ink-300/20 p-2 text-ink-600 transition hover:border-cyan-400/40 dark:border-white/10 dark:text-ink-200"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <a href={personalInfo.resumePath} download className="btn-primary hidden !px-3 !py-2 text-xs sm:inline-flex">
            Resume
          </a>
          <button
            type="button"
            className="inline-flex rounded-lg border border-ink-300/20 p-2 lg:hidden dark:border-white/10"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-ink-300/10 bg-white/90 backdrop-blur-xl dark:border-white/5 dark:bg-ink-950/95 lg:hidden">
          <div className="section-shell flex flex-col gap-3 py-4">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-mono text-sm text-ink-700 dark:text-ink-200"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
