import React, {useCallback, useEffect, useRef, useState} from 'react';
import {MapPin} from 'lucide-react';
import {AudioToggle} from './components/AudioToggle';
import {ChildhoodSection} from './components/ChildhoodSection';
import {CountdownSection} from './components/CountdownSection';
import {DressCodeSection} from './components/DressCodeSection';
import {EnvelopeIntro} from './components/EnvelopeIntro';
import {GoldPetals} from './components/GoldPetals';
import {CornerFiligree, SectionDivider} from './components/Ornaments';
import {RsvpSection} from './components/RsvpSection';
import {WeddingCalendar} from './components/WeddingCalendar';
import {WeddingTimeline} from './components/WeddingTimeline';
import {WEDDING} from './utils/weddingData';

const TARGET_VOLUME = 0.72;
const FADE_DURATION_MS = 3400;
const BOTANICAL_IMG =
  '/src/assets/images/gold_botanical_accent_1798238136730.jpg';

export default function App() {
  const [envelopeGone, setEnvelopeGone] = useState(false);
  const [scrollUnlocked, setScrollUnlocked] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [audioStarted, setAudioStarted] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);
  const [botanicalFailed, setBotanicalFailed] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);

  const clearFadeTimer = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const fadeInAudio = useCallback(
    (audio: HTMLAudioElement) => {
      clearFadeTimer();
      audio.volume = 0;
      const steps = 34;
      const stepMs = FADE_DURATION_MS / steps;
      const volumeStep = TARGET_VOLUME / steps;
      let currentStep = 0;

      fadeTimerRef.current = window.setInterval(() => {
        currentStep += 1;
        const nextVol = Math.min(TARGET_VOLUME, currentStep * volumeStep);
        audio.volume = nextVol;
        if (currentStep >= steps) {
          clearFadeTimer();
        }
      }, stepMs);
    },
    [clearFadeTimer]
  );

  const handleStartAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = false;
    audio.volume = 0;
    const playPromise = audio.play();

    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setAudioStarted(true);
          setIsMuted(false);
          fadeInAudio(audio);
        })
        .catch(() => {
          // Gracefully ignore missing file or browser autoplay denial
          setAudioStarted(false);
        });
    } else {
      setAudioStarted(true);
      setIsMuted(false);
      fadeInAudio(audio);
    }
  }, [fadeInAudio]);

  const handleToggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audioStarted) {
      audio.muted = false;
      audio.volume = 0;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            setAudioStarted(true);
            setIsMuted(false);
            fadeInAudio(audio);
          })
          .catch(() => {
            setIsMuted((prev) => !prev);
          });
      }
      return;
    }

    const nextMuted = !isMuted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);

    if (!nextMuted && audio.paused) {
      audio.play().catch(() => {});
    }
  }, [audioStarted, fadeInAudio, isMuted]);

  useEffect(() => {
    return () => clearFadeTimer();
  }, [clearFadeTimer]);

  // Real-time bidirectional scroll depth-blur (active immediately once envelope unlocks)
  useEffect(() => {
    if (!scrollUnlocked) return;
    const root = mainRef.current;
    if (!root) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)')
        .matches;

    const sections = Array.from(
      root.querySelectorAll<HTMLElement>('.scroll-focus')
    );

    if (prefersReduced) {
      sections.forEach((el) => {
        el.style.filter = 'none';
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    let rafId = 0;

    const updateBlur = () => {
      rafId = 0;
      const vh = window.innerHeight || 800;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - vh
      );
      const nearTop = scrollY <= 24;
      const nearBottom = maxScroll > 0 && scrollY >= maxScroll - 24;

      // Sharp reading zone spans from 18% to 82% of the viewport height
      const topSafe = vh * 0.2;
      const bottomSafe = vh * 0.8;
      const fadeSpan = Math.max(vh * 0.28, 170);

      sections.forEach((el, idx) => {
        // Keep the very first hero crystal-clear at the top & footer clear at bottom
        if ((nearTop && idx === 0) || (nearBottom && idx === sections.length - 1)) {
          el.style.filter = 'blur(0px)';
          el.style.opacity = '1';
          el.style.transform = 'translate3d(0, 0, 0) scale(1)';
          return;
        }

        const rect = el.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;

        // Allow tall sections spanning across the center band to remain razor sharp
        const spansCenter = rect.top <= bottomSafe && rect.bottom >= topSafe && rect.height >= vh * 0.45;
        let outAmount = 0;
        let direction = 0; // -1 above viewport, +1 below viewport

        if (spansCenter) {
          if (rect.bottom < topSafe + vh * 0.14) {
            outAmount = Math.min(1, (topSafe + vh * 0.14 - rect.bottom) / fadeSpan);
            direction = -1;
          } else if (rect.top > bottomSafe - vh * 0.14) {
            outAmount = Math.min(1, (rect.top - (bottomSafe - vh * 0.14)) / fadeSpan);
            direction = 1;
          } else {
            outAmount = 0;
          }
        } else if (centerY < topSafe) {
          outAmount = Math.min(1, (topSafe - centerY) / fadeSpan);
          direction = -1;
        } else if (centerY > bottomSafe) {
          outAmount = Math.min(1, (centerY - bottomSafe) / fadeSpan);
          direction = 1;
        }

        // Smooth easing curve
        const eased = outAmount * outAmount * (3 - 2 * outAmount);
        const blurPx = (eased * 10.5).toFixed(2);
        const opacity = (1 - eased * 0.72).toFixed(3);
        const shiftY = (direction * eased * 18).toFixed(1);
        const scale = (1 - eased * 0.032).toFixed(3);

        el.style.filter = `blur(${blurPx}px)`;
        el.style.opacity = opacity;
        el.style.transform = `translate3d(0, ${shiftY}px, 0) scale(${scale})`;
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateBlur);
      }
    };

    // Run immediately with zero artificial stall
    updateBlur();

    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll, {passive: true});

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrollUnlocked]);

  return (
    <div
      dir="rtl"
      className="relative min-h-[100dvh] w-full bg-[#6D0F24] text-[#D4AF37] overflow-x-clip"
    >
      {/* Background wedding audio (song.mp3 placed alongside index.html) */}
      <audio
        ref={audioRef}
        src={WEDDING.audioSrc}
        loop
        preload="auto"
        playsInline
      />

      {/* Luxury handmade burgundy paper canvas fixed seamlessly behind all content */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[#6D0F24]" />
        <div className="absolute inset-0 paper-texture-layer" />
        <div className="absolute inset-0 paper-vignette" />
      </div>

      {/* Delicate floating gold rose petals (smoothly pre-ready without mount hitch) */}
      <GoldPetals active={scrollUnlocked} />

      {/* Subtle atmospheric top & bottom scroll blur edges */}
      {scrollUnlocked && (
        <>
          <div
            aria-hidden="true"
            className="fixed top-0 inset-x-0 h-10 sm:h-12 z-30 pointer-events-none scroll-edge-blur-top"
          />
          <div
            aria-hidden="true"
            className="fixed bottom-0 inset-x-0 h-10 sm:h-12 z-30 pointer-events-none scroll-edge-blur-bottom"
          />
        </>
      )}

      {/* Small fixed mute/unmute control */}
      <AudioToggle isMuted={isMuted} onToggle={handleToggleAudio} />

      {/* Sealed 3D burgundy envelope intro screen */}
      {!envelopeGone && (
        <EnvelopeIntro
          onStartAudio={handleStartAudio}
          onUnlock={() => setScrollUnlocked(true)}
          onOpened={() => setEnvelopeGone(true)}
        />
      )}

      {/* Subtle architectural corner filigree framing the whole invitation */}
      <div className="fixed inset-3 sm:inset-5 z-[5] pointer-events-none opacity-45">
        <CornerFiligree className="absolute top-0 right-0 w-12 h-12 sm:w-16 sm:h-16" />
        <CornerFiligree className="absolute top-0 left-0 w-12 h-12 sm:w-16 sm:h-16 -scale-x-100" />
        <CornerFiligree className="absolute bottom-0 right-0 w-12 h-12 sm:w-16 sm:h-16 -scale-y-100" />
        <CornerFiligree className="absolute bottom-0 left-0 w-12 h-12 sm:w-16 sm:h-16 -scale-x-100 -scale-y-100" />
      </div>

      {/* Main Invitation Content */}
      <main
        ref={mainRef}
        className="relative z-20 mx-auto w-full max-w-2xl px-6 sm:px-10"
      >
        {/* 1. Hero: خالد & مريم */}
        <section className="scroll-focus min-h-[86dvh] flex flex-col items-center justify-center text-center pt-16 pb-10">
          <p className="font-amiri text-base sm:text-lg glass-text tracking-wide mb-4">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>

          <h1 className="font-ruqaa text-[clamp(3.6rem,15vw,6.2rem)] leading-[1.32] gold-foil-text py-2 px-2 select-none">
            {WEDDING.coupleTitle}
          </h1>

          <div className="mt-3 w-full">
            <SectionDivider />
          </div>

          <p className="mt-5 font-amiri text-lg sm:text-xl glass-text">
            نتشرف بدعوتكم لحضور حفل زفافنا
          </p>

          {!botanicalFailed && (
            <div className="mt-5 w-full max-w-[360px] sm:max-w-[430px] overflow-hidden botanical-mask">
              <div className="relative bg-[#6D0F24]">
                <img
                  src={BOTANICAL_IMG}
                  alt="زخرفة ورد ذهبي"
                  referrerPolicy="no-referrer"
                  onError={() => setBotanicalFailed(true)}
                  className="relative -mt-[22%] w-full h-auto botanical-blend opacity-95 select-none pointer-events-none"
                />
              </div>
            </div>
          )}
        </section>

        {/* Quranic Verse (right before the photos) */}
        <section className="scroll-focus py-10 sm:py-14 text-center">
          <div className="glass-panel rounded-3xl py-11 px-6 sm:px-11 overflow-hidden">
            <CornerFiligree className="absolute top-2.5 right-2.5 w-8 h-8 opacity-80 pointer-events-none" />
            <CornerFiligree className="absolute top-2.5 left-2.5 w-8 h-8 -scale-x-100 opacity-80 pointer-events-none" />
            <CornerFiligree className="absolute bottom-2.5 right-2.5 w-8 h-8 -scale-y-100 opacity-80 pointer-events-none" />
            <CornerFiligree className="absolute bottom-2.5 left-2.5 w-8 h-8 -scale-x-100 -scale-y-100 opacity-80 pointer-events-none" />

            <blockquote className="relative z-10 font-amiri text-2xl sm:text-[1.78rem] glass-text leading-[2.05] text-balance">
              «{WEDDING.verse}»
            </blockquote>
            <cite className="relative z-10 block not-italic mt-5 font-amiri text-base sm:text-lg text-[#EED58B]">
              {WEDDING.verseSource}
            </cite>
          </div>
        </section>

        <SectionDivider className="scroll-focus my-3" />

        {/* Childhood to Adult Polaroid Photos */}
        <section className="scroll-focus py-10 sm:py-14 text-center">
          <ChildhoodSection />
        </section>

        <SectionDivider className="scroll-focus my-3" />

        {/* 2. Date & Cairo Countdown + Calendar + Add to Calendar */}
        <section
          id="date-countdown"
          className="scroll-focus py-12 sm:py-16 text-center scroll-mt-8"
        >
          <div className="glass-panel rounded-3xl py-10 px-5 sm:px-9 overflow-hidden flex flex-col items-center gap-8">
            <div className="w-full flex flex-col items-center">
              <p className="font-amiri text-base text-[#EED58B] mb-3 tracking-wide">
                موعد الفرح
              </p>
              <CountdownSection />
            </div>
            <WeddingCalendar />
          </div>
        </section>

        <SectionDivider className="scroll-focus my-3" />

        {/* Wedding Timeline (under calendar) */}
        <section className="scroll-focus py-12 sm:py-16 text-center">
          <WeddingTimeline />
        </section>

        <SectionDivider className="scroll-focus my-3" />

        {/* 4. Du'a */}
        <section className="scroll-focus py-8 sm:py-12 text-center">
          <div className="glass-panel rounded-3xl py-9 px-6 sm:px-10 overflow-hidden">
            <p className="relative z-10 font-amiri text-2xl sm:text-3xl glass-text leading-[1.85] text-balance max-w-lg mx-auto">
              {WEDDING.dua}
            </p>
          </div>
        </section>

        <SectionDivider className="scroll-focus my-3" />

        {/* Dress Code */}
        <section className="scroll-focus py-12 sm:py-16 text-center">
          <DressCodeSection />
        </section>

        <SectionDivider className="scroll-focus my-3" />

        {/* 6. Venue, Embedded Map & Location Button */}
        <section className="scroll-focus py-12 sm:py-16 text-center flex flex-col items-center">
          <div className="glass-panel rounded-3xl py-10 px-5 sm:px-9 w-full flex flex-col items-center overflow-hidden">
            <p className="font-amiri text-base text-[#EED58B] mb-3">
              مكان الحفل
            </p>
            <h2 className="font-ruqaa text-4xl sm:text-5xl gold-foil-text leading-normal">
              {WEDDING.venueName}
            </h2>
            <p className="mt-2 font-amiri text-xl glass-text">
              {WEDDING.venueCity}
            </p>

            {/* Framed Map */}
            <div className="mt-8 w-full max-w-[520px] rounded-2xl overflow-hidden border border-[#F0D88A]/45 bg-[#4A0817]/60 shadow-[0_18px_48px_rgba(24,2,7,0.5)]">
              {!mapFailed ? (
                <div className="relative w-full aspect-[4/3] sm:aspect-[16/10]">
                  <iframe
                    title={`خريطة ${WEDDING.venueName} - ${WEDDING.venueCity}`}
                    src={WEDDING.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    onError={() => setMapFailed(true)}
                    className="absolute inset-0 w-full h-full border-0"
                    style={{
                      filter: 'sepia(18%) contrast(1.04) brightness(0.95)',
                    }}
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="py-12 px-6 flex flex-col items-center justify-center gap-3 glass-text">
                  <MapPin className="w-8 h-8" strokeWidth={1.5} />
                  <p className="font-amiri text-lg">
                    {WEDDING.venueName} — {WEDDING.venueCity}
                  </p>
                </div>
              )}
            </div>

            <a
              href={WEDDING.mapShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center justify-center gap-2.5 min-h-[48px] px-8 py-3 rounded-full glass-btn glass-text font-amiri text-lg transition-all duration-200 active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3DFA0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#6D0F24]"
            >
              <MapPin className="w-5 h-5 shrink-0" strokeWidth={1.75} />
              <span>افتح اللوكيشن</span>
            </a>
          </div>
        </section>

        <SectionDivider className="scroll-focus my-3" />

        {/* 7. Interactive RSVP */}
        <section className="scroll-focus py-12 sm:py-16 text-center">
          <RsvpSection />
        </section>

        {/* 8. Closing Message */}
        <footer className="scroll-focus pt-8 pb-20 sm:pb-24 text-center flex flex-col items-center">
          <SectionDivider className="mb-10" />

          <div className="glass-panel rounded-3xl py-10 px-6 sm:px-10 w-full overflow-hidden">
            <p className="relative z-10 font-amiri text-xl sm:text-2xl glass-text leading-[1.9] text-balance max-w-md mx-auto">
              {WEDDING.closingMessage}
            </p>

            <p className="relative z-10 mt-6 font-ruqaa text-4xl sm:text-5xl gold-foil-text leading-[1.38] py-1">
              {WEDDING.coupleSignature}
            </p>
          </div>

          {!botanicalFailed && (
            <div className="mt-6 w-full max-w-[300px] sm:max-w-[360px] overflow-hidden botanical-mask rotate-180 opacity-90">
              <div className="relative bg-[#6D0F24]">
                <img
                  src={BOTANICAL_IMG}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  onError={() => setBotanicalFailed(true)}
                  className="relative -mt-[22%] w-full h-auto botanical-blend select-none pointer-events-none"
                />
              </div>
            </div>
          )}
        </footer>
      </main>
    </div>
  );
}
