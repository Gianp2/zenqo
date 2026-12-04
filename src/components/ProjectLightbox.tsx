import {
  useEffect,
  useState,
  useCallback,
  useRef,
  type PointerEvent,
  type TouchEvent,
} from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { X, ZoomIn, ZoomOut } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  initialSlideIndex: number;
  onClose: () => void;
}

interface ZoomState {
  scale: number;
  x: number;
  y: number;
}

const MIN_SCALE = 1;
const MAX_SCALE = 3.2;
const DEFAULT_ZOOM_SCALE = 2.25;

export default function ProjectLightbox({
  project,
  initialSlideIndex,
  onClose,
}: ProjectLightboxProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(initialSlideIndex);
  const [zoom, setZoom] = useState<ZoomState>({ scale: 1, x: 0, y: 0 });
  const [isAnimatingTransform, setIsAnimatingTransform] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [imgErrorIds, setImgErrorIds] = useState<Record<string, boolean>>({});

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  // Pointer drag state (mouse / pen pan + click disambiguation)
  const pointerState = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    moved: false,
  });

  // Touch swipe & 2-finger pinch state
  const touchState = useRef<{
    mode: 'none' | 'swipe' | 'pinch' | 'pan';
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    pinchStartDist: number;
    pinchStartScale: number;
    pinchMidX: number;
    pinchMidY: number;
  }>({
    mode: 'none',
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    pinchStartDist: 0,
    pinchStartScale: 1,
    pinchMidX: 0,
    pinchMidY: 0,
  });

  const isZoomed = zoom.scale > 1.02;

  const resetZoom = useCallback((animated = true) => {
    setIsAnimatingTransform(animated);
    setZoom({ scale: 1, x: 0, y: 0 });
  }, []);

  useEffect(() => {
    setActiveIndex(initialSlideIndex);
    resetZoom(false);
  }, [project, initialSlideIndex, resetZoom]);

  const total = project?.slides.length ?? 0;

  const selectSlide = useCallback(
    (nextIndex: number) => {
      if (!total || nextIndex === activeIndex) return;
      resetZoom(false);
      setActiveIndex(nextIndex);
    },
    [activeIndex, total, resetZoom]
  );

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    resetZoom(false);
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  }, [total, resetZoom]);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    resetZoom(false);
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  }, [total, resetZoom]);

  // Clamp (x, y) translation so zoomed capture never drifts out of the viewport
  const clampPan = useCallback((x: number, y: number, scale: number) => {
    if (scale <= 1.001) return { x: 0, y: 0 };
    const stage = stageRef.current;
    const img = imgRef.current;
    if (!stage || !img) return { x, y };

    const baseWidth = img.clientWidth;
    const baseHeight = img.clientHeight;
    const stageWidth = stage.clientWidth;
    const stageHeight = stage.clientHeight;

    const maxX = Math.max(0, (baseWidth * scale - stageWidth) / 2);
    const maxY = Math.max(0, (baseHeight * scale - stageHeight) / 2);

    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    };
  }, []);

  // Zoom anchored at a specific client coordinate (cursor or tap position)
  const zoomToPoint = useCallback(
    (
      targetScale: number,
      clientX?: number,
      clientY?: number,
      animated = true
    ) => {
      const clampedScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, targetScale));
      setIsAnimatingTransform(animated);

      if (clampedScale <= 1.02) {
        setZoom({ scale: 1, x: 0, y: 0 });
        return;
      }

      setZoom((prev) => {
        const stage = stageRef.current;
        if (!stage || clientX === undefined || clientY === undefined) {
          const scaledRatio = clampedScale / prev.scale;
          const clamped = clampPan(
            prev.x * scaledRatio,
            prev.y * scaledRatio,
            clampedScale
          );
          return { scale: clampedScale, ...clamped };
        }

        const rect = stage.getBoundingClientRect();
        const offsetX = clientX - (rect.left + rect.width / 2);
        const offsetY = clientY - (rect.top + rect.height / 2);

        const ratio = clampedScale / prev.scale;
        const nextX = offsetX - (offsetX - prev.x) * ratio;
        const nextY = offsetY - (offsetY - prev.y) * ratio;

        const clamped = clampPan(nextX, nextY, clampedScale);
        return { scale: clampedScale, ...clamped };
      });
    },
    [clampPan]
  );

  // Lock page scroll & handle Escape / Arrow / R keyboard navigation
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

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
      } else if (e.key === '0' || e.key.toLowerCase() === 'r') {
        e.preventDefault();
        resetZoom(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, total, goPrev, goNext, onClose, resetZoom]);

  // Smooth wheel / trackpad zoom centered at cursor (non-passive to suppress browser scroll/pinch)
  useEffect(() => {
    const stage = stageRef.current;
    if (!project || !stage) return;

    const onWheel = (e: globalThis.WheelEvent) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.15 : 0.87;
      setZoom((prev) => {
        const nextScale = Math.max(
          MIN_SCALE,
          Math.min(MAX_SCALE, prev.scale * factor)
        );
        setIsAnimatingTransform(false);

        if (nextScale <= 1.02) {
          return { scale: 1, x: 0, y: 0 };
        }

        const rect = stage.getBoundingClientRect();
        const offsetX = e.clientX - (rect.left + rect.width / 2);
        const offsetY = e.clientY - (rect.top + rect.height / 2);
        const ratio = nextScale / prev.scale;
        const nextX = offsetX - (offsetX - prev.x) * ratio;
        const nextY = offsetY - (offsetY - prev.y) * ratio;
        const clamped = clampPan(nextX, nextY, nextScale);
        return { scale: nextScale, ...clamped };
      });
    };

    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      stage.removeEventListener('wheel', onWheel);
    };
  }, [project, clampPan]);

  // Mouse & pen pointer pan + tap/click zoom toggle
  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return; // handled by multi-touch handlers
    if (e.button !== 0) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    pointerState.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: zoom.x,
      originY: zoom.y,
      moved: false,
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const ps = pointerState.current;
    if (!ps.active || ps.pointerId !== e.pointerId) return;

    const dx = e.clientX - ps.startX;
    const dy = e.clientY - ps.startY;
    if (Math.hypot(dx, dy) > 5) {
      ps.moved = true;
    }

    if (zoom.scale > 1.02 && ps.moved) {
      setIsDragging(true);
      setIsAnimatingTransform(false);
      const clamped = clampPan(ps.originX + dx, ps.originY + dy, zoom.scale);
      setZoom((prev) => ({ ...prev, ...clamped }));
    }
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const ps = pointerState.current;
    if (!ps.active || ps.pointerId !== e.pointerId) return;

    pointerState.current.active = false;
    pointerState.current.pointerId = null;
    setIsDragging(false);

    // Quick click without dragging toggles zoom centered on cursor
    if (!ps.moved) {
      if (isZoomed) {
        resetZoom(true);
      } else {
        zoomToPoint(DEFAULT_ZOOM_SCALE, e.clientX, e.clientY, true);
      }
    }
  };

  // Multi-touch: 2-finger pinch zoom, 1-finger pan when zoomed, 1-finger swipe at 1x
  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      const t0 = e.touches[0];
      const t1 = e.touches[1];
      const dist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
      touchState.current = {
        ...touchState.current,
        mode: 'pinch',
        pinchStartDist: dist || 1,
        pinchStartScale: zoom.scale,
        pinchMidX: (t0.clientX + t1.clientX) / 2,
        pinchMidY: (t0.clientY + t1.clientY) / 2,
      };
      setIsAnimatingTransform(false);
      return;
    }

    if (e.touches.length === 1) {
      const t = e.touches[0];
      touchState.current = {
        ...touchState.current,
        mode: isZoomed ? 'pan' : 'swipe',
        startX: t.clientX,
        startY: t.clientY,
        originX: zoom.x,
        originY: zoom.y,
      };
    }
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    const ts = touchState.current;
    if (ts.mode === 'pinch' && e.touches.length === 2) {
      const t0 = e.touches[0];
      const t1 = e.touches[1];
      const dist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
      const nextScale = Math.max(
        MIN_SCALE,
        Math.min(MAX_SCALE, ts.pinchStartScale * (dist / ts.pinchStartDist))
      );
      const midX = (t0.clientX + t1.clientX) / 2;
      const midY = (t0.clientY + t1.clientY) / 2;
      zoomToPoint(nextScale, midX, midY, false);
      return;
    }

    if (ts.mode === 'pan' && e.touches.length === 1 && isZoomed) {
      const t = e.touches[0];
      const dx = t.clientX - ts.startX;
      const dy = t.clientY - ts.startY;
      setIsDragging(true);
      setIsAnimatingTransform(false);
      const clamped = clampPan(ts.originX + dx, ts.originY + dy, zoom.scale);
      setZoom((prev) => ({ ...prev, ...clamped }));
    }
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const ts = touchState.current;
    setIsDragging(false);

    if (ts.mode === 'pinch') {
      if (zoom.scale < 1.08) {
        resetZoom(true);
      }
      touchState.current.mode = 'none';
      return;
    }

    if (e.changedTouches.length === 1) {
      const t = e.changedTouches[0];
      const dx = t.clientX - ts.startX;
      const dy = t.clientY - ts.startY;
      const moved = Math.hypot(dx, dy);

      if (ts.mode === 'swipe') {
        if (moved < 8) {
          // Single clean tap zooms directly into tapped detail on mobile
          zoomToPoint(DEFAULT_ZOOM_SCALE, t.clientX, t.clientY, true);
        } else if (
          total > 1 &&
          Math.abs(dx) > 44 &&
          Math.abs(dx) > Math.abs(dy) * 1.2
        ) {
          if (dx < 0) goNext();
          else goPrev();
        }
      } else if (ts.mode === 'pan' && moved < 8) {
        // Single clean tap while zoomed smoothly returns to 1x
        resetZoom(true);
      }
    }

    touchState.current.mode = 'none';
  };

  const currentSlide = project
    ? project.slides[activeIndex] ?? project.slides[0]
    : null;
  const resolvedSrc =
    currentSlide && imgErrorIds[currentSlide.id] && currentSlide.fallbackSrc
      ? currentSlide.fallbackSrc
      : currentSlide?.src;

  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(total).padStart(2, '0');
  const zoomPercent = Math.round(zoom.scale * 100);

  return (
    <AnimatePresence>
      {project && currentSlide && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Visor ampliado de ${project.name}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: 'easeOut' }}
          onClick={onClose}
          className="fixed inset-0 z-50 h-[100dvh] w-full flex flex-col justify-between bg-[#05070C]/94 backdrop-blur-2xl overflow-hidden overscroll-none select-none"
        >
          {/* Ultra-subtle natural studio depth behind capture */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_48%_at_50%_46%,rgba(37,99,235,0.10)_0%,transparent_72%)]"
            aria-hidden="true"
          />

          {/* Clean, Uncluttered Top Bar */}
          <motion.header
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.1 : 0.22,
              ease: [0.16, 1, 0.3, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-20 w-full max-w-6xl mx-auto px-4 pt-3.5 sm:px-8 sm:pt-6 shrink-0"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px] sm:text-xs text-white/45 mb-0.5">
                  <span className="truncate">{project.solutionType}</span>
                  {total > 1 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums shrink-0">
                        {formattedIndex} / {formattedTotal}
                      </span>
                    </>
                  )}
                </div>
                <h3 className="font-display text-base sm:text-xl font-semibold text-white tracking-tight leading-snug truncate">
                  {project.name}
                </h3>
              </div>

              {/* Subtle Ghost Controls with clean percentage feedback when zoomed */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {isZoomed && (
                  <span className="text-[11px] font-mono tabular-nums text-white/60 mr-0.5">
                    {zoomPercent}%
                  </span>
                )}

                <button
                  type="button"
                  onClick={() =>
                    isZoomed
                      ? resetZoom(true)
                      : zoomToPoint(DEFAULT_ZOOM_SCALE, undefined, undefined, true)
                  }
                  aria-label={isZoomed ? 'Restablecer zoom' : 'Ampliar imagen'}
                  aria-pressed={isZoomed}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                    isZoomed
                      ? 'bg-white text-slate-950'
                      : 'bg-white/[0.06] hover:bg-white/[0.12] text-white/75 hover:text-white'
                  }`}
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
                  className="w-10 h-10 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-white/75 hover:text-white flex items-center justify-center transition-colors duration-200 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.header>

          {/* Center Hero Capture — GPU-accelerated Zoom-to-Point & Drag-to-Pan Stage */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.985 }}
            transition={{
              duration: shouldReduceMotion ? 0.1 : 0.24,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-3 py-2 sm:px-8 sm:py-4 flex flex-col items-center justify-center min-h-0"
          >
            <div
              ref={stageRef}
              onClick={(e) => e.stopPropagation()}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              style={{ touchAction: 'none' }}
              className={`relative rounded-xl sm:rounded-2xl bg-[#070A11] ring-1 ring-white/[0.08] shadow-[0_30px_90px_-15px_rgba(0,0,0,0.9)] overflow-hidden flex items-center justify-center ${
                isZoomed
                  ? isDragging
                    ? 'cursor-grabbing'
                    : 'cursor-grab'
                  : 'cursor-zoom-in'
              }`}
            >
              <div
                style={{
                  transform: `translate3d(${zoom.x}px, ${zoom.y}px, 0) scale(${zoom.scale})`,
                  transition:
                    isAnimatingTransform && !shouldReduceMotion
                      ? 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)'
                      : 'none',
                  willChange: 'transform',
                }}
                className="flex items-center justify-center"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    ref={imgRef}
                    key={currentSlide.id}
                    src={resolvedSrc}
                    alt={currentSlide.alt}
                    width={currentSlide.width}
                    height={currentSlide.height}
                    draggable={false}
                    onError={() =>
                      setImgErrorIds((prev) => ({
                        ...prev,
                        [currentSlide.id]: true,
                      }))
                    }
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0.08 : 0.16,
                      ease: 'easeOut',
                    }}
                    className="block w-auto max-w-full max-h-[52dvh] sm:max-h-[64dvh] lg:max-h-[68dvh] h-auto object-contain select-none"
                  />
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Clean Bottom Editorial Info & Widescreen Thumbnail Switcher */}
          <motion.footer
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.1 : 0.22,
              ease: [0.16, 1, 0.3, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-20 w-full max-w-6xl mx-auto px-4 pb-4 sm:px-8 sm:pb-6 shrink-0"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              {/* Concise Editorial Context */}
              <div className="min-w-0 max-w-xl text-center sm:text-left mx-auto sm:mx-0">
                <p className="text-xs font-medium text-white/85 mb-0.5">
                  {currentSlide.label}
                </p>
                <p className="text-[11px] sm:text-xs text-white/50 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Clean Widescreen Thumbnail Strip (zero arrows, zero oval pills) */}
              {total > 1 && (
                <div className="flex items-center justify-center sm:justify-end gap-2.5 overflow-x-auto overscroll-x-contain py-1 max-w-full shrink-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
                        onClick={() => selectSlide(idx)}
                        aria-label={`Ver captura: ${slide.label}`}
                        aria-current={isActive ? 'true' : 'false'}
                        className={`group/thumb relative w-24 sm:w-28 aspect-[21/10] rounded-lg overflow-hidden bg-[#070A11] transition-all duration-200 active:scale-95 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 ${
                          isActive
                            ? 'opacity-100 ring-2 ring-white/85 shadow-[0_8px_24px_rgba(0,0,0,0.65)]'
                            : 'opacity-40 hover:opacity-75 ring-1 ring-white/15'
                        }`}
                      >
                        <img
                          src={thumbSrc}
                          alt=""
                          className="w-full h-full object-cover object-top"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
