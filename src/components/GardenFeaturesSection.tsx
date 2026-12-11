import { ArrowUpRight } from 'lucide-react';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import { BotanicalLineCrest, StarburstIcon } from './BotanicalMarks';
import { SpinPetalMark, WordReveal, useSectionInView } from './MotionPrimitives';

interface GardenFeaturesSectionProps {
  locale: Locale;
  onOpenDesigner: () => void;
  onOpenIdeas: () => void;
  onOpenFinder: () => void;
}

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

export function GardenFeaturesSection({
  locale,
  onOpenDesigner,
  onOpenIdeas,
  onOpenFinder,
}: GardenFeaturesSectionProps) {
  const { ref, inView } = useSectionInView(0.18);
  const t = TRANSLATIONS[locale];
  const isRtl = locale === 'fa';

  return (
    <section
      ref={ref}
      id="garden-features"
      className="bg-[#eeeeee] text-[#172214] py-20 lg:py-24 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        {/* Section Header Row */}
        <div className="flex items-start justify-between gap-6 mb-14 lg:mb-16">
          <WordReveal
            as="h2"
            active={inView}
            baseDelayMs={60}
            wordStaggerMs={95}
            lines={t.features.headlineLines}
            className={`font-display font-black text-[#172214] max-w-[740px] ${
              isRtl
                ? 'text-[42px] sm:text-[54px] lg:text-[62px] leading-[1.24]'
                : 'text-[44px] sm:text-[58px] lg:text-[68px] leading-[1.03] tracking-[-0.02em]'
            }`}
          />

          <div className="mt-3 shrink-0">
            <SpinPetalMark
              active={inView}
              delayMs={260}
              className="w-11 h-11 lg:w-12 lg:h-12 text-[#172214]"
            />
          </div>
        </div>

        {/* 3-Card Row: Signature Sage Curtain Rise -> White Upward Wipe leaving 22px sage top bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Design your garden */}
          <article
            style={{
              clipPath: inView ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
              transform: inView ? 'translateY(0px)' : 'translateY(36px)',
              transition: `clip-path 780ms ${EASE} 180ms, transform 780ms ${EASE} 180ms`,
            }}
            className="relative bg-[#969a7c] min-h-[395px] lg:min-h-[420px] group overflow-hidden"
          >
            {/* White interior wipes smoothly upward from bottom, leaving the exact 22px sage top bar */}
            <div
              style={{
                transform: inView ? 'translateY(0%)' : 'translateY(100%)',
                transition: `transform 760ms ${EASE} 580ms`,
              }}
              className="absolute inset-x-0 bottom-0 top-[22px] bg-white will-change-transform"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col justify-between h-full pt-[22px]">
              <div className="px-8 pt-10">
                <WordReveal
                  as="h3"
                  active={inView}
                  baseDelayMs={900}
                  wordStaggerMs={80}
                  lines={t.features.card1TitleLines}
                  className={`font-bold text-[#172214] ${
                    isRtl
                      ? 'text-[28px] lg:text-[31px] leading-[1.3]'
                      : 'text-[31px] lg:text-[34px] leading-[1.14] tracking-[-0.02em]'
                  }`}
                />
                <p
                  style={{
                    transitionDelay: '1120ms',
                    transitionTimingFunction: EASE,
                  }}
                  className={`mt-6 text-[15px] leading-[1.6] text-[#6d6d6d] max-w-[270px] transition-[opacity,transform] duration-600 ${
                    inView
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-3'
                  }`}
                >
                  {t.features.card1Body}
                </p>
              </div>

              <div className="px-7 pb-7 pt-8 flex justify-end">
                <button
                  type="button"
                  onClick={onOpenDesigner}
                  aria-label={t.features.card1Aria}
                  className="relative flex items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#172214] rounded-full"
                >
                  {/* Start dark foliage rounded vertical pill slides out */}
                  <span
                    style={{
                      transitionDelay: '1240ms',
                      transitionTimingFunction: EASE,
                    }}
                    className={`w-[74px] h-[94px] rounded-full overflow-hidden block shadow-sm -me-6 transition-[transform,opacity] duration-600 group-hover:-translate-x-1 rtl:group-hover:translate-x-1 ${
                      inView
                        ? 'opacity-100 translate-x-0'
                        : isRtl
                          ? 'opacity-0 -translate-x-8'
                          : 'opacity-0 translate-x-8'
                    }`}
                  >
                    <img
                      src="./assets/gardenia/hero-leaves.jpg"
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </span>
                  {/* End deep forest green pill pops in first */}
                  <span
                    style={{
                      transitionDelay: '1120ms',
                      transitionTimingFunction: EASE,
                    }}
                    className={`relative z-10 w-[74px] h-[94px] rounded-full bg-[#172214] flex items-center justify-center shadow-sm transition-[transform,opacity] duration-500 group-hover:scale-105 ${
                      inView ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
                    }`}
                  >
                    <BotanicalLineCrest className="w-11 h-11 text-white/90" />
                  </span>
                </button>
              </div>
            </div>
          </article>

          {/* Card 2: Get garden design ideas */}
          <article
            style={{
              clipPath: inView ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
              transform: inView ? 'translateY(0px)' : 'translateY(36px)',
              transition: `clip-path 780ms ${EASE} 300ms, transform 780ms ${EASE} 300ms`,
            }}
            className="relative bg-[#969a7c] min-h-[395px] lg:min-h-[420px] group overflow-hidden"
          >
            {/* White interior wipes smoothly upward from bottom, leaving 22px sage top bar */}
            <div
              style={{
                transform: inView ? 'translateY(0%)' : 'translateY(100%)',
                transition: `transform 760ms ${EASE} 700ms`,
              }}
              className="absolute inset-x-0 bottom-0 top-[22px] bg-white will-change-transform"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col justify-between h-full pt-[22px]">
              <div className="px-8 pt-10">
                <WordReveal
                  as="h3"
                  active={inView}
                  baseDelayMs={1020}
                  wordStaggerMs={80}
                  lines={t.features.card2TitleLines}
                  className={`font-bold text-[#172214] ${
                    isRtl
                      ? 'text-[28px] lg:text-[31px] leading-[1.3]'
                      : 'text-[31px] lg:text-[34px] leading-[1.14] tracking-[-0.02em]'
                  }`}
                />
                <p
                  style={{
                    transitionDelay: '1240ms',
                    transitionTimingFunction: EASE,
                  }}
                  className={`mt-6 text-[15px] leading-[1.6] text-[#6d6d6d] max-w-[270px] transition-[opacity,transform] duration-600 ${
                    inView
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-3'
                  }`}
                >
                  {t.features.card2Body}
                </p>
              </div>

              <div className="px-7 pb-8 pt-8 flex items-center justify-end gap-1.5">
                <button
                  type="button"
                  onClick={onOpenIdeas}
                  aria-label={t.features.card2HighlightAria}
                  style={{
                    transitionDelay: '1320ms',
                    transitionTimingFunction: EASE,
                  }}
                  className={`w-[58px] h-[58px] rounded-full border border-[#172214]/75 bg-white text-[#172214] flex items-center justify-center transition-[transform,opacity,background-color] duration-600 hover:bg-[#eeeeee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172214] cursor-pointer ${
                    inView
                      ? 'opacity-100 translate-x-0 scale-100'
                      : isRtl
                        ? 'opacity-0 -translate-x-10 scale-75'
                        : 'opacity-0 translate-x-10 scale-75'
                  }`}
                >
                  <StarburstIcon className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={onOpenIdeas}
                  aria-label={t.features.card2IdeasAria}
                  style={{
                    transitionDelay: '1180ms',
                    transitionTimingFunction: EASE,
                  }}
                  className={`w-[58px] h-[58px] rounded-full bg-[#172214] text-white flex items-center justify-center transition-[transform,opacity,background-color] duration-500 group-hover:scale-105 hover:bg-[#23331f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172214] cursor-pointer ${
                    inView ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                  }`}
                >
                  <ArrowUpRight
                    className="w-5 h-5 rtl:-scale-x-100"
                    strokeWidth={2}
                  />
                </button>
              </div>
            </div>
          </article>

          {/* Card 3: Find the plants that work for you (Solid Sage Green Card) */}
          <article
            style={{
              clipPath: inView ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
              transform: inView ? 'translateY(0px)' : 'translateY(36px)',
              transition: `clip-path 780ms ${EASE} 420ms, transform 780ms ${EASE} 420ms`,
            }}
            className="bg-gardenia-sage-lines flex flex-col justify-between min-h-[395px] lg:min-h-[420px] px-8 pt-16 pb-16"
          >
            <WordReveal
              as="h3"
              active={inView}
              baseDelayMs={960}
              wordStaggerMs={75}
              lines={t.features.card3TitleLines}
              className={`font-bold text-white max-w-[280px] ${
                isRtl
                  ? 'text-[28px] lg:text-[31px] leading-[1.32]'
                  : 'text-[31px] lg:text-[34px] leading-[1.15] tracking-[-0.02em]'
              }`}
            />

            <div className="pt-10 flex justify-center">
              {/* Learn More white button expands horizontally from compact center circle */}
              <button
                type="button"
                onClick={onOpenFinder}
                style={{
                  clipPath: inView
                    ? 'inset(0% 0% 0% 0% round 9999px)'
                    : 'inset(0% 38% 0% 38% round 9999px)',
                  transition: `clip-path 760ms ${EASE} 1180ms, opacity 350ms ease 1120ms, transform 200ms ease`,
                }}
                className={`inline-flex items-center gap-2.5 px-9 py-4 rounded-full bg-white text-[#172214] text-[15px] font-semibold shadow-sm hover:scale-105 hover:bg-[#f7f7f5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white whitespace-nowrap shrink-0 cursor-pointer ${
                  inView ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <span>{t.features.learnMore}</span>
                <ArrowUpRight
                  className="w-4 h-4 rtl:-scale-x-100"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
