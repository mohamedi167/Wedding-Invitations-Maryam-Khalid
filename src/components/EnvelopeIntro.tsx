import React, {useState} from 'react';
import {WEDDING} from '../utils/weddingData';
import {CornerFiligree, FingerprintSeal} from './Ornaments';

interface EnvelopeIntroProps {
  onStartAudio: () => void;
  onUnlock: () => void;
  onOpened: () => void;
}

// Fast, fluid sequential 4-flap unfolding (no sliding card, no scroll lock freeze)
type OpenStage =
  | 'idle'
  | 'glowing'
  | 'openTop'
  | 'openRight'
  | 'openLeft'
  | 'openBottom'
  | 'reveal';

/**
 * Full-screen closed burgundy envelope that unfolds flap-by-flap in 3D:
 * top -> right -> left -> bottom, unlocking scroll immediately as it opens.
 */
export const EnvelopeIntro: React.FC<EnvelopeIntroProps> = ({
  onStartAudio,
  onUnlock,
  onOpened,
}) => {
  const [stage, setStage] = useState<OpenStage>('idle');

  const handleOpen = () => {
    if (stage !== 'idle') return;

    // Start wedding song inside direct tap gesture for mobile autoplay policies
    onStartAudio();
    setStage('glowing');

    window.setTimeout(() => setStage('openTop'), 320);
    window.setTimeout(() => setStage('openRight'), 580);
    window.setTimeout(() => setStage('openLeft'), 820);
    window.setTimeout(() => {
      setStage('openBottom');
      // Unlock scroll right as the last flap peels open so there is zero pause
      onUnlock();
    }, 1060);
    window.setTimeout(() => setStage('reveal'), 1320);
    window.setTimeout(() => onOpened(), 1820);
  };

  const isSealGlowing = stage === 'glowing';
  const isSealGone = stage !== 'idle' && stage !== 'glowing';

  const topOpen =
    stage === 'openTop' ||
    stage === 'openRight' ||
    stage === 'openLeft' ||
    stage === 'openBottom' ||
    stage === 'reveal';
  const rightOpen =
    stage === 'openRight' ||
    stage === 'openLeft' ||
    stage === 'openBottom' ||
    stage === 'reveal';
  const leftOpen =
    stage === 'openLeft' || stage === 'openBottom' || stage === 'reveal';
  const bottomOpen = stage === 'openBottom' || stage === 'reveal';
  const isRevealing = stage === 'reveal';
  const allowPassThrough = bottomOpen || isRevealing;

  return (
    <div
      className={`fixed inset-0 z-50 h-[100dvh] w-full overflow-hidden transition-opacity duration-500 ease-out ${
        isRevealing ? 'opacity-0' : 'opacity-100'
      } ${allowPassThrough ? 'pointer-events-none' : 'touch-none'}`}
      role="dialog"
      aria-modal={!allowPassThrough}
      aria-label="دعوة فرح خالد ومريم"
    >
      {/* Lightweight 3D stage (no heavy full-screen drop-shadow filters that stall mobile GPUs) */}
      <div className="relative w-full h-full envelope-perspective">
        {/* Soft fading burgundy inner veil behind the flaps */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(58,6,18,0.58) 0%, rgba(82,10,27,0.78) 100%)',
            opacity: bottomOpen
              ? 0
              : leftOpen
                ? 0.22
                : rightOpen
                  ? 0.48
                  : topOpen
                    ? 0.7
                    : 1,
          }}
        />

        {/* 1. LEFT triangular flap */}
        <div
          className="absolute inset-0 z-[22] flap-3d flap-left pointer-events-none"
          style={{
            transform: leftOpen ? 'rotateY(-172deg)' : 'rotateY(0deg)',
          }}
        >
          <div className="flap-face absolute inset-0">
            <div
              className="absolute inset-0"
              style={{
                clipPath: 'polygon(0% 0%, 52% 50%, 0% 100%)',
                background:
                  'linear-gradient(125deg, #640D20 0%, #761329 50%, #4E0818 100%)',
              }}
            />
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              <polyline
                points="0,0 52,50 0,100"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="0.34"
                strokeOpacity="0.78"
              />
            </svg>
          </div>
          <div
            className="flap-face flap-back-y absolute inset-0"
            style={{
              clipPath: 'polygon(0% 0%, 52% 50%, 0% 100%)',
              background:
                'linear-gradient(135deg, #A9821E 0%, #D4AF37 45%, #F3DFA0 82%, #B88F24 100%)',
            }}
          />
        </div>

        {/* 2. RIGHT triangular flap */}
        <div
          className="absolute inset-0 z-[23] flap-3d flap-right pointer-events-none"
          style={{
            transform: rightOpen ? 'rotateY(172deg)' : 'rotateY(0deg)',
          }}
        >
          <div className="flap-face absolute inset-0">
            <div
              className="absolute inset-0"
              style={{
                clipPath: 'polygon(100% 0%, 48% 50%, 100% 100%)',
                background:
                  'linear-gradient(235deg, #640D20 0%, #761329 50%, #4E0818 100%)',
              }}
            />
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              <polyline
                points="100,0 48,50 100,100"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="0.34"
                strokeOpacity="0.78"
              />
            </svg>
          </div>
          <div
            className="flap-face flap-back-y absolute inset-0"
            style={{
              clipPath: 'polygon(100% 0%, 48% 50%, 100% 100%)',
              background:
                'linear-gradient(225deg, #A9821E 0%, #D4AF37 45%, #F3DFA0 82%, #B88F24 100%)',
            }}
          />
        </div>

        {/* 3. BOTTOM triangular flap */}
        <div
          className="absolute inset-0 z-[24] flap-3d flap-bottom pointer-events-none"
          style={{
            transform: bottomOpen ? 'rotateX(-172deg)' : 'rotateX(0deg)',
          }}
        >
          <div className="flap-face absolute inset-0">
            <div
              className="absolute inset-0"
              style={{
                clipPath: 'polygon(0% 100%, 50% 47%, 100% 100%)',
                background:
                  'linear-gradient(180deg, #7A142B 0%, #680E22 45%, #4C0818 100%)',
              }}
            />
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              <polyline
                points="0,100 50,47 100,100"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="0.34"
                strokeOpacity="0.82"
              />
            </svg>
          </div>
          <div
            className="flap-face flap-back-x absolute inset-0"
            style={{
              clipPath: 'polygon(0% 100%, 50% 47%, 100% 100%)',
              background:
                'linear-gradient(0deg, #A9821E 0%, #D4AF37 45%, #F3DFA0 82%, #B88F24 100%)',
            }}
          />
        </div>

        {/* 4. TOP triangular flap (opens first) */}
        <div
          className="absolute inset-0 z-[26] flap-3d flap-top pointer-events-none"
          style={{
            transform: topOpen ? 'rotateX(174deg)' : 'rotateX(0deg)',
          }}
        >
          <div className="flap-face absolute inset-0">
            <div
              className="absolute inset-0"
              style={{
                clipPath: 'polygon(0% 0%, 100% 0%, 50% 55%)',
                background:
                  'linear-gradient(180deg, #7C162D 0%, #6D0F24 58%, #540A1A 100%)',
              }}
            />
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              <polyline
                points="0,0 50,55 100,0"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="0.38"
                strokeOpacity="0.9"
              />
              <polyline
                points="2.8,0 50,51.6 97.2,0"
                fill="none"
                stroke="#F3DFA0"
                strokeWidth="0.16"
                strokeOpacity="0.5"
              />
            </svg>
          </div>
          <div
            className="flap-face flap-back-x absolute inset-0"
            style={{
              clipPath: 'polygon(0% 0%, 100% 0%, 50% 55%)',
              background:
                'linear-gradient(170deg, #A9821E 0%, #D4AF37 42%, #F3DFA0 78%, #C49B2C 100%)',
            }}
          />
        </div>

        {/* Outer gold corners on the closed envelope */}
        <div
          className={`absolute inset-4 sm:inset-7 pointer-events-none z-[28] transition-opacity duration-300 ${
            topOpen ? 'opacity-0' : 'opacity-80'
          }`}
        >
          <CornerFiligree className="absolute top-0 right-0 w-14 h-14 sm:w-20 sm:h-20" />
          <CornerFiligree className="absolute top-0 left-0 w-14 h-14 sm:w-20 sm:h-20 -scale-x-100" />
          <CornerFiligree className="absolute bottom-0 right-0 w-14 h-14 sm:w-20 sm:h-20 -scale-y-100" />
          <CornerFiligree className="absolute bottom-0 left-0 w-14 h-14 sm:w-20 sm:h-20 -scale-x-100 -scale-y-100" />
        </div>

        {/* Quiet top greeting header on the closed envelope */}
        <div
          className={`absolute top-[13%] sm:top-[15%] inset-x-0 z-[29] text-center px-6 pointer-events-none transition-all duration-300 ${
            topOpen ? 'opacity-0 -translate-y-3' : 'opacity-100 translate-y-0'
          }`}
        >
          <p className="font-amiri text-base sm:text-lg glass-text mb-1.5">
            بكل الحب ندعوكم لمشاركتنا فرحتنا
          </p>
          <h1 className="font-ruqaa text-4xl sm:text-5xl gold-foil-text leading-normal">
            {WEDDING.coupleTitle}
          </h1>
        </div>

        {/* Center interactive gold fingerprint wax seal + tap instruction */}
        <div
          className={`absolute top-[53%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-[32] flex flex-col items-center gap-5 transition-all duration-300 ${
            isSealGone
              ? 'opacity-0 scale-115 pointer-events-none'
              : 'opacity-100 scale-100'
          }`}
        >
          <button
            type="button"
            onClick={handleOpen}
            aria-label={WEDDING.tapHint}
            className="relative group flex items-center justify-center w-28 h-28 sm:w-32 sm:h-32 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF3C4] focus-visible:ring-offset-4 focus-visible:ring-offset-[#6D0F24]"
          >
            <span
              className={`absolute inset-0 rounded-full border border-[#F0D88A]/65 pointer-events-none ${
                isSealGlowing
                  ? 'scale-150 opacity-0 transition-all duration-300'
                  : 'seal-ring'
              }`}
              aria-hidden="true"
            />
            <span
              className={`absolute inset-0 rounded-full border border-[#D4AF37]/50 pointer-events-none ${
                isSealGlowing
                  ? 'scale-150 opacity-0 transition-all duration-300'
                  : 'seal-ring-delay'
              }`}
              aria-hidden="true"
            />

            <span
              className={`absolute -inset-8 rounded-full pointer-events-none transition-all duration-300 ${
                isSealGlowing
                  ? 'opacity-100 scale-110'
                  : 'opacity-0 scale-75'
              }`}
              style={{
                background:
                  'radial-gradient(circle, rgba(255,244,196,0.75) 0%, rgba(212,175,55,0.35) 45%, rgba(212,175,55,0) 72%)',
              }}
              aria-hidden="true"
            />

            <span
              className={`relative block w-full h-full rounded-full ${
                isSealGlowing ? 'seal-glow-active' : 'seal-pulse'
              }`}
            >
              <FingerprintSeal glowing={isSealGlowing} />
            </span>
          </button>

          <p
            className={`font-amiri text-lg sm:text-xl glass-text text-center whitespace-nowrap tracking-wide px-5 py-2 rounded-full glass-tile transition-all duration-200 ${
              isSealGlowing
                ? 'opacity-100 scale-105 text-[#FFF5CF]'
                : 'opacity-95'
            }`}
          >
            {WEDDING.tapHint}
          </p>
        </div>
      </div>
    </div>
  );
};
