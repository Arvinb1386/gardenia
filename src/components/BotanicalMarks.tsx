import React from 'react';

export function FourPetalMark({ className = 'w-11 h-11 text-[#172214]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      {/* Top-left pointed leaf petal */}
      <path d="M31 30C27 16 18 9 7 9C7 20 15 28 31 30Z" />
      {/* Top-right pointed leaf petal */}
      <path d="M33 30C37 16 46 9 57 9C57 20 49 28 33 30Z" />
      {/* Bottom-left pointed leaf petal */}
      <path d="M31 34C27 48 18 55 7 55C7 44 15 36 31 34Z" />
      {/* Bottom-right pointed leaf petal */}
      <path d="M33 34C37 48 46 55 57 55C57 44 49 36 33 34Z" />
    </svg>
  );
}

export function StarburstIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16 3L17.4 13.4L25.2 6.8L18.6 14.6L29 16L18.6 17.4L25.2 25.2L17.4 18.6L16 29L14.6 18.6L6.8 25.2L13.4 17.4L3 16L13.4 14.6L6.8 6.8L14.6 13.4L16 3Z" />
    </svg>
  );
}

export function HandDrawnFlourish({ className = 'w-28 h-16 text-white/55' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 150 90"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 76C36 86 67 84 74 58C80 35 61 12 43 13C26 14 21 31 34 40C52 52 115 58 144 26" />
    </svg>
  );
}

export function SparkleBurstLines({ className = 'w-9 h-9 text-white' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <line x1="22" y1="6" x2="29" y2="14" />
      <line x1="12" y1="15" x2="22" y2="21" />
      <line x1="6" y1="28" x2="18" y2="28" />
    </svg>
  );
}

export function BotanicalLineCrest({ className = 'w-11 h-11 text-white/85' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      className={className}
      aria-hidden="true"
    >
      <path d="M32 10C37 18 37 26 32 32C27 26 27 18 32 10Z" />
      <path d="M32 54C37 46 37 38 32 32C27 38 27 46 32 54Z" />
      <path d="M10 32C18 27 26 27 32 32C26 37 18 37 10 32Z" />
      <path d="M54 32C46 27 38 27 32 32C38 37 46 37 54 32Z" />
      <path d="M16 16C25 18 29 24 32 32C24 29 18 25 16 16Z" />
      <path d="M48 16C39 18 35 24 32 32C40 29 46 25 48 16Z" />
      <path d="M16 48C25 46 29 40 32 32C24 35 18 39 16 48Z" />
      <path d="M48 48C39 46 35 40 32 32C40 35 46 39 48 48Z" />
      <circle cx="32" cy="32" r="4" />
    </svg>
  );
}

export function SoilLeafIcon({ className = 'w-6 h-6 text-white/85' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 26V8" />
      <path d="M16 8C19 11 19 16 16 19C13 16 13 11 16 8Z" />
      <path d="M16 21C11 20 8 16 8 12C12 13 15 16 16 21Z" />
      <path d="M16 21C21 20 24 16 24 12C20 13 17 16 16 21Z" />
    </svg>
  );
}

interface CircularGetInTouchBadgeProps {
  onClick: () => void;
  variant?: 'sage' | 'dark';
  size?: 'md' | 'lg';
  ringText?: string;
  ariaLabel?: string;
}

export function CircularGetInTouchBadge({
  onClick,
  variant = 'sage',
  size = 'md',
  ringText = 'GET IN TOUCH • GET IN TOUCH • GET IN TOUCH •',
  ariaLabel = 'Get in touch with Gardenia',
}: CircularGetInTouchBadgeProps) {
  const id = React.useId();
  const dimensions = size === 'lg' ? 'w-[104px] h-[104px]' : 'w-[96px] h-[96px]';
  const surfaceClass =
    variant === 'dark'
      ? 'bg-white/10 ring-1 ring-white/15 hover:bg-white/15'
      : 'bg-white/18 ring-1 ring-white/25 hover:bg-white/25';

  return (
    <button
      type="button"
      dir="ltr"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`group relative inline-flex ${dimensions} items-center justify-center rounded-full ${surfaceClass} backdrop-blur-[2px] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white cursor-pointer`}
    >
      {/* Subtle outer halo ring matching community section */}
      {variant === 'dark' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -start-5 inset-y-0 w-full rounded-full border border-white/10"
        />
      )}
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full animate-spin-slow"
        aria-hidden="true"
      >
        <defs>
          <path
            id={`circleText-${id}`}
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          direction="ltr"
          unicodeBidi="bidi-override"
          fill="rgba(255,255,255,0.88)"
          fontSize="7.4"
          fontWeight="500"
          letterSpacing="2.3"
        >
          <textPath href={`#circleText-${id}`} startOffset="0%">
            {ringText}
          </textPath>
        </text>
      </svg>
      <img
        src="./assets/gardenia/badge-flower.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute w-[54%] h-[54%] object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-110"
      />
    </button>
  );
}
