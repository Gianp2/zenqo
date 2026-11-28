interface LuminousCurvesProps {
  variant?: 'hero' | 'section' | 'subtle';
  className?: string;
}

export default function LuminousCurves({ variant = 'hero', className = '' }: LuminousCurvesProps) {
  if (variant === 'section') {
    return (
      <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
        <svg
          className="absolute -top-32 right-0 w-[500px] lg:w-[800px] h-[400px] opacity-[0.06]"
          viewBox="0 0 800 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 50 350 C 250 280, 420 120, 780 40"
            stroke="url(#secCurveGradDark)"
            strokeWidth="1.2"
          />
          <path
            d="M 0 300 C 300 240, 450 80, 800 60"
            stroke="url(#secCurveGradDark2)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <defs>
            <linearGradient id="secCurveGradDark" x1="50" y1="350" x2="780" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1E293B" stopOpacity="0" />
              <stop offset="0.5" stopColor="#2563EB" stopOpacity="0.4" />
              <stop offset="1" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="secCurveGradDark2" x1="0" y1="300" x2="800" y2="60" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1E293B" stopOpacity="0" />
              <stop offset="0.6" stopColor="#38BDF8" stopOpacity="0.3" />
              <stop offset="1" stopColor="#2563EB" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {/* Deep dark ambient radial gradients - very quiet, no neon */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[900px] h-[350px] bg-blue-900/10 blur-[150px] rounded-full" />
      <div className="absolute top-1/4 right-0 w-[400px] h-[300px] bg-blue-600/5 blur-[120px] rounded-full" />

      {/* Subtle hairline curves */}
      <svg
        className="absolute top-0 right-0 w-full max-w-[1100px] h-[600px] lg:h-[750px] opacity-[0.12] -translate-y-6"
        viewBox="0 0 1100 750"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 60 680 C 400 600, 600 360, 1060 120"
          stroke="url(#quietCurve1)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M 140 710 C 460 630, 680 320, 1080 180"
          stroke="url(#quietCurve2)"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M 220 740 C 540 660, 780 380, 1090 250"
          stroke="url(#quietCurve3)"
          strokeWidth="0.75"
          strokeDasharray="4 6"
          opacity="0.45"
        />

        <defs>
          <linearGradient id="quietCurve1" x1="60" y1="680" x2="1060" y2="120" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1E293B" stopOpacity="0" />
            <stop offset="0.4" stopColor="#2563EB" stopOpacity="0.4" />
            <stop offset="0.8" stopColor="#38BDF8" stopOpacity="0.5" />
            <stop offset="1" stopColor="#07090E" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="quietCurve2" x1="140" y1="710" x2="1080" y2="180" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1E293B" stopOpacity="0" />
            <stop offset="0.5" stopColor="#38BDF8" stopOpacity="0.3" />
            <stop offset="0.85" stopColor="#2563EB" stopOpacity="0.3" />
            <stop offset="1" stopColor="#07090E" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="quietCurve3" x1="220" y1="740" x2="1090" y2="250" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1E293B" stopOpacity="0" />
            <stop offset="0.6" stopColor="#2563EB" stopOpacity="0.2" />
            <stop offset="1" stopColor="#07090E" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
