import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems, personalInfo } from '../data/portfolioData';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const ids = navItems.map((n) => n.id);
      let current = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 120) current = id;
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
        scrolled ? 'border-b border-white/5 bg-night-950/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="section-shell flex h-16 items-center justify-between md:h-20">
        <a href="#home" className="font-mono text-lg font-semibold tracking-tight">
          <span className="text-cyan-brand">{personalInfo.logoName}</span>
          <span className="text-orchid">._</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item, index) => (
            <a
              key={item.id}
              href={item.href}
              className={`group relative font-mono text-xs tracking-wide transition ${
                active === item.id ? 'text-white' : 'text-night-300 hover:text-white'
              }`}
            >
              <span className="absolute -top-3 left-0 text-[9px] text-night-500">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="text-night-500">// </span>
              {item.label}
            </a>
          ))}
          <a
            href={personalInfo.resumePath}
            download
            className="border border-white/15 px-3 py-1.5 font-mono text-xs text-night-100 transition hover:border-cyan-brand/50 hover:text-cyan-brand"
          >
            resume
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center border border-white/10 p-2 text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/5 bg-night-950/95 backdrop-blur-md lg:hidden">
          <div className="section-shell flex flex-col gap-4 py-5">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-mono text-sm text-night-200"
              >
                <span className="text-night-500">{String(index + 1).padStart(2, '0')} // </span>
                {item.label}
              </a>
            ))}
            <a
              href={personalInfo.resumePath}
              download
              className="font-mono text-sm text-cyan-brand"
              onClick={() => setOpen(false)}
            >
              resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
