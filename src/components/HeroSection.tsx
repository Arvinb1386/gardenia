import React, { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Globe, Play } from 'lucide-react';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import { computeParallaxOffset } from '../utils/motionMath';
import {
  CircularGetInTouchBadge,
  SoilLeafIcon,
  StarburstIcon,
} from './BotanicalMarks';
import { CountUp, DrawFlourish, WordReveal } from './MotionPrimitives';

interface HeroSectionProps {
  locale: Locale;
  onToggleLocale: () => void;
  ready: boolean;
  logoVisible: boolean;
  onOpenContact: () => void;
  onOpenTutorial: () => void;
  onOpenSnap: () => void;
  onScrollToSection: (sectionId: string) => void;
}

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

export function HeroSection({
  locale,
  onToggleLocale,
  ready,
  logoVisible,
  onOpenContact,
  onOpenTutorial,
  onOpenSnap,
  onScrollToSection,
}: HeroSectionProps) {
  const roseParallaxRef = useRef<HTMLDivElement | null>(null);
  const t = TRANSLATIONS[locale];
  const isRtl = locale === 'fa';

  const navLinks = [
    { key: 'plants', label: t.nav.plants, target: 'new-plants' },
    { key: 'products', label: t.nav.products, target: 'garden-features' },
    { key: 'community', label: t.nav.community, target: 'community' },
    { key: 'company', label: t.nav.company, target: 'snap-identify' },
    { key: 'aboutUs', label: t.nav.aboutUs, target: 'footer' },
  ];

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
        const el = roseParallaxRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const shift = computeParallaxOffset(rect.top, window.innerHeight, 16);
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
      id="hero"
      className="relative bg-gardenia-sage-lines text-white overflow-x-clip"
    >
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14 pt-8 pb-14 lg:pb-16">
        {/* Top Bar Contract: [Brand title] — [5 single-line nav links] — [Lang switcher + Contact us] */}
        <header className="flex items-center justify-between gap-4 lg:gap-8">
          <a
            id="navbar-brand-logo"
            href="#hero"
            className={`text-[24px] font-bold text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded transition-opacity duration-150 ${
              isRtl ? 'tracking-normal' : 'tracking-[-0.03em]'
            } ${logoVisible ? 'opacity-100' : 'opacity-0'}`}
          >
            {t.brand}
          </a>

          <nav
            aria-label={t.nav.ariaLabel}
            className="hidden md:flex items-center gap-6 lg:gap-10 text-[15px] font-normal text-white/90"
          >
            {navLinks.map((item, idx) => (
              <a
                key={item.key}
                href={`#${item.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  onScrollToSection(item.target);
                }}
                style={{
                  transitionDelay: `${160 + idx * 65}ms`,
                  transitionTimingFunction: EASE,
                }}
                className={`whitespace-nowrap shrink-0 transition-[opacity,transform] duration-500 hover:opacity-100 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white rounded ${
                  ready
                    ? 'opacity-85 translate-y-0'
                    : 'opacity-0 -translate-y-2'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right action zone: compact language toggle + Contact us morphing pill */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              data-testid="lang-toggle"
              onClick={onToggleLocale}
              aria-label={t.langSwitchAria}
              style={{
                transitionDelay: '340ms',
                transitionTimingFunction: EASE,
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border border-white/45 text-[13px] font-medium text-white/95 whitespace-nowrap shrink-0 hover:bg-white/15 hover:border-white/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white transition-[opacity,transform,background-color,border-color] duration-300 cursor-pointer ${
                ready ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1.5'
              }`}
            >
              <Globe className="w-3.5 h-3.5 opacity-85 shrink-0" aria-hidden="true" />
              <span>{t.langSwitchLabel}</span>
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              style={{
                clipPath: ready
                  ? 'inset(0% 0% 0% 0% round 9999px)'
                  : 'inset(0% 34% 0% 34% round 9999px)',
                transition: `clip-path 780ms ${EASE} 380ms, opacity 420ms ease 320ms, background-color 200ms ease, color 200ms ease`,
              }}
              className={`px-6 sm:px-7 py-3 rounded-full border border-white/80 text-[15px] font-medium text-white whitespace-nowrap shrink-0 hover:bg-white hover:text-[#172214] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer ${
                ready ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <span
                style={{
                  transitionDelay: '580ms',
                }}
                className={`inline-block transition-opacity duration-300 ${
                  ready ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {t.nav.contactUs}
              </span>
            </button>
          </div>
        </header>

        {/* Centered Display Serif Hero Headline (Word-by-word masked rise) + Stroke-drawn Flourish */}
        <div className="relative mt-10 lg:mt-12 text-center">
          <WordReveal
            as="h1"
            active={ready}
            baseDelayMs={160}
            wordStaggerMs={95}
            lines={t.hero.headlineLines}
            className={`font-display font-black text-white mx-auto max-w-[960px] text-balance ${
              isRtl
                ? 'text-[42px] sm:text-[58px] lg:text-[74px] leading-[1.34]'
                : 'text-[44px] sm:text-[62px] lg:text-[82px] leading-[1.03] tracking-[-0.02em]'
            }`}
          />

          {/* Hand-drawn flourish draws along its SVG stroke path */}
          <div className="hidden lg:block pointer-events-none absolute end-2 top-3 rtl:-scale-x-100">
            <DrawFlourish
              active={ready}
              delayMs={720}
              className="w-[148px] h-[88px] text-white/55"
            />
          </div>
        </div>

        {/* 3-Column Hero Editorial Composition */}
        <div className="relative mt-6 lg:mt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-end">
          {/* START COLUMN: Rotating Flower Badge + Copy + Dewy Leaves Soil Moisture Card */}
          <div className="lg:col-span-4 flex flex-col items-start">
            {/* Rotating Chrysanthemum Stamp scales & rotates in */}
            <div
              style={{
                transitionDelay: '640ms',
                transitionTimingFunction: EASE,
              }}
              className={`mb-5 lg:-mt-16 transition-[transform,opacity] duration-700 will-change-transform ${
                ready
                  ? 'opacity-100 scale-100 rotate-0'
                  : 'opacity-0 scale-50 -rotate-45'
              }`}
            >
              <CircularGetInTouchBadge
                onClick={onOpenContact}
                variant="sage"
                ringText={t.badge.ringText}
                ariaLabel={t.badge.ariaLabel}
              />
            </div>

            {/* Line-by-line fade rise */}
            <p
              style={{
                transitionDelay: '780ms',
                transitionTimingFunction: EASE,
              }}
              className={`text-[19px] leading-[1.45] font-medium text-white max-w-[240px] mb-5 transition-[transform,opacity] duration-700 ${
                ready ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {t.hero.browseLines.map((line, i) => (
                <React.Fragment key={line}>
                  {line}
                  {i < t.hero.browseLines.length - 1 ? <br /> : null}
                </React.Fragment>
              ))}
            </p>

            {/* Dewy Dark Green Leaves Card: upward curtain wipe + sliding Soil Moisture frosted bar */}
            <div
              style={{
                clipPath: ready ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
                transition: `clip-path 880ms ${EASE} 340ms`,
              }}
              className="relative w-full max-w-[356px] aspect-[390/317] overflow-hidden bg-[#1a2b14] shadow-sm group"
            >
              <img
                src="./assets/gardenia/hero-leaves.jpg"
                alt={
                  isRtl
                    ? 'برگ‌های سبز تیره و شبنم‌دار استوایی'
                    : 'Fresh dewy deep green tropical leaves'
                }
                referrerPolicy="no-referrer"
                style={{
                  transition: `transform 1000ms ${EASE} 340ms`,
                }}
                className={`w-full h-full object-cover group-hover:scale-105 ${
                  ready ? 'scale-100' : 'scale-115'
                }`}
              />

              {/* Frosted dark green Soil Moisture bar slides up from bottom */}
              <div
                style={{
                  transitionDelay: '760ms',
                  transitionTimingFunction: EASE,
                }}
                className={`absolute inset-x-0 bottom-0 bg-[#1d2b18]/78 backdrop-blur-md px-5 py-4 flex items-end justify-between gap-3 border-t border-white/10 transition-[transform,opacity] duration-700 ${
                  ready
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-full opacity-0'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    style={{
                      transitionDelay: '980ms',
                      transitionTimingFunction: EASE,
                    }}
                    className={`w-11 h-11 rounded-full bg-white/12 border border-white/28 flex items-center justify-center shrink-0 transition-[transform,opacity] duration-500 ${
                      ready ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
                    }`}
                  >
                    <SoilLeafIcon className="w-6 h-6 text-white/90" />
                  </div>
                  <div className="leading-snug">
                    <span className="block text-[13px] font-normal text-white/90">
                      {t.hero.soil}
                    </span>
                    <span className="block text-[13px] font-normal text-white/90">
                      {t.hero.moisture}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1.5">
                  <span
                    style={{
                      transitionDelay: '1040ms',
                    }}
                    className={`px-3 py-1 rounded-full bg-white/22 text-[11px] font-medium text-white/95 tabular-nums whitespace-nowrap transition-opacity duration-500 ${
                      ready ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {t.hero.moistureRange}
                  </span>
                  <span className="text-[27px] leading-none font-bold text-white tabular-nums tracking-tight">
                    <CountUp
                      target={25}
                      active={ready}
                      delayMs={900}
                      durationMs={1050}
                      suffix={isRtl ? '٪' : '%'}
                      locale={locale}
                    />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* CENTER COLUMN: Coral-Orange Rose rises from below with subtle scroll parallax */}
          <div className="lg:col-span-4 flex justify-center relative lg:-mt-8">
            <div
              ref={roseParallaxRef}
              className="relative w-full max-w-[375px] will-change-transform"
            >
              <div
                style={{
                  clipPath: ready
                    ? 'inset(0% 0% 0% 0%)'
                    : 'inset(100% 0% 0% 0%)',
                  transform: ready ? 'translateY(0px)' : 'translateY(44px)',
                  transition: `clip-path 950ms ${EASE} 260ms, transform 950ms ${EASE} 260ms`,
                }}
              >
                <img
                  src="./assets/gardenia/hero-rose.png"
                  alt={
                    isRtl
                      ? 'گل رز هلویی بر پس‌زمینه گرم مرجانی'
                      : 'Peach garden rose against a warm coral backdrop'
                  }
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block select-none"
                />
              </div>

              {/* Bottom-start circular action pair: white arrow pops in first, starburst slides out */}
              <div className="absolute start-[7%] bottom-[4.5%] flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onOpenSnap}
                  aria-label={t.hero.exploreHighlightsAria}
                  style={{
                    transitionDelay: '1040ms',
                    transitionTimingFunction: EASE,
                  }}
                  className={`w-12 h-12 rounded-full border border-white/85 bg-transparent text-white flex items-center justify-center transition-[transform,opacity,background-color] duration-600 hover:scale-105 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer ${
                    ready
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
                  onClick={() => onScrollToSection('garden-features')}
                  aria-label={t.hero.explorePlantsAria}
                  style={{
                    transitionDelay: '860ms',
                    transitionTimingFunction: EASE,
                  }}
                  className={`w-12 h-12 rounded-full bg-white text-[#172214] flex items-center justify-center shadow-sm transition-[transform,opacity] duration-500 hover:scale-105 hover:bg-[#f6f6f4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer ${
                    ready ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                  }`}
                >
                  <ArrowUpRight
                    className="w-5 h-5 rtl:-scale-x-100"
                    strokeWidth={2.1}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* END COLUMN: Sliced Rose Circles fan out + Watch Tutorial morph + Count-Up Stats */}
          <div className="lg:col-span-4 flex flex-col items-start lg:ps-5 pb-1 relative">
            {/* Sliced overlapping rose circles + Watch Tutorial frosted pill */}
            <div className="relative flex items-center mb-7">
              <div
                dir="ltr"
                className="relative flex items-center h-[146px] w-[248px]"
              >
                {/* Crescent Slice 1 fans out leftward */}
                <div
                  style={{
                    clipPath: 'inset(0 78% 0 0)',
                    transitionDelay: '780ms',
                    transitionTimingFunction: EASE,
                  }}
                  className={`absolute left-0 top-1/2 -translate-y-1/2 w-[112px] h-[112px] rounded-full overflow-hidden transition-[transform,opacity] duration-700 ${
                    ready
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 translate-x-16'
                  }`}
                  aria-hidden="true"
                >
                  <img
                    src="./assets/gardenia/hero-tutorial-rose.jpg"
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover scale-125"
                  />
                </div>

                {/* Crescent Slice 2 fans out leftward */}
                <div
                  style={{
                    clipPath: 'inset(0 52% 0 0)',
                    transitionDelay: '680ms',
                    transitionTimingFunction: EASE,
                  }}
                  className={`absolute left-[22px] top-1/2 -translate-y-1/2 w-[126px] h-[126px] rounded-full overflow-hidden transition-[transform,opacity] duration-700 ${
                    ready
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 translate-x-12'
                  }`}
                  aria-hidden="true"
                >
                  <img
                    src="./assets/gardenia/hero-tutorial-rose.jpg"
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover scale-115"
                  />
                </div>

                {/* Main Full Circle scales in first */}
                <div
                  style={{
                    transitionDelay: '520ms',
                    transitionTimingFunction: EASE,
                  }}
                  className={`absolute left-[88px] top-0 w-[146px] h-[146px] rounded-full overflow-hidden shadow-md transition-[transform,opacity] duration-700 ${
                    ready ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.35]'
                  }`}
                >
                  <img
                    src="./assets/gardenia/hero-tutorial-rose.jpg"
                    alt={
                      isRtl
                        ? 'پیش‌نمایش ویدیوی آموزش چیدمان گیاهان'
                        : 'Garden styling video tutorial preview'
                    }
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Watch Tutorial pill expands horizontally out of center */}
                <button
                  type="button"
                  dir={isRtl ? 'rtl' : 'ltr'}
                  onClick={onOpenTutorial}
                  style={{
                    clipPath: ready
                      ? 'inset(0% 0% 0% 0% round 9999px)'
                      : 'inset(0% 42% 0% 42% round 9999px)',
                    transition: `clip-path 720ms ${EASE} 920ms, opacity 350ms ease 860ms, transform 200ms ease`,
                  }}
                  className={`relative z-10 ml-[48px] inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#f5d5be]/85 backdrop-blur-md text-[#172214] text-[13px] font-semibold shadow-sm hover:scale-105 hover:bg-[#f8decb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0 cursor-pointer ${
                    ready ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  {t.hero.watchTutorial}
                </button>
              </div>
            </div>

            <p
              style={{
                transitionDelay: '840ms',
                transitionTimingFunction: EASE,
              }}
              className={`text-[19px] leading-[1.45] font-medium text-white max-w-[230px] mb-9 transition-[transform,opacity] duration-700 ${
                ready ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {t.hero.workspaceLines.map((line, i) => (
                <React.Fragment key={line}>
                  {line}
                  {i < t.hero.workspaceLines.length - 1 ? <br /> : null}
                </React.Fragment>
              ))}
            </p>

            {/* Count-Up Stats Row + Bottom-End Scroll Down Pill */}
            <div className="w-full flex items-end justify-between gap-4">
              <div
                style={{
                  transitionDelay: '920ms',
                  transitionTimingFunction: EASE,
                }}
                className={`flex items-start gap-8 sm:gap-11 transition-[transform,opacity] duration-700 ${
                  ready ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                <div>
                  <p className="text-[30px] sm:text-[32px] font-bold leading-none text-white tabular-nums tracking-tight">
                    <CountUp
                      target={250}
                      active={ready}
                      delayMs={940}
                      durationMs={1200}
                      suffix="+"
                      locale={locale}
                    />
                  </p>
                  <p className="mt-2 text-[12px] text-white/75 whitespace-nowrap">
                    {t.hero.merchantPartner}
                  </p>
                </div>

                <div>
                  <p className="text-[30px] sm:text-[32px] font-bold leading-none text-white tabular-nums tracking-tight">
                    <CountUp
                      target={10.2}
                      active={ready}
                      delayMs={1020}
                      durationMs={1250}
                      decimals={1}
                      suffix={t.hero.clientsSuffix}
                      locale={locale}
                    />
                  </p>
                  <p className="mt-2 text-[12px] text-white/75 whitespace-nowrap">
                    {t.hero.worldwideClients}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onScrollToSection('garden-features')}
                aria-label={t.hero.scrollDownAria}
                style={{
                  transitionDelay: '1120ms',
                  transitionTimingFunction: EASE,
                }}
                className={`w-[52px] h-[78px] rounded-full bg-white text-[#172214] flex items-center justify-center shadow-sm transition-[transform,opacity] duration-600 hover:translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white shrink-0 cursor-pointer ${
                  ready
                    ? 'opacity-100 scale-100 translate-y-0'
                    : 'opacity-0 scale-50 translate-y-6'
                }`}
              >
                <ArrowDown className="w-5 h-5" strokeWidth={1.9} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
