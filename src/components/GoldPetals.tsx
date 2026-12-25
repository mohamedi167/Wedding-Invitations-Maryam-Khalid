import React, {useEffect, useRef} from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  angle: number;
  spin: number;
  flipSpeed: number;
  flipPhase: number;
  opacity: number;
  hueVariant: number;
}

interface GoldPetalsProps {
  active?: boolean;
}

/**
 * Lightweight DPR-scaled canvas rendering softly tumbling metallic gold rose petals.
 * Honors prefers-reduced-motion and pauses when tab is hidden.
 */
export const GoldPetals: React.FC<GoldPetalsProps> = ({active = true}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const petalCount = width < 640 ? 22 : 34;

    const createPetal = (initialRandomY: boolean): Petal => ({
      x: Math.random() * width,
      y: initialRandomY ? Math.random() * height : -24 - Math.random() * 60,
      size: 6.8 + Math.random() * 8.5,
      speedY: 0.48 + Math.random() * 0.72,
      driftX: -0.18 + Math.random() * 0.36,
      swayAmp: 0.55 + Math.random() * 1.1,
      swaySpeed: 0.008 + Math.random() * 0.014,
      phase: Math.random() * Math.PI * 2,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.018,
      flipSpeed: 0.014 + Math.random() * 0.022,
      flipPhase: Math.random() * Math.PI * 2,
      opacity: 0.4 + Math.random() * 0.48,
      hueVariant: Math.random(),
    });

    const petals: Petal[] = Array.from({length: petalCount}, () =>
      createPetal(true)
    );

    let tick = 0;
    let paused = document.hidden;

    const handleVisibility = () => {
      paused = document.hidden;
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('resize', resize);

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      const flipScale = 0.25 + Math.abs(Math.cos(p.flipPhase)) * 0.75;
      ctx.scale(flipScale, 1);

      const s = p.size;
      const grad = ctx.createLinearGradient(-s, -s, s, s);
      if (p.hueVariant > 0.55) {
        grad.addColorStop(0, `rgba(250, 233, 174, ${p.opacity})`);
        grad.addColorStop(0.55, `rgba(212, 175, 55, ${p.opacity * 0.92})`);
        grad.addColorStop(1, `rgba(154, 118, 28, ${p.opacity * 0.72})`);
      } else {
        grad.addColorStop(0, `rgba(242, 214, 128, ${p.opacity * 0.95})`);
        grad.addColorStop(0.5, `rgba(201, 158, 42, ${p.opacity * 0.85})`);
        grad.addColorStop(1, `rgba(138, 102, 20, ${p.opacity * 0.65})`);
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      // Organic curved rose petal silhouette
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.95, -s * 0.7, s * 0.85, s * 0.55, 0, s);
      ctx.bezierCurveTo(-s * 0.7, s * 0.55, -s * 0.85, -s * 0.48, 0, -s);
      ctx.closePath();
      ctx.fill();

      // Delicate highlight edge
      ctx.strokeStyle = `rgba(255, 244, 198, ${p.opacity * 0.44})`;
      ctx.lineWidth = 0.65;
      ctx.stroke();

      ctx.restore();
    };

    const render = () => {
      if (!paused) {
        tick += 1;
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < petals.length; i += 1) {
          const p = petals[i];
          p.y += p.speedY;
          p.x += p.driftX + Math.sin(tick * p.swaySpeed + p.phase) * p.swayAmp;
          p.angle += p.spin;
          p.flipPhase += p.flipSpeed;

          if (p.y > height + 28 || p.x < -36 || p.x > width + 36) {
            petals[i] = createPetal(false);
          }

          drawPetal(p);
        }
      }
      animFrame = window.requestAnimationFrame(render);
    };

    animFrame = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animFrame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-10 pointer-events-none"
    />
  );
};
