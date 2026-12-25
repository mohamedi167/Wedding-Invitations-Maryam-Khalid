import React, {useEffect, useState} from 'react';
import {CalendarPlus, Download, ExternalLink} from 'lucide-react';
import {
  WEDDING,
  downloadIcsFile,
  getGoogleCalendarUrl,
} from '../utils/weddingData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  finished: boolean;
}

const TARGET_TIMESTAMP = new Date(WEDDING.eventIsoCairo).getTime();

function computeTimeLeft(): TimeLeft {
  const diff = TARGET_TIMESTAMP - Date.now();
  if (diff <= 0) {
    return {days: 0, hours: 0, minutes: 0, seconds: 0, finished: true};
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {days, hours, minutes, seconds, finished: false};
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export const CountdownSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft());
  const [showCalendarOptions, setShowCalendarOptions] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const units = [
    {label: 'أيام', value: String(timeLeft.days)},
    {label: 'ساعات', value: padTwo(timeLeft.hours)},
    {label: 'دقايق', value: padTwo(timeLeft.minutes)},
    {label: 'ثواني', value: padTwo(timeLeft.seconds)},
  ];

  return (
    <div className="flex flex-col items-center gap-7 w-full">
      <p className="font-amiri text-xl sm:text-2xl glass-text text-center leading-relaxed text-balance">
        {WEDDING.dateDisplay}
      </p>

      {timeLeft.finished ? (
        <div className="py-6 px-4 text-center">
          <p className="font-ruqaa text-4xl sm:text-5xl gold-foil-text leading-normal">
            {WEDDING.finishedMessage}
          </p>
        </div>
      ) : (
        <div
          className="grid grid-cols-4 gap-2.5 sm:gap-4 w-full max-w-[440px]"
          dir="rtl"
          aria-live="off"
        >
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex flex-col items-center justify-center py-4 sm:py-5 px-2 rounded-2xl glass-tile"
            >
              <span className="font-amiri text-3xl sm:text-4xl font-bold glass-text tabular-nums leading-none">
                {unit.value}
              </span>
              <span className="mt-2 font-amiri text-sm sm:text-base text-[#EED58B] leading-none">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Calendar button with compact two-choice reveal for Google & Apple/ICS */}
      <div className="flex flex-col items-center gap-3 w-full max-w-[320px]">
        <button
          type="button"
          onClick={() => setShowCalendarOptions((prev) => !prev)}
          aria-expanded={showCalendarOptions}
          className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full glass-btn glass-text font-amiri text-lg transition-all duration-200 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3DFA0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#6D0F24]"
        >
          <CalendarPlus className="w-5 h-5 shrink-0" strokeWidth={1.7} />
          <span>أضف للتقويم</span>
        </button>

        {showCalendarOptions && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 w-full pt-1">
            <a
              href={getGoogleCalendarUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setShowCalendarOptions(false)}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl glass-btn glass-text font-amiri text-base transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-4 h-4 shrink-0" strokeWidth={1.7} />
              <span>تقويم Google</span>
            </a>

            <button
              type="button"
              onClick={() => {
                downloadIcsFile();
                setShowCalendarOptions(false);
              }}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl glass-btn glass-text font-amiri text-base transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" strokeWidth={1.7} />
              <span>ملف التقويم (iPhone)</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
