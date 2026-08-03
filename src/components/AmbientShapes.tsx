import { useEffect, useRef } from 'react';

type ShapeKind = 'circle' | 'square' | 'ring' | 'diamond';

interface Shape {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  spin: number;
  kind: ShapeKind;
  hue: number;
  alpha: number;
}

const KINDS: ShapeKind[] = ['circle', 'square', 'ring', 'diamond'];

function createShapes(count: number, w: number, h: number): Shape[] {
  return Array.from({ length: count }, () => {
    const speed = 0.15 + Math.random() * 0.45;
    const angle = Math.random() * Math.PI * 2;
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 10 + Math.random() * 28,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.02,
      kind: KINDS[Math.floor(Math.random() * KINDS.length)],
      hue: Math.random() > 0.5 ? 190 : 265,
      alpha: 0.08 + Math.random() * 0.14,
    };
  });
}

function drawShape(ctx: CanvasRenderingContext2D, s: Shape, isDark: boolean) {
  const stroke = isDark
    ? `hsla(${s.hue}, 90%, 70%, ${s.alpha + 0.12})`
    : `hsla(${s.hue}, 70%, 40%, ${s.alpha + 0.18})`;
  const fill = isDark
    ? `hsla(${s.hue}, 90%, 65%, ${s.alpha * 0.45})`
    : `hsla(${s.hue}, 75%, 50%, ${s.alpha * 0.35})`;

  ctx.save();
  ctx.translate(s.x, s.y);
  ctx.rotate(s.rotation);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = stroke;
  ctx.fillStyle = fill;

  const r = s.size / 2;
  if (s.kind === 'circle') {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (s.kind === 'ring') {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2);
    ctx.stroke();
  } else if (s.kind === 'square') {
    ctx.fillRect(-r, -r, s.size, s.size);
    ctx.strokeRect(-r, -r, s.size, s.size);
  } else {
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(r, 0);
    ctx.lineTo(0, r);
    ctx.lineTo(-r, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Soft ambient field of drifting circles / squares / rings.
 * Mouse proximity gently pushes shapes away for a living feel.
 */
export function AmbientShapes() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let shapes: Shape[] = [];
    let raf = 0;
    let running = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = window.innerWidth < 768 ? 18 : 32;
      shapes = createShapes(count, window.innerWidth, window.innerHeight);
    };

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };
    const onLeave = () => {
      mouse.current = { x: -9999, y: -9999 };
    };

    const tick = () => {
      if (!running) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const isDark = document.documentElement.classList.contains('dark');
      ctx.clearRect(0, 0, w, h);

      for (const s of shapes) {
        const dx = s.x - mouse.current.x;
        const dy = s.y - mouse.current.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 140) {
          const force = ((140 - dist) / 140) * 0.35;
          s.vx += (dx / dist) * force;
          s.vy += (dy / dist) * force;
        }

        s.vx *= 0.995;
        s.vy *= 0.995;
        // keep a minimum drift so shapes never fully stop
        const speed = Math.hypot(s.vx, s.vy);
        if (speed < 0.12) {
          const a = Math.random() * Math.PI * 2;
          s.vx += Math.cos(a) * 0.08;
          s.vy += Math.sin(a) * 0.08;
        }

        s.x += s.vx;
        s.y += s.vy;
        s.rotation += s.spin;

        if (s.x < -40) s.x = w + 40;
        if (s.x > w + 40) s.x = -40;
        if (s.y < -40) s.y = h + 40;
        if (s.y > h + 40) s.y = -40;

        drawShape(ctx, s, isDark);
      }

      raf = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
