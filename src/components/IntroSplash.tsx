import { useEffect, useState } from 'react';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import { CharReveal } from './MotionPrimitives';

export type IntroPhase = 'reveal' | 'glide' | 'done';

interface IntroSplashProps {
  phase: IntroPhase;
  locale: Locale;
}

export function IntroSplash({ phase, locale }: IntroSplashProps) {
  const [charsActive, setCharsActive] = useState(false);
  const [targetTransform, setTargetTransform] = useState<string>(
    'translate3d(0px, 0px, 0px) scale(1)'
  );
  const t = TRANSLATIONS[locale];

  useEffect(() => {
    if (phase === 'done') return;
    const raf = window.requestAnimationFrame(() => setCharsActive(true));
    return () => window.cancelAnimationFrame(raf);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'glide') return;
    const navLogo = document.getElementById('navbar-brand-logo');
    if (navLogo) {
      const rect = navLogo.getBoundingClientRect();
      const targetCenterX = rect.left + rect.width / 2;
      const targetCenterY = rect.top + rect.height / 2;
      const dx = targetCenterX - window.innerWidth / 2;
      const dy = targetCenterY - window.innerHeight / 2;
      // Scale from 48px intro wordmark down to 24px navbar wordmark
      setTargetTransform(`translate3d(${dx}px, ${dy}px, 0px) scale(0.5)`);
    } else {
      const fallbackX = locale === 'fa' ? '38vw' : '-38vw';
      setTargetTransform(`translate3d(${fallbackX}, -42vh, 0px) scale(0.5)`);
    }
  }, [phase, locale]);

  if (phase === 'done') return null;

  const isGliding = phase === 'glide';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center"
    >
      {/* Sage backdrop dissolves away while the logo glides into the navbar */}
      <div
        className={`absolute inset-0 bg-[#969a7c] transition-opacity duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isGliding ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Centered brand wordmark that rises then glides to navbar */}
      <div
        style={{
          transform: isGliding
            ? targetTransform
            : 'translate3d(0px, 0px, 0px) scale(1)',
          transition: 'transform 720ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className={`relative z-10 text-[48px] font-bold text-white will-change-transform ${
          locale === 'fa' ? 'tracking-normal' : 'tracking-[-0.03em]'
        }`}
      >
        <CharReveal
          text={t.brand}
          active={charsActive}
          baseDelayMs={60}
          charStaggerMs={45}
          wholeWord={locale === 'fa'}
        />
      </div>
    </div>
  );
}
