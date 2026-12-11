import React, { useEffect, useRef, useState } from 'react';
import { formatLocaleText, type Locale } from '../i18n/translations';
import { interpolateMetric } from '../utils/motionMath';
import { FourPetalMark } from './BotanicalMarks';

const EASE_OUT_EXPO = 'cubic-bezier(0.22, 1, 0.36, 1)';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useSectionInView(threshold = 0.16) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    if (inView) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [inView, threshold]);

  return { ref, inView };
}

interface WordRevealProps {
  lines: readonly string[];
  active: boolean;
  baseDelayMs?: number;
  wordStaggerMs?: number;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
}

export function WordReveal({
  lines,
  active,
  baseDelayMs = 0,
  wordStaggerMs = 95,
  className = '',
  as: Tag = 'h2',
}: WordRevealProps) {
  let wordIndex = 0;

  return (
    <Tag className={className}>
      {lines.map((line, lineIdx) => {
        const words = line.split(' ');
        return (
          <React.Fragment key={`${line}-${lineIdx}`}>
            {words.map((word, wIdx) => {
              const delay = baseDelayMs + wordIndex * wordStaggerMs;
              wordIndex += 1;
              return (
                <React.Fragment key={`${word}-${lineIdx}-${wIdx}`}>
                  <span className="inline-block overflow-hidden align-bottom py-[0.22em] -my-[0.22em]">
                    <span
                      style={{
                        transitionDelay: `${delay}ms`,
                        transitionTimingFunction: EASE_OUT_EXPO,
                      }}
                      className={`inline-block transition-[transform,opacity] duration-[780ms] will-change-transform ${
                        active
                          ? 'translate-y-0 opacity-100'
                          : 'translate-y-[112%] opacity-0'
                      }`}
                    >
                      {word}
                    </span>
                  </span>
                  {wIdx < words.length - 1 ? ' ' : null}
                </React.Fragment>
              );
            })}
            {lineIdx < lines.length - 1 ? <br /> : null}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}

interface CharRevealProps {
  text: string;
  active: boolean;
  baseDelayMs?: number;
  charStaggerMs?: number;
  wholeWord?: boolean;
  className?: string;
}

export function CharReveal({
  text,
  active,
  baseDelayMs = 0,
  charStaggerMs = 42,
  wholeWord = false,
  className = '',
}: CharRevealProps) {
  if (wholeWord) {
    return (
      <span
        className={`inline-flex overflow-hidden py-[0.14em] -my-[0.14em] ${className}`}
      >
        <span
          style={{
            transitionDelay: `${baseDelayMs}ms`,
            transitionTimingFunction: EASE_OUT_EXPO,
          }}
          className={`inline-block transition-[transform,opacity] duration-[680ms] will-change-transform ${
            active ? 'translate-y-0 opacity-100' : 'translate-y-[115%] opacity-0'
          }`}
        >
          {text}
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex overflow-hidden ${className}`}>
      {Array.from(text).map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          style={{
            transitionDelay: `${baseDelayMs + idx * charStaggerMs}ms`,
            transitionTimingFunction: EASE_OUT_EXPO,
          }}
          className={`inline-block transition-[transform,opacity] duration-[600ms] will-change-transform ${
            active ? 'translate-y-0 opacity-100' : 'translate-y-[115%] opacity-0'
          }`}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}

interface CountUpProps {
  target: number;
  active: boolean;
  delayMs?: number;
  durationMs?: number;
  decimals?: number;
  suffix?: string;
  locale?: Locale;
}

export function CountUp({
  target,
  active,
  delayMs = 0,
  durationMs = 1150,
  decimals = 0,
  suffix = '',
  locale = 'en',
}: CountUpProps) {
  const [display, setDisplay] = useState<string>(() =>
    prefersReducedMotion()
      ? interpolateMetric(target, 1, decimals)
      : interpolateMetric(target, 0, decimals)
  );

  useEffect(() => {
    if (!active) return;
    if (prefersReducedMotion()) {
      setDisplay(interpolateMetric(target, 1, decimals));
      return;
    }

    let rafId = 0;
    const timeoutId = window.setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / durationMs);
        setDisplay(interpolateMetric(target, progress, decimals));
        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        }
      };
      rafId = window.requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active, target, delayMs, durationMs, decimals]);

  return (
    <span dir="ltr" className="inline-block">
      {formatLocaleText(`${display}${suffix}`, locale)}
    </span>
  );
}

interface DrawFlourishProps {
  active: boolean;
  delayMs?: number;
  className?: string;
}

export function DrawFlourish({
  active,
  delayMs = 550,
  className = 'w-28 h-16 text-white/55',
}: DrawFlourishProps) {
  return (
    <svg
      viewBox="0 0 150 90"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path
        pathLength={100}
        d="M4 76C36 86 67 84 74 58C80 35 61 12 43 13C26 14 21 31 34 40C52 52 115 58 144 26"
        style={{
          strokeDasharray: 100,
          strokeDashoffset: active ? 0 : 100,
          transition: `stroke-dashoffset 1100ms ${EASE_OUT_EXPO} ${delayMs}ms, opacity 400ms ease ${delayMs}ms`,
          opacity: active ? 1 : 0,
        }}
      />
    </svg>
  );
}

interface SpinPetalMarkProps {
  active: boolean;
  delayMs?: number;
  className?: string;
}

export function SpinPetalMark({
  active,
  delayMs = 260,
  className = 'w-11 h-11 lg:w-12 lg:h-12 text-[#172214]',
}: SpinPetalMarkProps) {
  return (
    <div
      style={{
        transitionDelay: `${delayMs}ms`,
        transitionTimingFunction: EASE_OUT_EXPO,
      }}
      className={`transition-[transform,opacity] duration-[850ms] will-change-transform ${
        active
          ? 'opacity-100 scale-100 rotate-0'
          : 'opacity-0 scale-[0.2] -rotate-[135deg]'
      }`}
    >
      <FourPetalMark className={className} />
    </div>
  );
}
