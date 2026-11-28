import { useState, useRef, useCallback, type RefObject } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowUpRight, Monitor, Check } from 'lucide-react';
import { PROJECTS, type ProjectItem, type ProjectSlide } from '../data/projects';

function ProjectSlideMedia({
  slide,
  projectName,
  hasLink,
}: {
  slide: ProjectSlide;
  projectName: string;
  hasLink: boolean;
}) {
  const [hasError, setHasError] = useState(false);

  if (slide.src && !hasError) {
    return (
      <img
        src={slide.src}
        alt={slide.alt}
        loading="lazy"
        decoding="async"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover object-top select-none ${
          hasLink
            ? 'transition-transform duration-500 ease-out group-hover/media:scale-[1.015]'
            : ''
        }`}
      />
    );
  }

  return (
    <div className="w-full h-full flex flex-col justify-between bg-gradient-to-br from-[#0B1221] via-[#070C16] to-[#05080F] p-5 sm:p-7 select-none">
      <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-1.5 h-1.5 rounded-full bg-white/15" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/15" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/15" />
        </div>
        <span className="truncate max-w-[70%] text-slate-400/80">
          {projectName}
        </span>
      </div>

      <div className="my-auto flex flex-col items-center justify-center text-center px-4">
        <div
          className={`w-11 h-11 rounded-xl bg-blue-500/[0.08] border border-cyan-400/20 flex items-center justify-center text-cyan-400/85 mb-3 ${
            hasLink
              ? 'group-hover/media:border-cyan-400/45 group-hover/media:bg-blue-500/15 transition-colors duration-200'
              : ''
          }`}
        >
          <Monitor className="w-5 h-5" />
        </div>
        <p className="text-xs sm:text-sm font-semibold text-slate-200 tracking-tight mb-1">
          {slide.label}
        </p>
        <p className="text-[11px] text-slate-500">
          {hasLink
            ? 'Tocar para abrir proyecto · Portada pendiente'
            : 'Espacio preparado para captura real'}
        </p>
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono text-slate-600">
        <span>2:1</span>
        <span className="truncate">{slide.slotHint}</span>
      </div>
    </div>
  );
}

function StackedProjectCard({
  project,
  index,
  total,
  cardRef,
  nextCardRef,
  shouldReduceMotion,
}: {
  project: ProjectItem;
  index: number;
  total: number;
  cardRef: RefObject<HTMLDivElement | null>;
  nextCardRef: RefObject<HTMLDivElement | null> | null;
  shouldReduceMotion: boolean | null;
}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const isCarousel = !project.demoUrl && project.slides.length > 1;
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
        {/* Full-Width Prominent Showcase Media Stage */}
        <div className="relative aspect-[16/9] sm:aspect-[2/1] w-full bg-[#05080F] border-b border-white/[0.07] overflow-hidden group">
          {isCarousel ? (
            <>
              {/* Multi-slide Carousel (for private systems without public demo link) */}
              <div
                ref={trackRef}
                onScroll={handleScroll}
                className="flex w-full h-full overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden touch-pan-y"
                aria-roledescription="carousel"
                aria-label={`Capturas de ${project.name}`}
              >
                {project.slides.map((slide) => (
                  <div key={slide.id} className="w-full h-full shrink-0 snap-center">
                    <ProjectSlideMedia
                      slide={slide}
                      projectName={project.name}
                      hasLink={false}
                    />
                  </div>
                ))}
              </div>

              {/* Subtle bottom gradient ONLY for carousel controls contrast */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/65 via-black/20 to-transparent"
                aria-hidden="true"
              />

              {/* Prev / Next Carousel Arrows */}
              <button
                type="button"
                onClick={() =>
                  goToSlide(activeSlide === 0 ? totalSlides - 1 : activeSlide - 1)
                }
                aria-label={`Captura anterior de ${project.name}`}
                className="z-20 absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/65 hover:bg-black/90 border border-white/15 text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-opacity duration-150 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  goToSlide(activeSlide === totalSlides - 1 ? 0 : activeSlide + 1)
                }
                aria-label={`Siguiente captura de ${project.name}`}
                className="z-20 absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/65 hover:bg-black/90 border border-white/15 text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-opacity duration-150 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Bottom Slide Counter + Pagination Dots */}
              <div className="z-20 absolute inset-x-3.5 bottom-3 flex items-center justify-between pointer-events-none">
                <span className="text-[10px] font-mono tabular-nums text-slate-300 bg-black/60 px-2 py-0.5 rounded-md border border-white/[0.08]">
                  0{activeSlide + 1} / 0{totalSlides}
                </span>

                <div className="flex items-center gap-1.5 pointer-events-auto bg-black/60 px-2.5 py-1 rounded-full border border-white/[0.08]">
                  {project.slides.map((slide, sIdx) => {
                    const isActive = sIdx === activeSlide;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => goToSlide(sIdx)}
                        aria-label={`Ver ${slide.label}`}
                        aria-current={isActive ? 'true' : 'false'}
                        className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                          isActive
                            ? 'w-4 bg-cyan-400'
                            : 'w-1.5 bg-white/30 hover:bg-white/60'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </>
          ) : project.demoUrl ? (
            /* Single Unobstructed Cover Image (clickable directly to demoUrl) */
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir proyecto ${project.name}`}
              className="group/media relative block w-full h-full cursor-pointer focus:outline-none"
            >
              <ProjectSlideMedia
                slide={coverSlide}
                projectName={project.name}
                hasLink={true}
              />
            </a>
          ) : (
            <ProjectSlideMedia
              slide={coverSlide}
              projectName={project.name}
              hasLink={false}
            />
          )}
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

            {project.demoUrl && (
              <div className="shrink-0 sm:pt-1">
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600/15 hover:bg-blue-600/25 border border-blue-500/30 hover:border-cyan-400/50 text-xs font-semibold text-blue-300 hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Ver proyecto</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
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

  const ref0 = useRef<HTMLDivElement>(null);
  const ref1 = useRef<HTMLDivElement>(null);
  const ref2 = useRef<HTMLDivElement>(null);
  const ref3 = useRef<HTMLDivElement>(null);
  const ref4 = useRef<HTMLDivElement>(null);
  const ref5 = useRef<HTMLDivElement>(null);
  const cardRefs = [ref0, ref1, ref2, ref3, ref4, ref5];

  return (
    <section
      id="proyectos"
      className="relative py-14 sm:py-20 bg-[#060911] border-t border-white/[0.04] overflow-x-clip"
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
            />
          ))}
        </div>
      </div>
    </section>
  );
}
