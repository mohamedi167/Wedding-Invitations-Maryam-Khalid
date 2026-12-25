import React, {useEffect, useRef, useState} from 'react';
import {WEDDING_TIMELINE} from '../utils/weddingData';

const ROW_COUNT = WEDDING_TIMELINE.length;
const VIEW_W = 100;
const VIEW_H = 700;

// Exact vertex positions for the white zigzag thread (in viewBox coordinates)
// Even rows sit right of center (label on the left), odd rows sit left of center (label on the right)
const POINTS = WEDDING_TIMELINE.map((_, i) => ({
  x: i % 2 === 0 ? 60 : 40,
  y: ((i + 0.5) / ROW_COUNT) * VIEW_H,
}));

const ZIGZAG_PATH = POINTS.map(
  (pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`
).join(' ');

/**
 * Scroll-drawn white zigzag thread timeline with luminous gold dots
 * positioned at the start, every bend, and the end of the path.
 */
export const WeddingTimeline: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const [pathLength, setPathLength] = useState(1000);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const pathEl = pathRef.current;
    if (pathEl) {
      setPathLength(pathEl.getTotalLength());
    }
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Draws smoothly as user scrolls through the timeline section
      const start = vh * 0.82;
      const totalTravel = rect.height + vh * 0.14;
      const raw = (start - rect.top) / Math.max(1, totalTravel);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll, {passive: true});

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const dashOffset = pathLength * (1 - progress);

  return (
    <div
      ref={sectionRef}
      className="glass-panel rounded-3xl py-10 px-4 sm:px-8 overflow-hidden"
    >
      <p className="relative z-10 font-amiri text-base text-[#EED58B] mb-2">
        برنامج اليوم
      </p>
      <h2 className="relative z-10 font-ruqaa text-4xl sm:text-5xl gold-foil-text leading-normal mb-8">
        خط سير الفرح
      </h2>

      {/* Relative stage containing the continuous SVG zigzag thread and aligned nodes */}
      <div className="relative z-10 w-full h-[630px] sm:h-[672px]" dir="ltr">
        {/* Continuous white zigzag thread SVG */}
        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {/* Faint guide thread so path shape is always subtly felt */}
          <path
            d={ZIGZAG_PATH}
            fill="none"
            stroke="rgba(255, 255, 255, 0.22)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
          {/* Luminous white thread drawn dynamically with scroll */}
          <path
            ref={pathRef}
            d={ZIGZAG_PATH}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            style={{
              strokeDasharray: pathLength,
              strokeDashoffset: dashOffset,
              filter: 'drop-shadow(0 0 6px rgba(255, 255, 255, 0.55))',
            }}
          />
        </svg>

        {/* Gold dots & RTL Arabic labels positioned at the exact vertex coordinates */}
        {WEDDING_TIMELINE.map((item, i) => {
          const isEven = i % 2 === 0;
          const xPct = isEven ? 60 : 40;
          const yPct = ((i + 0.5) / ROW_COUNT) * 100;
          const nodeThreshold = i / (ROW_COUNT - 1);
          const isReached = progress >= nodeThreshold * 0.92;

          return (
            <React.Fragment key={item.time}>
              {/* Gold dot on the zigzag start / bend / end */}
              <span
                aria-hidden="true"
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 z-20"
                style={{
                  left: `${xPct}%`,
                  top: `${yPct}%`,
                  width: isReached ? '16px' : '12px',
                  height: isReached ? '16px' : '12px',
                  background: isReached
                    ? 'radial-gradient(circle at 35% 32%, #FFF8D8 0%, #F0D88A 42%, #B58B20 100%)'
                    : 'rgba(212, 175, 55, 0.45)',
                  border: '2px solid #FFF5CF',
                  boxShadow: isReached
                    ? '0 0 0 5px rgba(240, 216, 138, 0.2), 0 0 18px rgba(240, 216, 138, 0.7)'
                    : '0 0 0 2px rgba(240, 216, 138, 0.12)',
                }}
              />

              {/* Time & Event label hugging its gold dot */}
              <div
                dir="rtl"
                className={`absolute -translate-y-1/2 transition-all duration-500 ${
                  isEven
                    ? 'left-0 right-[45%] text-right pl-1 sm:pl-2'
                    : 'right-0 left-[45%] text-left pr-1 sm:pr-2'
                }`}
                style={{
                  top: `${yPct}%`,
                  opacity: isReached ? 1 : 0.45,
                }}
              >
                <span className="block font-amiri font-bold text-base sm:text-lg text-[#F5DF9A] tabular-nums leading-tight">
                  {item.time}
                </span>
                <p className="mt-0.5 font-amiri text-[15px] sm:text-lg glass-text leading-snug">
                  {item.title}
                </p>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
