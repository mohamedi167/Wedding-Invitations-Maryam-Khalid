import React, {useEffect, useRef, useState} from 'react';
import {WEDDING} from '../utils/weddingData';
import {HeartOrnament} from './Ornaments';

interface MorphPolaroidProps {
  childSrc: string;
  adultSrc: string;
  childAlt: string;
  adultAlt: string;
  childObjectClass: string;
  adultObjectClass: string;
  adultBaseScale?: number;
  isAdult: boolean;
  style?: React.CSSProperties;
}

/**
 * Vintage gold-bordered Polaroid frame without name labels that smoothly
 * cross-fades between childhood and adulthood every 5 seconds.
 */
const MorphPolaroid: React.FC<MorphPolaroidProps> = ({
  childSrc,
  adultSrc,
  childAlt,
  adultAlt,
  childObjectClass,
  adultObjectClass,
  adultBaseScale = 1,
  isAdult,
  style,
}) => {
  const [childFailed, setChildFailed] = useState(false);
  const [adultFailed, setAdultFailed] = useState(false);

  return (
    <figure
      style={style}
      className="relative w-[44%] max-w-[200px] shrink-0 p-2 sm:p-2.5 pb-8 sm:pb-10 rounded-[4px] border-2 border-[#D4AF37] shadow-[0_18px_42px_rgba(18,2,6,0.58),inset_0_0_0_1px_rgba(255,246,214,0.65)] will-change-transform"
    >
      {/* Warm aged vintage Polaroid paper stock */}
      <div
        className="absolute inset-0 rounded-[2px] pointer-events-none"
        style={{
          background:
            'linear-gradient(155deg, #FBF4E6 0%, #EFE2C6 58%, #E2CFAA 100%)',
        }}
      />

      {/* Subtle tape strip accent */}
      <span
        aria-hidden="true"
        className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-10 sm:w-12 h-4 bg-[#F5E7C4]/58 border border-[#D4AF37]/42 backdrop-blur-[2px] rotate-[-1.5deg] z-20 shadow-sm pointer-events-none"
      />

      {/* Photo window */}
      <div className="relative z-10 w-full aspect-[4/5] overflow-hidden border border-[#B8922A]/70 bg-[#4A0817]">
        {/* Childhood photo layer */}
        {!childFailed && (
          <img
            src={childSrc}
            alt={childAlt}
            referrerPolicy="no-referrer"
            onError={() => setChildFailed(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${childObjectClass}`}
            style={{
              opacity: isAdult ? 0 : 1,
              filter: isAdult
                ? 'blur(5px) sepia(0.22) contrast(1.05)'
                : 'blur(0px) sepia(0.22) contrast(1.05)',
              transform: isAdult ? 'scale(1.08)' : 'scale(1)',
            }}
          />
        )}

        {/* Adulthood photo layer */}
        {!adultFailed && (
          <img
            src={adultSrc}
            alt={adultAlt}
            referrerPolicy="no-referrer"
            onError={() => setAdultFailed(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${adultObjectClass}`}
            style={{
              opacity: isAdult ? 1 : 0,
              filter: isAdult
                ? 'blur(0px) contrast(1.04)'
                : 'blur(5px) contrast(1.04)',
              transform: `scale(${
                isAdult ? adultBaseScale : adultBaseScale * 1.08
              })`,
              transformOrigin: '50% 48%',
            }}
          />
        )}

        {/* Delicate vintage edge vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            boxShadow: 'inset 0 0 22px rgba(42, 6, 14, 0.34)',
          }}
        />
      </div>
    </figure>
  );
};

export const ChildhoodSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [meetProgress, setMeetProgress] = useState(0);
  const [isAdult, setIsAdult] = useState(false);

  // Automatic childhood <-> adulthood crossfade every 5 seconds
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsAdult(true);
      return;
    }

    const timer = window.setInterval(() => {
      setIsAdult((prev) => !prev);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  // Scroll-driven slide-in from right & left meeting around the gold heart
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setMeetProgress(1);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      const meetStart = vh * 0.94;
      const meetEnd = vh * 0.56;
      const meetRaw = (meetStart - rect.top) / Math.max(1, meetStart - meetEnd);
      const meetClamped = Math.max(0, Math.min(1, meetRaw));
      setMeetProgress(1 - Math.pow(1 - meetClamped, 3));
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

  const slideOffset = (1 - meetProgress) * 86;
  const khaledTilt = 3.5 + (1 - meetProgress) * 8.5;
  const maryamTilt = -3.5 - (1 - meetProgress) * 8.5;
  const heartOpacity = Math.max(0, (meetProgress - 0.55) / 0.45);
  const heartScale = 0.5 + heartOpacity * 0.5;

  return (
    <div
      ref={containerRef}
      className="glass-panel rounded-3xl py-10 px-4 sm:px-9 overflow-hidden"
    >
      {/* Dual Polaroid frames meeting in the center */}
      <div className="relative z-10 flex items-center justify-center gap-0 sm:gap-2 pt-3 pb-6 overflow-hidden">
        {/* Khaled (enters from right in RTL, no name label) */}
        <MorphPolaroid
          childSrc={WEDDING.childhood.khaledChild}
          adultSrc={WEDDING.childhood.khaledAdult}
          childAlt="خالد وهو طفل"
          adultAlt="خالد"
          childObjectClass="object-[50%_30%]"
          adultObjectClass="object-[50%_54%]"
          adultBaseScale={1.42}
          isAdult={isAdult}
          style={{
            transform: `translate3d(${slideOffset}px, 0, 0) rotate(${khaledTilt}deg)`,
          }}
        />

        {/* Center golden heart connecting both Polaroids */}
        <div
          className="relative z-30 -mx-2 sm:-mx-1.5 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 shrink-0 pointer-events-none"
          style={{
            opacity: heartOpacity,
            transform: `scale(${heartScale})`,
            transition: 'opacity 0.18s linear',
          }}
        >
          <div className="w-full h-full rounded-full bg-[#4A0817]/82 border border-[#F0D88A]/80 shadow-[0_6px_22px_rgba(240,216,138,0.45)] flex items-center justify-center heart-pulse">
            <HeartOrnament className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
        </div>

        {/* Maryam (enters from left in RTL, no name label) */}
        <MorphPolaroid
          childSrc={WEDDING.childhood.maryamChild}
          adultSrc={WEDDING.childhood.maryamAdult}
          childAlt="مريم وهي طفلة"
          adultAlt="مريم"
          childObjectClass="object-[50%_24%]"
          adultObjectClass="object-[50%_30%]"
          isAdult={isAdult}
          style={{
            transform: `translate3d(${-slideOffset}px, 0, 0) rotate(${maryamTilt}deg)`,
          }}
        />
      </div>

      {/* Love quote directly below the photos */}
      <p className="relative z-10 font-amiri italic text-xl sm:text-2xl glass-text leading-[1.9] text-balance max-w-md mx-auto">
        {WEDDING.loveQuote}
      </p>
    </div>
  );
};
