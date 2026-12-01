import { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  initialSlideIndex: number;
  onClose: () => void;
}

export default function ProjectLightbox({
  project,
  initialSlideIndex,
  onClose,
}: ProjectLightboxProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(initialSlideIndex);
  const [isZoomed, setIsZoomed] = useState(false);
  const [imgErrorIds, setImgErrorIds] = useState<Record<string, boolean>>({});
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setActiveIndex(initialSlideIndex);
    setIsZoomed(false);
  }, [project, initialSlideIndex]);

  const total = project?.slides.length ?? 0;

  const goPrev = useCallback(() => {
    if (!total) return;
    setIsZoomed(false);
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  }, [total]);

  const goNext = useCallback(() => {
    if (!total) return;
    setIsZoomed(false);
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  }, [total]);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button cleanly for keyboard accessibility
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 40);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft' && total > 1) {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight' && total > 1) {
        e.preventDefault();
        goNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, total, goPrev, goNext, onClose]);

  const currentSlide = project ? project.slides[activeIndex] ?? project.slides[0] : null;
  const resolvedSrc =
    currentSlide && imgErrorIds[currentSlide.id] && currentSlide.fallbackSrc
      ? currentSlide.fallbackSrc
      : currentSlide?.src;

  return (
    <AnimatePresence>
      {project && currentSlide && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Visor de capturas de ${project.name}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#030509]/92 backdrop-blur-xl p-3 sm:p-6 select-none"
        >
          {/* Top Editorial Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl mx-auto flex items-center justify-between gap-4 pb-3 border-b border-white/[0.08]"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span className="font-semibold text-cyan-400 uppercase tracking-wider text-[11px]">
                  {project.solutionType}
                </span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="font-mono tabular-nums text-[11px] text-slate-400">
                  0{activeIndex + 1} / 0{total}
                </span>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 mt-0.5">
                <h3 className="font-display text-base sm:text-lg font-bold text-white tracking-tight">
                  {project.name}
                </h3>
                <span className="text-xs sm:text-sm text-slate-400 truncate">
                  {currentSlide.label}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsZoomed((z) => !z)}
                aria-label={isZoomed ? 'Ajustar a pantalla' : 'Ampliar detalle'}
                className="w-10 h-10 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.10] hover:border-cyan-400/40 text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {isZoomed ? (
                  <ZoomOut className="w-4 h-4" />
                ) : (
                  <ZoomIn className="w-4 h-4" />
                )}
              </button>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Cerrar visor"
                className="w-10 h-10 rounded-xl bg-white/[0.06] hover:bg-white/[0.14] border border-white/[0.10] hover:border-white/25 text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

          {/* Center High-Resolution Image Viewport */}
          <div className="relative flex-1 w-full max-w-6xl mx-auto my-3 sm:my-4 flex items-center justify-center min-h-0">
            {total > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label="Captura anterior"
                className="z-20 hidden sm:flex absolute left-2 lg:-left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0B111E]/85 hover:bg-[#111A2E] border border-white/15 hover:border-cyan-400/45 text-white items-center justify-center shadow-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.985 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => {
                e.stopPropagation();
                setIsZoomed((z) => !z);
              }}
              className={`relative max-w-full max-h-full rounded-xl bg-[#070B14] border border-white/[0.10] shadow-[0_24px_80px_rgba(0,0,0,0.85)] ${
                isZoomed
                  ? 'overflow-auto max-h-[76vh] cursor-zoom-out'
                  : 'overflow-hidden cursor-zoom-in'
              }`}
            >
              <img
                src={resolvedSrc}
                alt={currentSlide.alt}
                width={currentSlide.width}
                height={currentSlide.height}
                draggable={false}
                onError={() =>
                  setImgErrorIds((prev) => ({ ...prev, [currentSlide.id]: true }))
                }
                className={
                  isZoomed
                    ? 'block w-[135vw] sm:w-[1400px] max-w-none h-auto'
                    : 'block max-w-full max-h-[68vh] sm:max-h-[74vh] w-auto h-auto object-contain'
                }
              />
            </motion.div>

            {total > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                aria-label="Siguiente captura"
                className="z-20 hidden sm:flex absolute right-2 lg:-right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0B111E]/85 hover:bg-[#111A2E] border border-white/15 hover:border-cyan-400/45 text-white items-center justify-center shadow-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Bottom Navigation & Thumbnail Selector */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 pt-2"
          >
            {total > 1 ? (
              <div className="flex items-center justify-center gap-2.5 overflow-x-auto max-w-full py-1">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Anterior"
                  className="sm:hidden w-10 h-10 rounded-lg bg-white/[0.06] border border-white/10 text-white flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {project.slides.map((slide, idx) => {
                  const isActive = idx === activeIndex;
                  const thumbSrc =
                    imgErrorIds[slide.id] && slide.fallbackSrc
                      ? slide.fallbackSrc
                      : slide.src;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => {
                        setIsZoomed(false);
                        setActiveIndex(idx);
                      }}
                      aria-label={`Ver captura: ${slide.label}`}
                      aria-current={isActive ? 'true' : 'false'}
                      className={`group/thumb flex items-center gap-2.5 p-1.5 pr-3 rounded-xl border transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                        isActive
                          ? 'bg-blue-600/15 border-cyan-400/50 text-white'
                          : 'bg-white/[0.03] border-white/[0.08] text-slate-400 hover:text-slate-200 hover:border-white/20'
                      }`}
                    >
                      <div className="w-14 h-8 rounded-md overflow-hidden bg-[#05080F] shrink-0">
                        <img
                          src={thumbSrc}
                          alt=""
                          loading="lazy"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <span className="text-xs font-medium whitespace-nowrap">
                        {slide.label}
                      </span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Siguiente"
                  className="sm:hidden w-10 h-10 rounded-lg bg-white/[0.06] border border-white/10 text-white flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div />
            )}

            <p className="text-[11px] text-slate-500 hidden sm:block shrink-0">
              Tocá la imagen para acercar · ESC para cerrar
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
