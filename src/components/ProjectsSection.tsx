import { useState, useRef, useCallback, useMemo, createRef, type RefObject } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, Check, ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem, type ProjectSlide } from '../data/projects';
import ProjectLightbox from './ProjectLightbox';

function ProjectSlideMedia({
  slide,
  isInteractive,
  eager = false,
}: {
  slide: ProjectSlide;
  isInteractive: boolean;
  eager?: boolean;
}) {
  const [useFallback, setUseFallback] = useState(false);

  const src = useFallback && slide.fallbackSrc ? slide.fallbackSrc : slide.src;

  return (
    <img
      src={src}
      alt={slide.alt}
      width={slide.width}
      height={slide.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      onError={() => {
        if (!useFallback && slide.fallbackSrc) {
          setUseFallback(true);
        }
      }}
      className={`w-full h-full object-contain object-center select-none ${
        isInteractive
          ? 'transition-transform duration-500 ease-out group-hover/media:scale-[1.008]'
          : ''
      }`}
    />
  );
}

function StackedProjectCard({
  project,
  index,
  total,
  cardRef,
  nextCardRef,
  shouldReduceMotion,
  onOpenLightbox,
}: {
  project: ProjectItem;
  index: number;
  total: number;
  cardRef: RefObject<HTMLDivElement | null>;
  nextCardRef: RefObject<HTMLDivElement | null> | null;
  shouldReduceMotion: boolean | null;
  onOpenLightbox: (project: ProjectItem, slideIndex: number) => void;
}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const isPrivateShowcase = !project.demoUrl;
  const isCarousel = isPrivateShowcase && project.slides.length > 1;
  const coverSlide = project.slides[0];
  const currentSlide = project.slides[activeSlide] || coverSlide;

  // Smooth GPU-only scale transition as the next card stacks over this one
  const { scrollYProgress: nextProgress } = useScroll({
    target: nextCardRef ?? cardRef,
    offset: ['start end', 'start 120px'],
  });

  const scale: MotionValue<number> | number = useTransform(
    nextProgress,
    (p: number) => {
      if (shouldReduceMotion || !nextCardRef) return 1;
      return Math.max(0.94, 1 - p * 0.06);
    }
  );

  const goToSlide = useCallback(
    (targetIndex: number) => {
      const container = trackRef.current;
      if (!container) return;
      const clamped = Math.max(0, Math.min(project.slides.length - 1, targetIndex));
      setActiveSlide(clamped);
      container.scrollTo({
        left: clamped * container.clientWidth,
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
      });
    },
    [project.slides.length, shouldReduceMotion]
  );

  const handleScroll = useCallback(() => {
    const container = trackRef.current;
    if (!container || container.clientWidth === 0) return;
    const nextIndex = Math.round(container.scrollLeft / container.clientWidth);
    setActiveSlide(Math.max(0, Math.min(project.slides.length - 1, nextIndex)));
  }, [project.slides.length]);

  const totalSlides = project.slides.length;
  const stickyTopPx = 72 + Math.min(index * 5, 25);

  const actionClass = "inline-flex min-h-11 w-full sm:w-auto shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1A2435] border border-white/[0.09] px-4 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:bg-[#222F45] hover:border-blue-400/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400";

  return (
    <div
      ref={cardRef}
      style={{ top: stickyTopPx, zIndex: 10 + index }}
      className={`sticky [@media(max-height:640px)]:static ${index < total - 1 ? 'mb-8 sm:mb-12' : 'mb-0'}`}
    >
      <motion.article
        style={{ scale, transformOrigin: 'top center' }}
        className="relative overflow-hidden rounded-2xl sm:rounded-[24px] bg-[#101520] border border-white/[0.09] shadow-[0_16px_42px_rgba(0,0,0,0.30)]"
      >
        {/* Project identity: no badges or repeated numbering */}
        <div className="px-4 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-4">
          <p className="text-xs font-medium text-blue-300/90 mb-1.5">{project.solutionType}</p>
          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white break-words">{project.name}</h3>
        </div>

        {/* Real screenshots, without obstructive overlays */}
        <div className="mx-4 sm:mx-6 overflow-hidden rounded-xl bg-[#07090E] border border-white/[0.07]">
          <div className="relative aspect-[21/10] w-full overflow-hidden">
            {isPrivateShowcase ? (
              isCarousel ? (
                <div
                  ref={trackRef}
                  onScroll={handleScroll}
                  className="flex h-full w-full overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden touch-auto overscroll-x-contain"
                  aria-roledescription="carousel"
                  aria-label={`Capturas de ${project.name}`}
                >
                  {project.slides.map((slide, sIdx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => onOpenLightbox(project, sIdx)}
                      aria-label={`Ampliar captura ${slide.label} de ${project.name}`}
                      className="group/media relative w-full h-full shrink-0 snap-center cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-400"
                    >
                      <ProjectSlideMedia slide={slide} isInteractive={!shouldReduceMotion} />
                    </button>
                  ))}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenLightbox(project, 0)}
                  aria-label={`Ampliar captura de ${project.name}`}
                  className="group/media relative block w-full h-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-400"
                >
                  <ProjectSlideMedia slide={coverSlide} isInteractive={!shouldReduceMotion} />
                </button>
              )
            ) : (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Abrir proyecto ${project.name}`}
                className="group/media relative block w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-400"
              >
                <ProjectSlideMedia slide={coverSlide} isInteractive={!shouldReduceMotion} eager={index === 0} />
              </a>
            )}
          </div>
          {isCarousel && (
            <div className="flex items-center gap-1.5 sm:gap-3 px-2 sm:px-3 py-1.5 border-t border-white/[0.07]">
              <button type="button" onClick={() => goToSlide(activeSlide === 0 ? totalSlides - 1 : activeSlide - 1)}
                aria-label="Captura anterior" className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-blue-400">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="min-w-0 flex-1 text-xs text-slate-400 leading-snug">{currentSlide.label}</span>
              <div className="flex shrink-0 items-center gap-0.5" aria-label="Seleccionar captura">
                {project.slides.map((slide, sIdx) => (
                  <button key={slide.id} type="button" onClick={() => goToSlide(sIdx)} aria-label={`Ver ${slide.label}`} aria-current={sIdx === activeSlide ? 'true' : undefined}
                    className="flex h-10 w-6 items-center justify-center rounded focus-visible:ring-2 focus-visible:ring-blue-400">
                    <span className={`h-1.5 rounded-full ${sIdx === activeSlide ? 'w-4 bg-blue-400' : 'w-1.5 bg-slate-600'}`} />
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => goToSlide(activeSlide === totalSlides - 1 ? 0 : activeSlide + 1)}
                aria-label="Siguiente captura" className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-blue-400">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        <div className="px-4 py-4 sm:px-6 sm:py-5">
          <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">{project.description}</p>
          {project.highlights.length > 0 && (
            <ul className="mt-3 grid grid-cols-1 min-[420px]:grid-cols-2 gap-x-5 gap-y-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[13px] text-slate-300/90 leading-snug">
                  <Check className="w-3.5 h-3.5 text-blue-400/90 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="min-w-0 break-words">{item}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-4 pt-3.5 border-t border-white/[0.07] flex sm:justify-end">
            {project.demoUrl ? (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={actionClass}>
                Ver sitio web <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <button type="button" onClick={() => onOpenLightbox(project, activeSlide)} className={actionClass}>
                Ver capturas <Maximize2 className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [lightboxState, setLightboxState] = useState<{
    project: ProjectItem;
    slideIndex: number;
  } | null>(null);

  const cardRefs = useMemo(
    () => PROJECTS.map(() => createRef<HTMLDivElement>()),
    []
  );

  const handleOpenLightbox = useCallback(
    (project: ProjectItem, slideIndex: number) => {
      setLightboxState({ project, slideIndex });
    },
    []
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxState(null);
  }, []);

  return (
    <section
      id="proyectos"
      className="relative py-14 sm:py-20 bg-[#060911] overflow-x-clip"
    >
      {/* Seamless top electric-blue & cyan ambient light */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_34%_at_50%_0%,rgba(37,99,235,0.055)_0%,rgba(56,189,248,0.02)_45%,transparent_80%)]"
        aria-hidden="true"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          data-section-title
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-7 sm:mb-10"
        >
          <h2 className="font-display text-[1.65rem] sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight leading-tight mb-2.5 [text-wrap:balance]">
            Proyectos realizados
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Páginas web, catálogos y sistemas a medida para negocios e instituciones.
          </p>
        </motion.div>

        {/* True Sticky Stacking Deck */}
        <div className="relative pb-6 sm:pb-10">
          {PROJECTS.map((project, index) => (
            <StackedProjectCard
              key={project.id}
              project={project}
              index={index}
              total={PROJECTS.length}
              cardRef={cardRefs[index]}
              nextCardRef={index < PROJECTS.length - 1 ? cardRefs[index + 1] : null}
              shouldReduceMotion={shouldReduceMotion}
              onOpenLightbox={handleOpenLightbox}
            />
          ))}
        </div>
      </div>

      {/* Premium Glassmorphism Lightbox for Opened Project Images */}
      <ProjectLightbox
        project={lightboxState?.project ?? null}
        initialSlideIndex={lightboxState?.slideIndex ?? 0}
        onClose={handleCloseLightbox}
      />
    </section>
  );
}
