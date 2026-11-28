import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { scrollToSection } from '../utils/scroll';

interface HeroProps {
  onOpenContact: () => void;
  onExploreProjects: () => void;
}

export default function Hero({ onExploreProjects }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const bgParallaxRef = useRef<HTMLDivElement>(null);

  // Zero-rerender subtle mouse parallax on desktop pointer devices
  useEffect(() => {
    if (shouldReduceMotion) return;
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    let rafId: number | null = null;
    const handleMouseMove = (e: MouseEvent) => {
      if (rafId !== null || !bgParallaxRef.current) return;
      rafId = window.requestAnimationFrame(() => {
        if (bgParallaxRef.current) {
          const x = (e.clientX / window.innerWidth - 0.5) * 20;
          const y = (e.clientY / window.innerHeight - 0.5) * 20;
          bgParallaxRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(1.03)`;
        }
        rafId = null;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [shouldReduceMotion]);

  const handleScrollDown = () => {
    scrollToSection('nosotros');
  };

  const wordmarkLetters = ['Z', 'E', 'N', 'Q', 'O'];

  return (
    <section
      id="inicio"
      className="relative min-h-screen min-h-[100dvh] flex flex-col justify-between items-center pt-20 pb-6 sm:pb-8 lg:pt-24 lg:pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden bg-black"
    >
      {/* 1. Deep Space Background Image (compositor-only, zero React re-renders) */}
      <div className="pointer-events-none absolute inset-[-4%] overflow-hidden select-none" aria-hidden="true">
        <div
          ref={bgParallaxRef}
          className="w-[108%] h-[108%] absolute -top-[4%] -left-[4%] transition-transform duration-700 ease-out will-change-transform"
          style={{ transform: 'translate3d(0, 0, 0) scale(1.03)' }}
        >
          <img
            src="/assets/optimized/hero-space.webp"
            alt=""
            width={1376}
            height={768}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>

      {/* 2. Seamless Dark Vignettes (smooth full-bleed fade to #000000) */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_80%_at_50%_46%,rgba(0,0,0,0.22)_0%,rgba(0,0,0,0.68)_65%,#000000_100%)] z-[2]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-44 bg-gradient-to-b from-black via-black/50 to-transparent z-[2]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 inset-x-0 h-60 bg-gradient-to-t from-black via-black/75 to-transparent z-[2]"
        aria-hidden="true"
      />

      {/* 3. Full-Bleed Studio Radial Illumination (never clipped by a smaller box) */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_46%_at_50%_44%,rgba(37,99,235,0.14)_0%,rgba(37,99,235,0.05)_42%,transparent_78%)] z-[2]"
        aria-hidden="true"
      />

      {/* 4. Subtle Shooting Stars */}
      {!shouldReduceMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-[3] select-none" aria-hidden="true">
          <div className="absolute top-[8%] left-[6%] opacity-0 animate-shooting-star flex items-center pointer-events-none">
            <div className="w-28 sm:w-44 h-[1px] bg-gradient-to-r from-transparent via-blue-400/80 to-white/90" />
            <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-white" />
          </div>
          <div className="absolute top-[18%] left-[35%] sm:left-[42%] opacity-0 animate-shooting-star-delayed flex items-center pointer-events-none">
            <div className="w-20 sm:w-36 h-[1px] bg-gradient-to-r from-transparent via-blue-300/70 to-white/80" />
            <div className="w-1 h-1 rounded-full bg-white" />
          </div>
        </div>
      )}

      {/* Top spacer */}
      <div className="w-full h-1 sm:h-2" />

      {/* MAIN CENTERED CONTENT */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center my-auto py-2 sm:py-3 w-full">
        {/* Clean Unboxed Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-5 sm:mb-7 text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-blue-400"
        >
          Desarrollo Web & Software · Argentina
        </motion.p>

        {/* Official ZENQO Emblem + Wordmark */}
        <div className="relative mb-6 sm:mb-9 flex flex-col items-center w-full">
          <div className="relative w-auto max-w-[92vw] sm:max-w-[620px] md:max-w-[760px] lg:max-w-[860px] flex items-center justify-center">
            <div className="relative z-10 flex items-center justify-center gap-4 sm:gap-6 md:gap-7 w-full">
              {/* Slanted Two-Bar Isotype */}
              <div className="relative w-16 h-11 sm:w-24 sm:h-17 md:w-30 md:h-21 lg:w-34 lg:h-24 shrink-0 flex items-center justify-center">
                <svg
                  viewBox="0 0 110 80"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full drop-shadow-[0_4px_16px_rgba(37,99,235,0.3)]"
                  aria-hidden="true"
                >
                  <g transform="skewX(-28)">
                    <motion.rect
                      x="18"
                      y="6"
                      width="56"
                      height="28"
                      rx="4"
                      fill="#FFFFFF"
                      initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -36 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    />
                    <motion.rect
                      x="36"
                      y="42"
                      width="56"
                      height="28"
                      rx="4"
                      fill="#2563EB"
                      initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 36 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.06 }}
                    />
                  </g>
                </svg>
              </div>

              {/* Wordmark ZENQO (compositor-only opacity + Y transform) */}
              <div className="flex items-center tracking-[0.14em] sm:tracking-[0.15em] select-none font-display font-bold text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] text-white">
                {wordmarkLetters.map((letter, index) => (
                  <motion.span
                    key={index}
                    initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: shouldReduceMotion ? 0 : 0.35 + index * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block"
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Display Headline */}
        <div className="mb-4 sm:mb-5 max-w-3xl [text-wrap:balance]">
          <div className="overflow-hidden">
            <motion.h1
              initial={shouldReduceMotion ? { y: 0 } : { y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-2xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-bold text-white tracking-tight leading-[1.14]"
            >
              Transformamos ideas en
            </motion.h1>
          </div>

          <div className="overflow-hidden mt-0.5 sm:mt-1">
            <motion.div
              initial={shouldReduceMotion ? { y: 0 } : { y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-2xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.14]"
            >
              <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-white bg-clip-text text-transparent inline-block pb-1">
                soluciones digitales.
              </span>
            </motion.div>
          </div>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.8, ease: 'easeOut' }}
          className="text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed max-w-xl mb-6 sm:mb-7 font-normal px-2 [text-wrap:balance]"
        >
          Desarrollo web, software y soluciones digitales a medida para negocios y empresas.
        </motion.p>

        {/* Actions */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.9, ease: 'easeOut' }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={onExploreProjects}
            className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap"
          >
            <span>Nuestros servicios</span>
            <ArrowDown className="w-3.5 h-3.5 text-white group-hover:translate-y-0.5 transition-transform duration-150" />
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('cotizador')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-white/25 rounded-lg transition-all duration-150 active:scale-[0.98] cursor-pointer whitespace-nowrap"
          >
            <span>Configurar proyecto</span>
          </button>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: shouldReduceMotion ? 0 : 1.0, duration: 0.5 }}
        className="relative z-10 flex flex-col items-center pt-1"
      >
        <button
          type="button"
          onClick={handleScrollDown}
          className="group flex flex-col items-center text-xs text-slate-500 hover:text-slate-300 transition-colors duration-200 focus:outline-none cursor-pointer"
          aria-label="Continuar desplazándose hacia abajo"
        >
          <span className="text-[10px] font-medium tracking-[0.2em] uppercase mb-1.5">
            Desplazar
          </span>
          <div className="w-5 h-8 rounded-full border border-white/15 flex items-start justify-center p-1 group-hover:border-white/30 transition-colors">
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, 8, 0], opacity: [0.8, 0.3, 0.8] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
              className="w-1 h-1.5 rounded-full bg-slate-300"
            />
          </div>
        </button>
      </motion.div>
    </section>
  );
}
