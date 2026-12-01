import { useState, useRef, useCallback, type RefObject } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, Check } from 'lucide-react';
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
      className={`w-full h-full object-cover object-top select-none ${
        isInteractive
          ? 'transition-transform duration-500 ease-out group-hover/media:scale-[1.018]'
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
  const stickyTopPx = 70 + index * 8;

  return (
    <div
      ref={cardRef}
      style={{
        top: `${stickyTopPx}px`,
        zIndex: 10 + index,
      }}
      className={`sticky will-change-transform ${
        index < total - 1 ? 'mb-14 sm:mb-20' : 'mb-0'
      }`}
    >
      <motion.article
        style={{
          scale,
          transformOrigin: 'top center',
        }}
        className="relative rounded-2xl bg-[#0A0F1A] border border-white/[0.09] shadow-[0_22px_54px_rgba(0,0,0,0.78)] overflow-hidden"
      >
        {/* Padded Studio Viewport Stage matching 21:10 desktop screenshot proportions */}
        <div className="p-2.5 sm:p-3.5 bg-[#060A13] border-b border-white/[0.06]">
          <div className="relative aspect-[21/10] w-full rounded-xl bg-[#05080F] ring-1 ring-white/[0.09] overflow-hidden group shadow-[0_12px_32px_rgba(0,0,0,0.55)]">
            {isPrivateShowcase ? (
              <>
                {isCarousel ? (
                  <div
                    ref={trackRef}
                    onScroll={handleScroll}
                    className="flex w-full h-full overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden touch-pan-y"
                    aria-roledescription="carousel"
                    aria-label={`Capturas de ${project.name}`}
                  >
                    {project.slides.map((slide, sIdx) => (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => onOpenLightbox(project, sIdx)}
                        aria-label={`Ampliar captura ${slide.label} de ${project.name}`}
                        className="group/media relative w-full h-full shrink-0 snap-center cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        <ProjectSlideMedia slide={slide} isInteractive={true} />
                      </button>
                    ))}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(project, 0)}
                    aria-label={`Ampliar captura de ${project.name}`}
                    className="group/media relative block w-full h-full cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <ProjectSlideMedia slide={coverSlide} isInteractive={true} />
                  </button>
                )}

                {/* Discreet studio expand button for private showcase projects */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenLightbox(project, activeSlide);
                  }}
                  aria-label={`Abrir galería ampliada de ${project.name}`}
                  className="z-20 absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-9 h-9 rounded-lg bg-[#070B14]/75 hover:bg-[#0B1222]/95 backdrop-blur-md border border-white/15 hover:border-cyan-400/50 text-slate-200 hover:text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-all duration-150 cursor-pointer shadow-md"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>

                {isCarousel && (
                  <>
                    {/* Bottom scrim ONLY behind controls for legibility */}
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
                      aria-hidden="true"
                    />

                    {/* Prev / Next Carousel Arrows */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        goToSlide(activeSlide === 0 ? totalSlides - 1 : activeSlide - 1);
                      }}
                      aria-label={`Captura anterior de ${project.name}`}
                      className="z-20 absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#070B14]/75 hover:bg-[#0B1222]/95 backdrop-blur-md border border-white/15 hover:border-cyan-400/45 text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-150 cursor-pointer shadow-md"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        goToSlide(activeSlide === totalSlides - 1 ? 0 : activeSlide + 1);
                      }}
                      aria-label={`Siguiente captura de ${project.name}`}
                      className="z-20 absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#070B14]/75 hover:bg-[#0B1222]/95 backdrop-blur-md border border-white/15 hover:border-cyan-400/45 text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-150 cursor-pointer shadow-md"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    {/* Clean Pagination Controls */}
                    <div className="z-20 absolute inset-x-3 bottom-2.5 flex items-center justify-between pointer-events-none">
                      <span className="text-[10px] font-mono tabular-nums text-slate-200 bg-[#070B14]/75 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/10">
                        0{activeSlide + 1} / 0{totalSlides}
                      </span>

                      <div className="flex items-center gap-1.5 pointer-events-auto bg-[#070B14]/75 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/10">
                        {project.slides.map((slide, sIdx) => {
                          const isActive = sIdx === activeSlide;
                          return (
                            <button
                              key={slide.id}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                goToSlide(sIdx);
                              }}
                              aria-label={`Ver ${slide.label}`}
                              aria-current={isActive ? 'true' : 'false'}
                              className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                                isActive
                                  ? 'w-4 bg-cyan-400'
                                  : 'w-1.5 bg-white/35 hover:bg-white/65'
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}
              </>
            ) : (
              /* Single Unobstructed Cover Image (clickable directly to demoUrl) */
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Abrir proyecto ${project.name}`}
                className="group/media relative block w-full h-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <ProjectSlideMedia
                  slide={coverSlide}
                  isInteractive={true}
                  eager={index === 0}
                />
              </a>
            )}
          </div>
        </div>

        {/* Clean, Compact Editorial Details Footer */}
        <div className="px-5 py-4 sm:px-6 sm:py-5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-6">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2.5 mb-1">
                <span className="text-[11px] font-semibold tracking-wider uppercase text-cyan-400">
                  {project.solutionType}
                </span>
                <span className="text-slate-600 text-[11px]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[11px] font-mono tabular-nums text-slate-500">
                  0{index + 1} / 0{total}
                </span>
                {isCarousel && (
                  <>
                    <span className="text-slate-600 text-[11px] hidden sm:inline" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[11px] text-slate-400 hidden sm:inline">
                      {currentSlide.label}
                    </span>
                  </>
                )}
              </div>

              <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight mb-1">
                {project.name}
              </h3>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {project.description}
              </p>
            </div>
          </div>

          {project.highlights.length > 0 && (
            <ul className="mt-3.5 pt-3 border-t border-white/[0.06] grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
              {project.highlights.map((item, hIdx) => (
                <li
                  key={hIdx}
                  className="flex items-start gap-2 text-xs text-slate-300 leading-snug"
                >
                  <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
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

  const ref0 = useRef<HTMLDivElement>(null);
  const ref1 = useRef<HTMLDivElement>(null);
  const ref2 = useRef<HTMLDivElement>(null);
  const ref3 = useRef<HTMLDivElement>(null);
  const ref4 = useRef<HTMLDivElement>(null);
  const ref5 = useRef<HTMLDivElement>(null);
  const cardRefs = [ref0, ref1, ref2, ref3, ref4, ref5];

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
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_34%_at_50%_0%,rgba(37,99,235,0.10)_0%,rgba(56,189,248,0.035)_45%,transparent_80%)]"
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
          className="max-w-2xl mb-8 sm:mb-11"
        >
          <p className="text-xs font-semibold tracking-wider text-cyan-400 uppercase mb-2">
            Proyectos · Trabajos reales
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight mb-2.5 [text-wrap:balance]">
            Soluciones digitales reales en funcionamiento.
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed [text-wrap:balance]">
            Webs institucionales, catálogos y sistemas desarrollados a medida para comercios, instituciones y empresas.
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

      {/* Interactive High-Resolution Lightbox for Private Projects */}
      <ProjectLightbox
        project={lightboxState?.project ?? null}
        initialSlideIndex={lightboxState?.slideIndex ?? 0}
        onClose={handleCloseLightbox}
      />
    </section>
  );
}
