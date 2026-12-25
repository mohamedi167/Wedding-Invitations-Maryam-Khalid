import React, {useState} from 'react';
import {Check, Heart, MessageCircle, X} from 'lucide-react';
import {WEDDING, buildWhatsAppUrl} from '../utils/weddingData';

type AttendanceChoice = 'attending' | 'declining' | null;

/**
 * Interactive RSVP section letting guests choose whether they are attending
 * ("أكيد جاي") or unable to make it ("مش هقدر"), then write a personal note
 * for Khaled & Maryam and send it directly on WhatsApp.
 */
export const RsvpSection: React.FC = () => {
  const [choice, setChoice] = useState<AttendanceChoice>(null);
  const [guestName, setGuestName] = useState('');
  const [note, setNote] = useState('');

  const handleSelect = (next: Exclude<AttendanceChoice, null>) => {
    setChoice(next);
  };

  const buildMessage = (): string => {
    const trimmedName = guestName.trim();
    const trimmedNote = note.trim();
    const namePart = trimmedName ? `من: ${trimmedName}\n` : '';

    if (choice === 'attending') {
      const intro = `ألف مبروك ${WEDDING.groom} ومريم، أكيد جاي وبكل سرور أؤكد حضوري حفل الزفاف يوم الجمعة 1 يناير 2027.`;
      const extra = trimmedNote ? `\nرسالتي ليكم: ${trimmedNote}` : '';
      return `${namePart}${intro}${extra}`;
    }

    const intro = `ألف مبروك ${WEDDING.groom} ومريم، للأسف مش هقدر أحضر، بس قلبي معاكم وأتمنى لكم حياة مليانة خير وفرحة.`;
    const extra = trimmedNote ? `\nرسالتي ليكم: ${trimmedNote}` : '';
    return `${namePart}${intro}${extra}`;
  };

  return (
    <div className="glass-panel rounded-3xl py-10 px-5 sm:px-10 flex flex-col items-center gap-6 overflow-hidden">
      <div className="relative z-10 text-center">
        <h2 className="font-ruqaa text-4xl sm:text-5xl gold-foil-text leading-normal">
          أكد حضورك
        </h2>
        <p className="mt-3 font-amiri text-xl sm:text-2xl glass-text leading-relaxed text-balance">
          نتمنى تشرفنا بحضورك
        </p>
      </div>

      {/* Two clean attendance choices */}
      <div
        className="relative z-10 grid grid-cols-2 gap-3 w-full max-w-[380px]"
        role="group"
        aria-label="تأكيد الحضور"
      >
        <button
          type="button"
          onClick={() => handleSelect('attending')}
          aria-pressed={choice === 'attending'}
          className={`inline-flex items-center justify-center gap-2 min-h-[50px] px-4 py-3 rounded-2xl font-amiri text-lg font-bold transition-all duration-200 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF2C2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#6D0F24] ${
            choice === 'attending'
              ? 'bg-gradient-to-b from-[#F5E099] via-[#D4AF37] to-[#B08620] text-[#4A0817] shadow-[inset_0_1px_0_rgba(255,252,235,0.75),0_10px_28px_rgba(24,2,7,0.5)] border border-[#FFF2C2]'
              : 'glass-btn glass-text border-[#D4AF37]/50'
          }`}
        >
          <Check className="w-4 h-4 shrink-0" strokeWidth={2.4} />
          <span>أكيد جاي</span>
        </button>

        <button
          type="button"
          onClick={() => handleSelect('declining')}
          aria-pressed={choice === 'declining'}
          className={`inline-flex items-center justify-center gap-2 min-h-[50px] px-4 py-3 rounded-2xl font-amiri text-lg font-bold transition-all duration-200 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF2C2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#6D0F24] ${
            choice === 'declining'
              ? 'bg-[#4A0817]/88 text-[#FFF4CE] border border-[#F0D88A] shadow-[0_10px_26px_rgba(18,2,6,0.5)]'
              : 'glass-btn glass-text border-[#D4AF37]/50'
          }`}
        >
          <X className="w-4 h-4 shrink-0" strokeWidth={2.2} />
          <span>مش هقدر</span>
        </button>
      </div>

      {/* Follow-up personal message box revealed after selecting either choice */}
      {choice !== null && (
        <div className="relative z-10 w-full max-w-[400px] pt-2 flex flex-col items-center gap-4 border-t border-[#F0D88A]/25">
          <div className="flex items-center gap-2 text-[#F5DF9A] pt-3">
            <Heart className="w-4 h-4 shrink-0" strokeWidth={1.9} />
            <p className="font-amiri text-lg text-center leading-snug">
              {choice === 'attending'
                ? 'هتنورنا جداً! ابعت رسالة حلوة للعروسين'
                : 'هتوحشنا جداً! اكتبلهم رسالة يفضلوا فاكرينك بيها'}
            </p>
          </div>

          <input
            type="text"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="اسمك (اختياري)"
            aria-label="اسمك"
            className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#4A0817]/48 border border-[#F0D88A]/40 text-[#FFF4CE] placeholder:text-[#EED58B]/60 font-amiri text-base focus:outline-none focus:border-[#FFF2C2] focus:ring-1 focus:ring-[#FFF2C2]/40 transition-colors"
          />

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            placeholder={
              choice === 'attending'
                ? 'اكتب رسالتك أو تهنئتك لخالد ومريم...'
                : 'اكتب رسالة أو ذكرى حلوة لخالد ومريم يفضلوا فاكرينك بيها...'
            }
            aria-label="رسالتك للعروسين"
            className="w-full px-4 py-3 rounded-xl bg-[#4A0817]/48 border border-[#F0D88A]/40 text-[#FFF4CE] placeholder:text-[#EED58B]/60 font-amiri text-base leading-relaxed resize-none focus:outline-none focus:border-[#FFF2C2] focus:ring-1 focus:ring-[#FFF2C2]/40 transition-colors"
          />

          <a
            href={buildWhatsAppUrl(buildMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full min-h-[50px] px-5 py-3 rounded-full bg-gradient-to-b from-[#F5E099] via-[#D4AF37] to-[#B08620] text-[#4A0817] font-amiri font-bold text-base sm:text-lg shadow-[inset_0_1px_0_rgba(255,252,235,0.75),0_12px_30px_rgba(24,2,7,0.48)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3DFA0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#6D0F24]"
          >
            <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={2} />
            <span>
              {choice === 'attending'
                ? 'ابعت رسالتك على واتساب'
                : 'ابعت رسالتك يفضلوا فاكرينك بيها'}
            </span>
          </a>
        </div>
      )}
    </div>
  );
};
