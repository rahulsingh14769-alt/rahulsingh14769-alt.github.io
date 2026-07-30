import { Github, Linkedin, ArrowDown } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

function FloatingShapes() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Warm key light like tamalsen.dev */}
      <div className="absolute left-1/2 top-[36%] h-48 w-48 -translate-x-1/2 animate-pulseglow rounded-full bg-ember/40 blur-3xl shadow-glow" />
      <div className="absolute left-[48%] top-[32%] h-6 w-6 -translate-x-1/2 rounded-full bg-ember blur-sm" />

      <div
        className="cube animate-float left-[10%] top-[26%] hidden md:block"
        style={{ transform: 'rotateX(18deg) rotateY(-28deg) scale(1.15)' }}
      >
        <span className="front" />
        <span className="back" />
        <span className="right" />
        <span className="left" />
        <span className="top" />
        <span className="bottom" />
      </div>

      <div
        className="cube animate-float-slow right-[12%] top-[30%] hidden lg:block"
        style={{ width: 120, height: 120, animationDelay: '1.2s' }}
      >
        <span className="front" />
        <span className="back" />
        <span className="right" />
        <span className="left" />
        <span className="top" />
        <span className="bottom" />
      </div>

      <div className="absolute bottom-[16%] left-[20%] hidden h-32 w-32 animate-float-slow rounded-full border border-white/10 bg-gradient-to-br from-night-600/80 to-night-950 md:block" />
      <div className="absolute right-[24%] top-[18%] h-20 w-48 -rotate-12 border border-white/10 bg-gradient-to-r from-night-700 to-night-900/80 opacity-80" />
      <div className="absolute bottom-[22%] right-[16%] h-28 w-28 rotate-[18deg] border border-white/10 bg-gradient-to-br from-night-700 to-night-950 opacity-90" />
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(42,44,54,0.95)_0%,_rgba(11,12,16,1)_62%)]" />
      <FloatingShapes />

      <div className="section-shell relative z-10 flex flex-col items-center py-24 text-center">
        <p className="mono-label mb-6 text-night-400">{personalInfo.location}</p>

        <h1 className="font-display text-[clamp(3rem,11vw,8rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] text-[#f5f5f5] drop-shadow-[0_8px_40px_rgba(0,0,0,0.55)]">
          {personalInfo.name}
        </h1>

        <p className="mt-7 max-w-xl font-mono text-sm text-night-300 sm:text-base">
          {personalInfo.title}
        </p>

        <p className="mt-4 max-w-2xl text-base text-night-300 sm:text-lg">
          {personalInfo.headline}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={personalInfo.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/10 p-3 text-night-200 transition hover:border-cyan-brand/40 hover:text-cyan-brand"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/10 p-3 text-night-200 transition hover:border-cyan-brand/40 hover:text-cyan-brand"
            aria-label="GitHub"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="#work"
            className="inline-flex items-center gap-2 border border-cyan-brand/40 bg-cyan-brand/10 px-5 py-3 font-mono text-xs uppercase tracking-wider text-cyan-brand transition hover:bg-cyan-brand/20"
          >
            View work
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
