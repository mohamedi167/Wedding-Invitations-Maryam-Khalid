import React from 'react';

interface CornerFiligreeProps {
  className?: string;
}

/**
 * Delicate gold-foil corner ornament designed for the top-right corner
 * and mirrored via CSS transforms for the other three corners.
 */
export const CornerFiligree: React.FC<CornerFiligreeProps> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="cornerGoldGrad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F5E2A3" />
        <stop offset="50%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#A68221" />
      </linearGradient>
    </defs>
    {/* Outer L-frame lines */}
    <path
      d="M8 112V24C8 15.163 15.163 8 24 8H112"
      stroke="url(#cornerGoldGrad)"
      strokeWidth="1.2"
      strokeOpacity="0.85"
    />
    <path
      d="M16 92V26C16 20.477 20.477 16 26 16H92"
      stroke="url(#cornerGoldGrad)"
      strokeWidth="0.7"
      strokeOpacity="0.55"
    />
    {/* Corner floral arabesque diamond */}
    <path
      d="M22 22C28 22 33 27 33 33C27 33 22 28 22 22Z"
      fill="url(#cornerGoldGrad)"
      fillOpacity="0.6"
    />
    <path
      d="M22 22C34 22 44 12 44 8"
      stroke="url(#cornerGoldGrad)"
      strokeWidth="0.9"
      strokeOpacity="0.75"
    />
    <path
      d="M22 22C22 34 12 44 8 44"
      stroke="url(#cornerGoldGrad)"
      strokeWidth="0.9"
      strokeOpacity="0.75"
    />
    <path
      d="M42 20C50 20 56 26 60 22C64 18 70 16 76 18"
      stroke="url(#cornerGoldGrad)"
      strokeWidth="0.8"
      strokeOpacity="0.55"
      strokeLinecap="round"
    />
    <path
      d="M20 42C20 50 26 56 22 60C18 64 16 70 18 76"
      stroke="url(#cornerGoldGrad)"
      strokeWidth="0.8"
      strokeOpacity="0.55"
      strokeLinecap="round"
    />
    {/* Delicate accent petals */}
    <circle cx="52" cy="12" r="1.4" fill="#F3DFA0" fillOpacity="0.8" />
    <circle cx="12" cy="52" r="1.4" fill="#F3DFA0" fillOpacity="0.8" />
    <circle cx="34" cy="34" r="1.8" fill="#F3DFA0" fillOpacity="0.75" />
    <circle cx="106" cy="8" r="1.6" fill="#D4AF37" fillOpacity="0.85" />
    <circle cx="8" cy="106" r="1.6" fill="#D4AF37" fillOpacity="0.85" />
  </svg>
);

interface SectionDividerProps {
  className?: string;
}

/**
 * Refined horizontal gold hairline divider with central geometric floral diamond.
 */
export const SectionDivider: React.FC<SectionDividerProps> = ({
  className = '',
}) => (
  <div
    className={`flex items-center justify-center gap-3 w-full max-w-[260px] mx-auto ${className}`}
    aria-hidden="true"
  >
    <span className="h-px flex-1 bg-gradient-to-l from-[#D4AF37]/80 via-[#D4AF37]/35 to-transparent" />
    <svg
      viewBox="0 0 44 20"
      className="w-11 h-5 shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M22 2L28 10L22 18L16 10L22 2Z"
        stroke="#D4AF37"
        strokeWidth="1"
        strokeOpacity="0.9"
      />
      <path
        d="M22 6L24.8 10L22 14L19.2 10L22 6Z"
        fill="#F0D88A"
        fillOpacity="0.85"
      />
      <path
        d="M14 10C10 10 8 6.5 4 10C8 13.5 10 10 14 10Z"
        stroke="#D4AF37"
        strokeWidth="0.8"
        strokeOpacity="0.65"
      />
      <path
        d="M30 10C34 10 36 6.5 40 10C36 13.5 34 10 30 10Z"
        stroke="#D4AF37"
        strokeWidth="0.8"
        strokeOpacity="0.65"
      />
    </svg>
    <span className="h-px flex-1 bg-gradient-to-r from-[#D4AF37]/80 via-[#D4AF37]/35 to-transparent" />
  </div>
);

interface HeartOrnamentProps {
  className?: string;
}

export const HeartOrnament: React.FC<HeartOrnamentProps> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 32 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="heartGoldGrad" x1="0" y1="0" x2="32" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F5E2A3" />
        <stop offset="55%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#A68221" />
      </linearGradient>
    </defs>
    <path
      d="M16 25.5C16 25.5 3.5 17.8 3.5 9.2C3.5 5.4 6.5 2.5 10.2 2.5C12.6 2.5 14.8 3.8 16 5.9C17.2 3.8 19.4 2.5 21.8 2.5C25.5 2.5 28.5 5.4 28.5 9.2C28.5 17.8 16 25.5 16 25.5Z"
      fill="url(#heartGoldGrad)"
    />
  </svg>
);

interface FingerprintSealProps {
  glowing?: boolean;
}

/**
 * Embossed antique gold wax seal featuring delicate concentric fingerprint ridges.
 */
export const FingerprintSeal: React.FC<FingerprintSealProps> = ({
  glowing = false,
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full select-none"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="waxGoldOuter" cx="35%" cy="30%" r="72%">
        <stop offset="0%" stopColor={glowing ? '#FFF6D1' : '#F6E4A8'} />
        <stop offset="38%" stopColor={glowing ? '#F0D06B' : '#D4AF37'} />
        <stop offset="76%" stopColor="#A9821E" />
        <stop offset="100%" stopColor="#6E510E" />
      </radialGradient>
      <radialGradient id="waxGoldInner" cx="42%" cy="36%" r="65%">
        <stop offset="0%" stopColor={glowing ? '#FCEBA8' : '#E7C868'} />
        <stop offset="52%" stopColor={glowing ? '#D9B13A' : '#BA9124'} />
        <stop offset="100%" stopColor="#7C5C12" />
      </radialGradient>
      <linearGradient id="ridgeStroke" x1="25" y1="22" x2="95" y2="98" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={glowing ? '#FFFDF0' : '#4E2A06'} stopOpacity={glowing ? '0.95' : '0.78'} />
        <stop offset="50%" stopColor={glowing ? '#FFEFA8' : '#3C1E04'} stopOpacity={glowing ? '0.9' : '0.68'} />
        <stop offset="100%" stopColor={glowing ? '#FFF4C2' : '#5E3A08'} stopOpacity={glowing ? '0.95' : '0.82'} />
      </linearGradient>
    </defs>

    {/* Gently organic wax seal outer silhouette */}
    <path
      d="M60 4C69 4 76 7.2 84.5 10.6C92.8 13.9 101.2 19.3 106.4 27.2C111.7 35.1 114.6 44.2 115.6 54C116.5 63.7 114.2 73.7 110.2 82.6C106.1 91.5 99.3 99.4 90.6 105.1C81.8 110.7 71.1 114.6 60.4 115.3C49.6 116 39.2 113.2 29.8 107.6C20.5 102 12.7 93.7 8.4 83.8C4 73.9 3.6 62.6 5.1 52.1C6.5 41.7 10.2 31.8 16.9 23.6C23.7 15.5 32.8 9.8 42.6 6.8C48.6 5 54.1 4 60 4Z"
      fill="url(#waxGoldOuter)"
    />

    {/* Subtle raised rim shine */}
    <circle
      cx="60"
      cy="60"
      r="49"
      stroke={glowing ? '#FFF8DA' : '#F8E7B2'}
      strokeOpacity={glowing ? '0.95' : '0.55'}
      strokeWidth="1.2"
    />

    {/* Pressed wax central cavity */}
    <circle
      cx="60"
      cy="60"
      r="43"
      fill="url(#waxGoldInner)"
      stroke="#5C4008"
      strokeOpacity="0.45"
      strokeWidth="1.5"
    />

    {/* Inner hairline decorative beaded ring */}
    <circle
      cx="60"
      cy="60"
      r="38.5"
      stroke={glowing ? '#FFF6CD' : '#F4DF9B'}
      strokeOpacity={glowing ? '0.85' : '0.45'}
      strokeWidth="0.9"
      strokeDasharray="1.8 3.2"
    />

    {/* Delicate fingerprint ridges */}
    <g
      stroke="url(#ridgeStroke)"
      strokeWidth="2.15"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Outermost arch */}
      <path d="M36.5 52.5C39.2 38.8 48.8 31.5 60 31.5C71.5 31.5 81 39 83.5 52.8" />
      <path d="M34.5 62C34.5 72.5 38.2 80.5 44.5 85.2" />
      <path d="M85.5 60.5C85.5 71.5 82 79.8 75.8 84.8" />

      {/* Outer ring */}
      <path d="M40.5 57.5C40.5 44.8 49 36.8 60 36.8C71 36.8 79.5 45 79.5 57.8C79.5 67.2 76.2 75 70.5 80.6" />
      <path d="M40.8 64.5C41.8 71.8 45.2 78.2 50.8 82.8" />

      {/* Middle-outer ring */}
      <path d="M45.5 59.5C45.5 49.4 51.8 42.2 60 42.2C68.2 42.2 74.5 49.4 74.5 59.5C74.5 68 70.6 74.8 64.6 79.6" />
      <path d="M46.5 66.8C48.2 72.5 52.2 77.2 57.8 80.8" />

      {/* Middle-inner ridge */}
      <path d="M50.5 60C50.5 52.8 54.6 47.6 60 47.6C65.4 47.6 69.5 52.8 69.5 60C69.5 66.8 66 72.4 60 76.6" />
      <path d="M51.5 65.5C53.2 69.6 55.6 72.5 58.2 74.4" />

      {/* Core whorl */}
      <path d="M55.2 59.8C55.2 55.8 57.3 53 60 53C62.7 53 64.8 55.8 64.8 59.8C64.8 64.5 62.2 68.4 58.4 71.2" />
      <path d="M59.8 58.2C60.2 61.5 59.5 64.4 57.2 66.8" />

      {/* Lower trailing ridge */}
      <path d="M49.2 87.2C53 88.8 56.5 89.5 60.2 89.5C64.2 89.5 67.8 88.6 71.2 86.8" />
    </g>
  </svg>
);
