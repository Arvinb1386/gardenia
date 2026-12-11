import React, { useState } from 'react';
import { ArrowRight, Check, Mail } from 'lucide-react';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import { validateEmail } from '../utils/gardenLogic';
import { CircularGetInTouchBadge } from './BotanicalMarks';
import { CharReveal, WordReveal, useSectionInView } from './MotionPrimitives';

interface CommunityFooterSectionProps {
  locale: Locale;
  subscribedEmail: string | null;
  onSubscribe: (email: string) => void;
  onOpenContact: () => void;
  onOpenFinder: () => void;
  onScrollToSection: (sectionId: string) => void;
}

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

export function CommunityFooterSection({
  locale,
  subscribedEmail,
  onSubscribe,
  onOpenContact,
  onOpenFinder,
  onScrollToSection,
}: CommunityFooterSectionProps) {
  const { ref: communityRef, inView: communityInView } = useSectionInView(0.2);
  const { ref: footerRef, inView: footerInView } = useSectionInView(0.15);
  const t = TRANSLATIONS[locale];
  const isRtl = locale === 'fa';

  const [emailInput, setEmailInput] = useState('');
  const [errorKey, setErrorKey] = useState<'empty' | 'invalid' | null>(null);

  const errorMessage =
    errorKey === 'empty'
      ? t.community.emptyEmailError
      : errorKey === 'invalid'
        ? t.community.invalidEmailError
        : null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = emailInput.trim();
    if (!trimmed) {
      setErrorKey('empty');
      return;
    }
    const result = validateEmail(trimmed);
    if (!result.valid) {
      setErrorKey('invalid');
      return;
    }
    setErrorKey(null);
    onSubscribe(trimmed);
    setEmailInput('');
  };

  return (
    <>
      {/* SECTION 5: Join the community! (#172214 deep forest green with subtle horizontal lines) */}
      <section
        ref={communityRef}
        id="community"
        className="bg-gardenia-forest-lines text-white py-20 lg:py-24 overflow-x-clip"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Start Headline: Word-by-word masked reveal */}
            <div className="lg:col-span-5">
              <WordReveal
                as="h2"
                active={communityInView}
                baseDelayMs={60}
                wordStaggerMs={110}
                lines={t.community.headlineLines}
                className={`font-display font-black text-white ${
                  isRtl
                    ? 'text-[44px] sm:text-[56px] lg:text-[66px] leading-[1.34]'
                    : 'text-[50px] sm:text-[64px] lg:text-[74px] leading-[1.03] tracking-[-0.02em]'
                }`}
              />
            </div>

            {/* End Newsletter Copy + Rotating Flower Badge + Expanding White Pill Email Form */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <p
                  style={{
                    transitionDelay: '300ms',
                    transitionTimingFunction: EASE,
                  }}
                  className={`text-[15px] leading-[1.7] text-white/85 max-w-[430px] transition-[opacity,transform] duration-700 ${
                    communityInView
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4'
                  }`}
                >
                  {t.community.description}
                </p>

                <div
                  style={{
                    transitionDelay: '480ms',
                    transitionTimingFunction: EASE,
                  }}
                  className={`shrink-0 self-start sm:self-center transition-[transform,opacity] duration-700 ${
                    communityInView
                      ? 'opacity-100 scale-100 rotate-0'
                      : 'opacity-0 scale-50 -rotate-45'
                  }`}
                >
                  <CircularGetInTouchBadge
                    onClick={onOpenContact}
                    variant="dark"
                    size="lg"
                    ringText={t.badge.ringText}
                    ariaLabel={t.badge.ariaLabel}
                  />
                </div>
              </div>

              <div>
                {/* Iconic video pill morph: expands outward from the arrow circle */}
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  style={{
                    clipPath: communityInView
                      ? 'inset(0% 0% 0% 0% round 9999px)'
                      : isRtl
                        ? 'inset(0% 82% 0% 0% round 9999px)'
                        : 'inset(0% 0% 0% 82% round 9999px)',
                    transition: `clip-path 880ms ${EASE} 440ms, opacity 340ms ease 380ms`,
                  }}
                  className={`w-full max-w-[560px] rounded-full bg-white p-1.5 ps-6 flex items-center justify-between gap-3 shadow-sm focus-within:ring-2 focus-within:ring-[#c5caa0] ${
                    communityInView ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <label htmlFor="community-email" className="sr-only">
                    {t.community.emailLabel}
                  </label>
                  <div
                    style={{
                      transitionDelay: '780ms',
                    }}
                    className={`flex items-center gap-3 flex-1 min-w-0 transition-opacity duration-500 ${
                      communityInView ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <Mail
                      className="w-5 h-5 text-[#172214]/70 shrink-0"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    <input
                      id="community-email"
                      type="email"
                      value={emailInput}
                      onChange={(e) => {
                        setEmailInput(e.target.value);
                        if (errorKey) setErrorKey(null);
                      }}
                      placeholder={t.community.emailPlaceholder}
                      autoComplete="email"
                      aria-invalid={errorMessage ? 'true' : 'false'}
                      aria-describedby={
                        errorMessage ? 'community-email-error' : undefined
                      }
                      className="w-full bg-transparent text-[15px] text-[#172214] placeholder:text-[#8c8c8c] focus:outline-none py-2.5 text-start"
                    />
                  </div>

                  <button
                    type="submit"
                    aria-label={t.community.submitAria}
                    className="h-[54px] w-[86px] rounded-full bg-[#172214] text-white flex items-center justify-center shrink-0 transition-colors duration-200 hover:bg-[#273822] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172214] cursor-pointer"
                  >
                    <ArrowRight
                      className="w-5 h-5 rtl:rotate-180"
                      strokeWidth={1.9}
                    />
                  </button>
                </form>

                {errorMessage && (
                  <p
                    id="community-email-error"
                    role="alert"
                    className="mt-3 text-[13px] text-[#fb9d5a] ps-4"
                  >
                    {errorMessage}
                  </p>
                )}

                {subscribedEmail && !errorMessage && (
                  <p
                    role="status"
                    className="mt-3 inline-flex items-center gap-2 text-[13px] text-[#c5caa0] ps-4"
                  >
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      {t.community.subscribedPrefix}{' '}
                      <strong dir="ltr" className="inline-block">
                        {subscribedEmail}
                      </strong>{' '}
                      {t.community.subscribedSuffix}
                    </span>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Clean White Footer with Brand Reveal & Cascading Columns */}
      <footer
        ref={footerRef}
        id="footer"
        className="bg-white text-[#172214] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-10">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <a
                href="#hero"
                onClick={(e) => {
                  e.preventDefault();
                  onScrollToSection('hero');
                }}
                className={`text-[22px] font-bold text-[#172214] inline-block ${
                  isRtl ? 'tracking-normal' : 'tracking-[-0.03em]'
                }`}
              >
                <CharReveal
                  text={t.brand}
                  active={footerInView}
                  baseDelayMs={60}
                  charStaggerMs={38}
                  wholeWord={isRtl}
                />
              </a>
              <p
                style={{
                  transitionDelay: '280ms',
                  transitionTimingFunction: EASE,
                }}
                className={`mt-5 text-[15px] leading-[1.7] text-[#777777] max-w-[350px] transition-[opacity,transform] duration-700 ${
                  footerInView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-3'
                }`}
              >
                {t.footer.tagline}
              </p>
            </div>

            {/* 3 Footer Link Columns cascading */}
            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div
                style={{
                  transitionDelay: '220ms',
                  transitionTimingFunction: EASE,
                }}
                className={`transition-[opacity,transform] duration-600 ${
                  footerInView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4'
                }`}
              >
                <h3 className="text-[16px] font-bold text-[#172214] mb-5">
                  {t.footer.menuHeading}
                </h3>
                <ul className="space-y-3.5 text-[15px] text-[#888888]">
                  <li>
                    <a
                      href="#new-plants"
                      onClick={(e) => {
                        e.preventDefault();
                        onScrollToSection('new-plants');
                      }}
                      className="hover:text-[#172214] transition-colors"
                    >
                      {t.footer.plants}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#garden-features"
                      onClick={(e) => {
                        e.preventDefault();
                        onScrollToSection('garden-features');
                      }}
                      className="hover:text-[#172214] transition-colors"
                    >
                      {t.footer.products}
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenFinder}
                      className="hover:text-[#172214] transition-colors cursor-pointer"
                    >
                      {t.footer.collections}
                    </button>
                  </li>
                  <li>
                    <a
                      href="#hero"
                      onClick={(e) => {
                        e.preventDefault();
                        onScrollToSection('hero');
                      }}
                      className="hover:text-[#172214] transition-colors"
                    >
                      {t.footer.aboutUs}
                    </a>
                  </li>
                </ul>
              </div>

              <div
                style={{
                  transitionDelay: '340ms',
                  transitionTimingFunction: EASE,
                }}
                className={`transition-[opacity,transform] duration-600 ${
                  footerInView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4'
                }`}
              >
                <h3 className="text-[16px] font-bold text-[#172214] mb-5">
                  {t.footer.resourceHeading}
                </h3>
                <ul className="space-y-3.5 text-[15px] text-[#888888]">
                  <li>
                    <button
                      type="button"
                      onClick={onOpenContact}
                      className="hover:text-[#172214] transition-colors cursor-pointer"
                    >
                      {t.footer.helpCenter}
                    </button>
                  </li>
                  <li>
                    <a
                      href="#garden-features"
                      onClick={(e) => {
                        e.preventDefault();
                        onScrollToSection('garden-features');
                      }}
                      className="hover:text-[#172214] transition-colors"
                    >
                      {t.footer.blog}
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenFinder}
                      className="hover:text-[#172214] transition-colors cursor-pointer"
                    >
                      {t.footer.docs}
                    </button>
                  </li>
                  <li>
                    <a
                      href="#community"
                      onClick={(e) => {
                        e.preventDefault();
                        onScrollToSection('community');
                      }}
                      className="hover:text-[#172214] transition-colors"
                    >
                      {t.footer.newsletter}
                    </a>
                  </li>
                </ul>
              </div>

              <div
                style={{
                  transitionDelay: '460ms',
                  transitionTimingFunction: EASE,
                }}
                className={`transition-[opacity,transform] duration-600 ${
                  footerInView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4'
                }`}
              >
                <h3 className="text-[16px] font-bold text-[#172214] mb-5">
                  {t.footer.companyHeading}
                </h3>
                <ul className="space-y-3.5 text-[15px] text-[#888888]">
                  <li>
                    <a
                      href="#hero"
                      onClick={(e) => {
                        e.preventDefault();
                        onScrollToSection('hero');
                      }}
                      className="hover:text-[#172214] transition-colors"
                    >
                      {t.footer.aboutUs}
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenContact}
                      className="hover:text-[#172214] transition-colors cursor-pointer"
                    >
                      {t.footer.contactUs}
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={onOpenContact}
                      className="hover:text-[#172214] transition-colors cursor-pointer"
                    >
                      {t.footer.support}
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
