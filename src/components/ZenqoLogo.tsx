interface ZenqoLogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showSubtitle?: boolean;
}

export default function ZenqoLogo({
  className = '',
  iconOnly = false,
  size = 'md',
  showSubtitle = false,
}: ZenqoLogoProps) {
  const config = {
    sm: {
      emblem: 'w-7 h-5 sm:w-8 sm:h-5.5',
      text: 'text-base sm:text-lg',
      gap: 'gap-2.5',
      tracking: 'tracking-[0.14em]',
    },
    md: {
      emblem: 'w-10 h-6.5 sm:w-11 sm:h-7.5',
      text: 'text-xl sm:text-2xl',
      gap: 'gap-3.5',
      tracking: 'tracking-[0.16em]',
    },
    lg: {
      emblem: 'w-14 h-9 sm:w-16 sm:h-11',
      text: 'text-2xl sm:text-3xl md:text-4xl',
      gap: 'gap-4',
      tracking: 'tracking-[0.18em]',
    },
    hero: {
      emblem: 'w-18 h-12 sm:w-26 sm:h-18 md:w-32 md:h-22',
      text: 'text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem]',
      gap: 'gap-4 sm:gap-6 md:gap-7',
      tracking: 'tracking-[0.18em]',
    },
  }[size];

  return (
    <div className={`inline-flex items-center ${config.gap} ${className}`}>
      {/* Official ZENQO Emblem */}
      <div className={`relative ${config.emblem} shrink-0 flex items-center justify-center`}>
        <svg
          viewBox="0 0 110 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_2px_8px_rgba(0,140,255,0.25)]"
          aria-hidden="true"
        >
          <g transform="skewX(-28)">
            {/* Top parallelogram: Pure White */}
            <rect
              x="18"
              y="6"
              width="56"
              height="28"
              rx="4"
              fill="#FFFFFF"
            />
            {/* Bottom parallelogram: Refined Royal Blue */}
            <rect
              x="36"
              y="42"
              width="56"
              height="28"
              rx="4"
              fill="#2563EB"
            />
          </g>
        </svg>
      </div>

      {/* Official ZENQO Wordmark */}
      {!iconOnly && (
        <div className="flex flex-col">
          <span
            className={`font-display font-bold text-white ${config.text} ${config.tracking} leading-none select-none flex items-center`}
          >
            ZENQO
          </span>
          {showSubtitle && (
            <span className="text-[10px] sm:text-xs font-medium text-blue-400 tracking-[0.2em] uppercase mt-1">
              Desarrollo Web & Soluciones Digitales
            </span>
          )}
        </div>
      )}
    </div>
  );
}
