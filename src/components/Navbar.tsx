import { useState, useEffect, useCallback } from 'react';
import { X, ArrowRight, ArrowUpRight, Instagram } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import ZenqoLogo from './ZenqoLogo';
import { scrollToSection } from '../utils/scroll';

interface NavbarProps {
  onOpenContact: () => void;
}

interface NavItem {
  id: string;
  index: string;
  label: string;
  href: string;
}

const NAV_LINKS: NavItem[] = [
  { id: 'inicio', index: '01', label: 'Inicio', href: '#inicio' },
  { id: 'nosotros', index: '02', label: 'Quiénes somos', href: '#nosotros' },
  { id: 'proyectos', index: '03', label: 'Proyectos', href: '#proyectos' },
  { id: 'servicios', index: '04', label: 'Servicios', href: '#servicios' },
  { id: 'cotizador', index: '05', label: 'Cotizador', href: '#cotizador' },
  { id: 'faq', index: '06', label: 'Preguntas frecuentes', href: '#faq' },
];

export default function Navbar({ onOpenContact }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const shouldReduceMotion = useReducedMotion();

  // Detect scroll & active section cleanly (works seamlessly even with lazy-loaded sections)
  useEffect(() => {
    let prevScrolled = false;
    let rafId: number | null = null;

    const updateOnScroll = () => {
      rafId = null;
      const scrollY = window.scrollY;
      const isNowScrolled = scrollY > 20;
      if (isNowScrolled !== prevScrolled) {
        prevScrolled = isNowScrolled;
        setIsScrolled(isNowScrolled);
      }

      const probeY = window.innerHeight * 0.35;
      let currentId = 'inicio';
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          currentId = item.id;
        }
      }
      setActiveSection(currentId);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Lock scroll when drawer is open
  useEffect(() => {
    if (!isOpen) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [isOpen]);

  // Close drawer on Escape
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    },
    [isOpen]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    // Immediately unlock scroll so smooth scrolling works reliably on mobile & desktop
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    setIsOpen(false);
    window.requestAnimationFrame(() => {
      scrollToSection(href);
    });
  };

  const cubicEase = [0.22, 1, 0.36, 1] as const;

  return (
    <>
      {/* ================= HEADER ================= */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
          isScrolled
            ? 'bg-[#07090E]/90 backdrop-blur-md border-b border-white/[0.06] py-3'
            : 'bg-transparent py-4 sm:py-5 border-b border-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 items-center">
            {/* Zone 1: Minimalist Hamburger Trigger (LEFT) */}
            <div className="flex items-center justify-start">
              <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className="group inline-flex items-center gap-2.5 py-2 pr-3 pl-1 -ml-1 rounded-lg text-slate-300 hover:text-white transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 min-h-[40px]"
                aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú de navegación'}
                aria-expanded={isOpen}
                aria-controls="zenqo-navigation-drawer"
              >
                <span className="w-5 h-3.5 relative flex flex-col justify-between" aria-hidden="true">
                  <motion.span
                    animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.2, ease: 'easeInOut' }}
                    className="w-5 h-[1.5px] bg-current rounded-full origin-center"
                  />
                  <motion.span
                    animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                    transition={{ duration: 0.15, ease: 'easeInOut' }}
                    className="w-3.5 h-[1.5px] bg-current rounded-full group-hover:w-5 transition-all duration-200"
                  />
                  <motion.span
                    animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                    transition={{ duration: 0.2, ease: 'easeInOut' }}
                    className="w-5 h-[1.5px] bg-current rounded-full origin-center"
                  />
                </span>

                <span className="hidden sm:inline-block text-xs font-medium tracking-wide text-slate-300 group-hover:text-white transition-colors whitespace-nowrap shrink-0">
                  Menú
                </span>
              </button>
            </div>

            {/* Zone 2: Official ZENQO Logo (CENTER) */}
            <div className="flex items-center justify-center">
              <a
                href="#inicio"
                onClick={(e) => handleLinkClick(e, '#inicio')}
                className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg transition-opacity hover:opacity-90"
                aria-label="ZENQO - Ir al inicio"
              >
                <ZenqoLogo size="md" />
              </a>
            </div>

            {/* Zone 3: Desktop-only clean Instagram link (Hidden on mobile to keep mobile header uncluttered) */}
            <div className="flex items-center justify-end">
              <a
                href="https://www.instagram.com/zenqo.ar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram oficial de ZENQO (@zenqo.ar)"
                className="hidden sm:inline-flex items-center gap-2 py-1.5 px-2.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>@zenqo.ar</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ================= CLEAN STUDIO NAVIGATION DRAWER ================= */}
      <AnimatePresence>
        {isOpen && (
          <div
            id="zenqo-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación ZENQO"
            className="fixed inset-0 z-50 overflow-hidden"
          >
            {/* Subtle Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0.1 : 0.22, ease: 'easeOut' }}
              onClick={() => setIsOpen(false)}
              onTouchMove={(e) => e.preventDefault()}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm cursor-pointer"
              aria-hidden="true"
            />

            {/* Drawer Panel */}
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: shouldReduceMotion ? 0.1 : 0.3, ease: cubicEase }}
              className="relative z-10 w-[84vw] max-w-[330px] h-[100dvh] bg-[#080B12] border-r border-white/[0.08] shadow-[16px_0_48px_rgba(0,0,0,0.85)] flex flex-col text-white"
            >
              {/* Top Bar: Brand + Single Clean Close Button */}
              <div className="px-6 py-4 sm:py-5 flex items-center justify-between border-b border-white/[0.06] shrink-0">
                <ZenqoLogo size="sm" />
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="w-9 h-9 -mr-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] flex items-center justify-center transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  aria-label="Cerrar menú"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Main Navigation List: Clean Editorial Rows (Zero heavy button-cards) */}
              <div className="flex-1 overflow-y-auto px-6 py-7 flex flex-col justify-between min-h-0 gap-8">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-slate-500 mb-3">
                    Secciones
                  </p>

                  <nav className="divide-y divide-white/[0.05]" aria-label="Navegación principal">
                    {NAV_LINKS.map((item) => {
                      const isActive = activeSection === item.id;

                      return (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={(e) => handleLinkClick(e, item.href)}
                          className="group relative flex items-center justify-between py-3.5 transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:text-white"
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <span
                              className={`font-mono text-[11px] tabular-nums transition-colors ${
                                isActive ? 'text-blue-400 font-semibold' : 'text-slate-500 group-hover:text-slate-300'
                              }`}
                            >
                              {item.index}
                            </span>

                            <span
                              className={`text-[15px] tracking-tight truncate transition-colors ${
                                isActive
                                  ? 'text-white font-semibold'
                                  : 'text-slate-300 font-medium group-hover:text-white'
                              }`}
                            >
                              {item.label}
                            </span>
                          </div>

                          <div className="flex items-center shrink-0">
                            {isActive ? (
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" aria-hidden="true" />
                            ) : (
                              <ArrowUpRight className="w-3.5 h-3.5 text-slate-600 opacity-0 group-hover:opacity-100 group-hover:text-slate-300 transition-all duration-150" />
                            )}
                          </div>
                        </a>
                      );
                    })}
                  </nav>
                </div>

                {/* Bottom Block: Single Primary Action + Quiet Metadata Links */}
                <div className="pt-6 border-t border-white/[0.06] space-y-4">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-slate-500 mb-3">
                      Contacto directo
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setIsOpen(false);
                        onOpenContact();
                      }}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] active:scale-[0.98] transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 whitespace-nowrap"
                    >
                      <span>Hablemos de tu proyecto</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                    <a
                      href="https://www.instagram.com/zenqo.ar"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      <span>@zenqo.ar</span>
                    </a>
                    <span className="text-slate-600" aria-hidden="true">·</span>
                    <span className="text-slate-500">Santa Fe, AR</span>
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
