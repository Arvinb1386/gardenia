import { useEffect, useRef } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import { computeParallaxOffset } from '../utils/motionMath';
import { SparkleBurstLines, StarburstIcon } from './BotanicalMarks';
import {
  DrawFlourish,
  SpinPetalMark,
  WordReveal,
  useSectionInView,
} from './MotionPrimitives';

interface SnapIdentifySectionProps {
  locale: Locale;
  onOpenSnap: () => void;
  onOpenFinder: () => void;
}

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

export function SnapIdentifySection({
  locale,
  onOpenSnap,
  onOpenFinder,
}: SnapIdentifySectionProps) {
  const { ref, inView } = useSectionInView(0.18);
  const portraitParallaxRef = useRef<HTMLDivElement | null>(null);
  const t = TRANSLATIONS[locale];
  const isRtl = locale === 'fa';

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const el = portraitParallaxRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const shift = computeParallaxOffset(rect.top, window.innerHeight, 14);
        el.style.transform = `translate3d(0, ${shift}px, 0)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={ref}
      id="snap-identify"
      className="relative bg-gardenia-orange-lines text-white overflow-x-clip py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* START COLUMN: Woman Portrait rises from bottom + Sparkle strokes + Expanding Happy Customers Pill */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-start">
            <div
              ref={portraitParallaxRef}
              className="relative w-full max-w-[520px] will-change-transform"
            >
              {/* Delicate hand-drawn 3-stroke sparkle pops in after portrait arrives */}
              <div
                style={{
                  transitionDelay: '820ms',
                  transitionTimingFunction: EASE,
                }}
                className={`pointer-events-none absolute start-[10%] top-[13%] z-10 rtl:-scale-x-100 transition-[transform,opacity] duration-500 ${
                  inView
                    ? 'opacity-100 scale-100 rotate-0'
                    : 'opacity-0 scale-50 -rotate-12'
                }`}
              >
                <SparkleBurstLines className="w-8 h-8 text-white/95" />
              </div>

              {/* Portrait rises smoothly upward with curtain reveal */}
              <div
                style={{
                  clipPath: inView
                    ? 'inset(0% 0% 0% 0%)'
                    : 'inset(100% 0% 0% 0%)',
                  transform: inView ? 'translateY(0px)' : 'translateY(56px)',
                  transition: `clip-path 920ms ${EASE} 120ms, transform 920ms ${EASE} 120ms`,
                }}
              >
                <img
                  src="./assets/gardenia/snap-woman.png"
                  alt={
                    isRtl
                      ? 'مشتری خرسند گاردنیا با دسته‌گل لاله زرد'
                      : 'Happy customer holding fresh yellow tulips in front of a soft sage studio backdrop'
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block select-none"
                />
              </div>

              {/* Floating Our Happy Customers White Pill expands outward from compact circle */}
              <div
                style={{
                  clipPath: inView
                    ? 'inset(0% 0% 0% 0% round 9999px)'
                    : isRtl
                      ? 'inset(0% 0% 0% 78% round 9999px)'
                      : 'inset(0% 78% 0% 0% round 9999px)',
                  transition: `clip-path 860ms ${EASE} 880ms, opacity 360ms ease 820ms`,
                }}
                className={`relative sm:absolute ${
                  isRtl ? 'sm:right-[36%]' : 'sm:left-[36%]'
                } sm:bottom-[6%] mt-4 sm:mt-0 z-20 inline-flex items-center gap-4 bg-white text-[#172214] rounded-full ps-2.5 pe-8 py-2.5 shadow-[0_14px_34px_rgba(23,34,20,0.14)] max-w-full sm:max-w-none sm:w-max ${
                  inView ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src="./assets/gardenia/customer-avatars.png"
                  alt={
                    isRtl
                      ? 'تصویر سه مشتری راضی گاردنیا'
                      : 'Three smiling Gardenia customers'
                  }
                  referrerPolicy="no-referrer"
                  style={{
                    transitionDelay: '1080ms',
                    transitionTimingFunction: EASE,
                  }}
                  className={`h-[52px] w-auto object-contain shrink-0 transition-[transform,opacity] duration-500 ${
                    inView ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                  }`}
                />
                <div
                  style={{
                    transitionDelay: '1160ms',
                    transitionTimingFunction: EASE,
                  }}
                  className={`min-w-0 transition-[transform,opacity] duration-500 ${
                    inView
                      ? 'opacity-100 translate-x-0'
                      : isRtl
                        ? 'opacity-0 translate-x-3'
                        : 'opacity-0 -translate-x-3'
                  }`}
                >
                  <p className="text-[16px] sm:text-[17px] font-bold leading-tight text-[#172214] whitespace-nowrap">
                    {t.snap.happyCustomers}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-[12px] text-[#454545] tabular-nums whitespace-nowrap">
                    <Star
                      className="w-3.5 h-3.5 fill-[#172214] text-[#172214] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-semibold text-[#172214]">
                      {t.snap.rating}
                    </span>
                    <span className="text-[#6d6d6d]">{t.snap.reviews}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* END COLUMN: Word-by-word Headline + Paragraph + Action Circles + Flourish + Spinning Mark */}
          <div className="lg:col-span-6 relative lg:ps-6 pb-8 lg:pb-16">
            <WordReveal
              as="h2"
              active={inView}
              baseDelayMs={160}
              wordStaggerMs={95}
              lines={t.snap.headlineLines}
              className={`font-display font-black text-white text-balance ${
                isRtl
                  ? 'text-[42px] sm:text-[54px] lg:text-[64px] leading-[1.24]'
                  : 'text-[46px] sm:text-[58px] lg:text-[68px] leading-[1.03] tracking-[-0.02em]'
              }`}
            />

            <p
              style={{
                transitionDelay: '560ms',
                transitionTimingFunction: EASE,
              }}
              className={`mt-7 text-[16px] leading-[1.75] text-white/88 max-w-[500px] transition-[opacity,transform] duration-700 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              {t.snap.body}
            </p>

            {/* White Arrow Circle pops in first, Starburst slides smoothly out */}
            <div className="mt-10 flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenSnap}
                aria-label={t.snap.openSnapAria}
                style={{
                  transitionDelay: '860ms',
                  transitionTimingFunction: EASE,
                }}
                className={`w-[62px] h-[62px] rounded-full border border-white/85 bg-transparent text-white flex items-center justify-center transition-[transform,opacity,background-color] duration-600 hover:scale-105 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer ${
                  inView
                    ? 'opacity-100 translate-x-0 scale-100'
                    : isRtl
                      ? 'opacity-0 -translate-x-12 scale-75'
                      : 'opacity-0 translate-x-12 scale-75'
                }`}
              >
                <StarburstIcon className="w-7 h-7" />
              </button>
              <button
                type="button"
                onClick={onOpenFinder}
                aria-label={t.snap.launchFinderAria}
                style={{
                  transitionDelay: '700ms',
                  transitionTimingFunction: EASE,
                }}
                className={`w-[62px] h-[62px] rounded-full bg-white text-[#172214] flex items-center justify-center shadow-sm transition-[transform,opacity] duration-500 hover:scale-105 hover:bg-[#f7f7f5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer ${
                  inView ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                }`}
              >
                <ArrowUpRight
                  className="w-6 h-6 rtl:-scale-x-100"
                  strokeWidth={2.1}
                />
              </button>
            </div>

            {/* Bottom-end Hand-Drawn Flourish + Spinning White 4-Petal Mark */}
            <div className="pointer-events-none hidden sm:flex flex-col items-end gap-4 absolute end-0 -bottom-6 lg:-bottom-12">
              <DrawFlourish
                active={inView}
                delayMs={900}
                className="w-[140px] h-[84px] text-white/42 -me-2 rtl:-scale-x-100"
              />
              <SpinPetalMark
                active={inView}
                delayMs={540}
                className="w-10 h-10 text-white"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
