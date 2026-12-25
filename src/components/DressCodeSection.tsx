import React from 'react';
import {
  DRESS_CODE_MEN,
  DRESS_CODE_WOMEN,
  DressCodeColor,
} from '../utils/weddingData';

interface SwatchRowProps {
  label: string;
  colors: readonly DressCodeColor[];
}

const SwatchRow: React.FC<SwatchRowProps> = ({label, colors}) => (
  <div className="flex flex-col items-center gap-4 w-full">
    <h3 className="font-amiri text-xl text-[#EED58B] font-bold">{label}</h3>
    <div className="grid grid-cols-5 gap-2 sm:gap-4 w-full max-w-[440px]">
      {colors.map((swatch) => (
        <div
          key={`${label}-${swatch.name}`}
          className="flex flex-col items-center gap-2"
        >
          <span
            role="img"
            aria-label={swatch.name}
            className="relative w-11 h-11 sm:w-14 sm:h-14 rounded-full border border-[#F3DFA0]/75 shadow-[0_8px_20px_rgba(18,2,6,0.48),inset_0_2px_4px_rgba(255,255,255,0.22)]"
            style={{backgroundColor: swatch.hex}}
          >
            {/* Soft glass sheen arc */}
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                background:
                  'linear-gradient(145deg, rgba(255,255,255,0.22) 0%, transparent 48%, rgba(0,0,0,0.18) 100%)',
              }}
            />
          </span>
          <span className="font-amiri text-xs sm:text-sm glass-text text-center leading-tight">
            {swatch.name}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export const DressCodeSection: React.FC = () => (
  <div className="glass-panel rounded-3xl py-10 px-4 sm:px-9 overflow-hidden flex flex-col items-center gap-8">
    <div className="relative z-10 text-center">
      <h2 className="font-ruqaa text-4xl sm:text-5xl gold-foil-text leading-normal">
        الدريس كود
      </h2>
      <p className="mt-2 font-amiri text-base sm:text-lg glass-text opacity-90">
        الألوان المقترحة لإطلالة متناسقة مع أجواء الليلة
      </p>
    </div>

    <div className="relative z-10 flex flex-col items-center gap-8 w-full">
      <SwatchRow label="للحريم" colors={DRESS_CODE_WOMEN} />
      <div className="w-2/3 max-w-[260px] h-px bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent" />
      <SwatchRow label="للرجالة" colors={DRESS_CODE_MEN} />
    </div>
  </div>
);
