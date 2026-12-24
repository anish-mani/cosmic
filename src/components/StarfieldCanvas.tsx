import { useEffect, useRef } from 'react';

interface StarfieldCanvasProps {
  density?: number;
  className?: string;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  phase: number;
  speed: number;
  driftX: number;
  driftY: number;
  hue: 'white' | 'cyan' | 'blue';
}

export function StarfieldCanvas({ density = 78, className = '' }: StarfieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let animationId = 0;
    let stars: Star[] = [];

    const createStars = () => {
      const count = width < 640 ? Math.round(density * 0.55) : density;
      stars = Array.from({ length: count }, (_, idx) => {
        const hueRoll = idx % 11;
        const hue: Star['hue'] = hueRoll === 0 ? 'cyan' : hueRoll === 1 ? 'blue' : 'white';
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.45 + 0.35,
          alpha: Math.random() * 0.55 + 0.25,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.012 + 0.004,
          driftX: (Math.random() - 0.5) * 0.08,
          driftY: (Math.random() - 0.5) * 0.05 - 0.02,
          hue,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars();
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        if (!prefersReducedMotion) {
          star.x += star.driftX;
          star.y += star.driftY;
          if (star.x < -4) star.x = width + 4;
          if (star.x > width + 4) star.x = -4;
          if (star.y < -4) star.y = height + 4;
          if (star.y > height + 4) star.y = -4;
        }

        const twinkle = prefersReducedMotion
          ? 1
          : 0.65 + 0.35 * Math.sin(time * 0.0012 * (star.speed * 100) + star.phase);
        const alpha = star.alpha * twinkle;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        if (star.hue === 'cyan') {
          ctx.fillStyle = `rgba(0, 217, 255, ${alpha.toFixed(3)})`;
        } else if (star.hue === 'blue') {
          ctx.fillStyle = `rgba(122, 178, 255, ${alpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(245, 247, 255, ${alpha.toFixed(3)})`;
        }
        ctx.fill();
      }
    };

    resize();
    drawFrame(0);

    if (!prefersReducedMotion) {
      const tick = (t: number) => {
        if (!document.hidden) {
          drawFrame(t);
        }
        animationId = window.requestAnimationFrame(tick);
      };
      animationId = window.requestAnimationFrame(tick);
    }

    const onResize = () => {
      resize();
      if (prefersReducedMotion) drawFrame(0);
    };
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('resize', onResize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block w-full h-full ${className}`}
    />
  );
}
