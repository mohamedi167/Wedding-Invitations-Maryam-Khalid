import React from 'react';
import {Volume2, VolumeX} from 'lucide-react';

interface AudioToggleProps {
  isMuted: boolean;
  onToggle: () => void;
}

/**
 * Compact fixed corner button for muting / unmuting the background wedding song.
 * Maintains >= 44px touch target and respects device safe-area insets.
 */
export const AudioToggle: React.FC<AudioToggleProps> = ({
  isMuted,
  onToggle,
}) => (
  <button
    type="button"
    onClick={onToggle}
    aria-label={isMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
    title={isMuted ? 'تشغيل الصوت' : 'كتم الصوت'}
    className="fixed safe-top safe-left z-40 h-11 w-11 rounded-full bg-[#4A0817]/75 backdrop-blur-md border border-[#D4AF37]/55 text-[#F0D88A] flex items-center justify-center shadow-[0_8px_24px_rgba(24,2,7,0.5)] transition-all duration-200 hover:bg-[#5B0C1E] hover:border-[#F0D88A] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0D88A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#6D0F24] cursor-pointer"
  >
    {isMuted ? (
      <VolumeX className="w-5 h-5" strokeWidth={1.75} />
    ) : (
      <Volume2 className="w-5 h-5" strokeWidth={1.75} />
    )}
  </button>
);
