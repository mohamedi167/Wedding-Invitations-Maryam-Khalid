import React from 'react';

const WEEK_DAYS = [
  'سبت',
  'أحد',
  'إثنين',
  'ثلاثاء',
  'أربعاء',
  'خميس',
  'جمعة',
];

// January 1, 2027 is Friday (last column in a Saturday-first Arab calendar grid)
const LEADING_EMPTY = 6;
const TOTAL_DAYS = 31;

/**
 * Arabic calendar card for January 2027 featuring a pulsing burgundy heart
 * framed in luminous gold around day 1 (Friday, January 1, 2027).
 */
export const WeddingCalendar: React.FC = () => {
  const cells: Array<number | null> = [
    ...Array.from({length: LEADING_EMPTY}, () => null),
    ...Array.from({length: TOTAL_DAYS}, (_, i) => i + 1),
  ];

  return (
    <div
      dir="rtl"
      className="w-full max-w-[400px] mx-auto pt-8 border-t border-[#F0D88A]/25"
    >
      <h3 className="font-ruqaa text-3xl sm:text-4xl gold-foil-text leading-normal mb-5">
        يناير 2027
      </h3>

      {/* Day names row */}
      <div className="grid grid-cols-7 gap-1 mb-2.5 text-center">
        {WEEK_DAYS.map((day) => (
          <span
            key={day}
            className={`font-amiri text-xs sm:text-sm leading-tight ${
              day === 'جمعة' ? 'text-[#FFF2C2] font-bold' : 'text-[#EED58B]/85'
            }`}
          >
            {day}
          </span>
        ))}
      </div>

      {/* Days matrix */}
      <div className="grid grid-cols-7 gap-y-2 gap-x-1 items-center justify-items-center">
        {cells.map((day, idx) => {
          if (day === null) {
            return <span key={`empty-${idx}`} className="w-9 h-9 sm:w-10 sm:h-10" />;
          }

          if (day === 1) {
            return (
              <div
                key="day-1"
                className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 heart-pulse"
                aria-label="1 يناير 2027 - يوم الفرح"
              >
                <svg
                  viewBox="0 0 40 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute inset-0 w-full h-full"
                  aria-hidden="true"
                >
                  <path
                    d="M20 33.4C20 33.4 3.5 23.2 3.5 11.8C3.5 6.8 7.5 2.8 12.4 2.8C15.5 2.8 18.3 4.4 20 7.1C21.7 4.4 24.5 2.8 27.6 2.8C32.5 2.8 36.5 6.8 36.5 11.8C36.5 23.2 20 33.4 20 33.4Z"
                    fill="#6D0F24"
                    stroke="#F3DFA0"
                    strokeWidth="2.1"
                  />
                </svg>
                <span className="relative z-10 -mt-1 font-amiri font-bold text-base sm:text-lg text-[#FFF6D6] tabular-nums leading-none">
                  1
                </span>
              </div>
            );
          }

          return (
            <span
              key={day}
              className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 font-amiri text-base sm:text-lg glass-text tabular-nums opacity-90"
            >
              {day}
            </span>
          );
        })}
      </div>
    </div>
  );
};
