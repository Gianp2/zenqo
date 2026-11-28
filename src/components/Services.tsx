import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Globe,
  ShoppingBag,
  Cpu,
  MonitorSmartphone,
  Code2,
  ArrowRight,
  Check,
  Zap,
} from 'lucide-react';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dragState = useRef<{ isDown: boolean; startX: number; scrollLeft: number; dragged: boolean }>({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    dragged: false,
  });

  const services = [
    {
      id: 'paginas-web',
      icon: Globe,
      title: 'Páginas Web Profesionales',
      badge: 'Presencia digital',
      description:
        'Sitios rápidos y modernos diseñados para convertir visitas en consultas reales.',
      features: [
        'Carga en menos de 1 segundo',
        'Botón directo a WhatsApp',
        'Optimizada para Google y celulares',
      ],
    },
    {
      id: 'tiendas-catalogos',
      icon: ShoppingBag,
      title: 'Catálogo Web',
      badge: '0% comisiones',
      description:
        'Exhibí tus productos y recibí los pedidos armados directo en tu WhatsApp.',
      features: [
        'Carrito ágil conectado a WhatsApp',
        'Productos y categorías ilimitadas',
        '0% de comisiones por venta',
      ],
    },
    {
      id: 'sistemas-gestion',
      icon: Cpu,
      title: 'Sistemas de Gestión',
      badge: 'Control operativo',
      description:
        'Controlá inventario, ventas, caja y turnos sin planillas desordenadas.',
      features: [
        'Stock en tiempo real y alertas',
        'Caja diaria y facturación simple',
        'Acceso desde celular o PC',
      ],
    },
    {
      id: 'aplicaciones-web',
      icon: MonitorSmartphone,
      title: 'Aplicaciones Web',
      badge: 'Multiplataforma',
      description:
        'Plataformas online para conectar sucursales, equipos o clientes desde cualquier dispositivo.',
      features: [
        'Roles, permisos y alta seguridad',
        'Respaldo automático y acceso 24/7',
        'Escalable a tu medida',
      ],
    },
    {
      id: 'desarrollo-medida',
      icon: Code2,
      title: 'Otro desarrollo o programa',
      desktopTitle: '¿Buscás otro desarrollo o programa?',
      badge: 'Software a medida',
      inquiryTitle: 'Desarrollo o programa a medida',
      description:
        '¿Tenés una idea puntual, automatización o sistema interno? Lo desarrollamos desde cero.',
      features: [
        'Integraciones con APIs y sistemas',
        'Automatizaciones y procesos internos',
        'Asesoramiento técnico sin cargo',
      ],
      isCustom: true,
    },
  ];

  // Update active indicator dot accurately based on horizontal scroll position
  const handleScroll = useCallback(() => {
    const container = carouselRef.current;
    if (!container) return;

    const maxScroll = container.scrollWidth - container.clientWidth;
    if (maxScroll > 0 && container.scrollLeft >= maxScroll - 12) {
      setActiveIndex(services.length - 1);
      return;
    }

    const paddingLeft = parseFloat(window.getComputedStyle(container).paddingLeft) || 16;
    const currentLeft = container.scrollLeft + paddingLeft;

    let closestIndex = 0;
    let minDistance = Infinity;

    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      const distance = Math.abs(currentLeft - card.offsetLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  }, [services.length]);

  useEffect(() => {
    const container = carouselRef.current;
    if (!container) return;

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    container.addEventListener('scroll', onScroll, { passive: true });
    return () => container.removeEventListener('scroll', onScroll);
  }, [handleScroll]);

  // Horizontal-only smooth scroll when tapping indicator dots (never triggers vertical page jump)
  const scrollToIndex = (index: number) => {
    const container = carouselRef.current;
    const card = cardRefs.current[index];
    if (!container || !card) return;

    const paddingLeft = parseFloat(window.getComputedStyle(container).paddingLeft) || 16;
    const targetLeft = Math.max(0, card.offsetLeft - paddingLeft);

    container.scrollTo({
      left: targetLeft,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
    setActiveIndex(index);
  };

  // Optional mouse drag support so desktop testing in mobile viewport also works seamlessly
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = carouselRef.current;
    if (!container) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - container.offsetLeft,
      scrollLeft: container.scrollLeft,
      dragged: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = carouselRef.current;
    if (!container || !dragState.current.isDown) return;
    const x = e.pageX - container.offsetLeft;
    const walk = x - dragState.current.startX;
    if (Math.abs(walk) > 6) {
      if (!dragState.current.dragged) {
        dragState.current.dragged = true;
        container.style.scrollSnapType = 'none';
      }
      e.preventDefault();
      container.scrollLeft = dragState.current.scrollLeft - walk;
    }
  };

  const handleMouseUpOrLeave = () => {
    const container = carouselRef.current;
    if (dragState.current.isDown && container) {
      container.style.scrollSnapType = '';
    }
    dragState.current.isDown = false;
    if (dragState.current.dragged) {
      window.setTimeout(() => {
        dragState.current.dragged = false;
      }, 60);
    }
  };

  return (
    <section id="servicios" className="relative py-14 sm:py-20 bg-[#0A0D15] border-y border-white/[0.06] overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          data-section-title
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4"
        >
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-400 uppercase mb-2">
              <span>Qué hacemos · Servicios</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight [text-wrap:balance]">
              Soluciones digitales pensadas para hacer crecer tu negocio.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed [text-wrap:balance]">
            Desarrollos rápidos y a medida. Pagás solo por lo que necesitás.
          </p>
        </motion.div>

        {/* ========================================================================= */}
        {/* MOBILE CAROUSEL: NATIVE TOUCH SWIPE (~15% PEEK) + SNAP ALIGNMENT (< md)   */}
        {/* ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="md:hidden -mx-4 sm:-mx-6"
        >
          <div
            ref={carouselRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
            style={{ touchAction: 'pan-x pan-y', WebkitOverflowScrolling: 'touch' }}
            className="flex overflow-x-auto snap-x snap-mandatory overscroll-x-contain pb-4 pt-1 px-4 sm:px-6 gap-3.5 cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label="Carrusel de servicios ZENQO"
          >
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`w-[82vw] max-w-[330px] shrink-0 snap-start scroll-ml-4 sm:scroll-ml-6 rounded-xl p-5 flex flex-col justify-between select-none border ${
                    service.isCustom
                      ? 'bg-[#0D1320] border-blue-500/30'
                      : 'bg-[#0B0F18] border-white/[0.08]'
                  }`}
                >
                  <div>
                    {/* Card Top: Icon & Clean Editorial Index */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-blue-400">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-mono tabular-nums text-slate-400">
                        0{idx + 1} · {service.badge}
                      </span>
                    </div>

                    {/* Service Title */}
                    <h3 className="font-display text-lg font-bold text-white mb-2 tracking-tight">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-slate-400 leading-relaxed mb-4">
                      {service.description}
                    </p>

                    {/* Feature Checklist */}
                    <div className="space-y-2 mb-5 pt-3.5 border-t border-white/[0.06]">
                      {service.features.map((feat, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                          <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="pt-3.5 border-t border-white/[0.06] flex items-center justify-between">
                    <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-blue-400" />
                      <span>{service.isCustom ? 'Contanos tu idea' : 'A medida'}</span>
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        if (dragState.current.dragged) {
                          e.preventDefault();
                          dragState.current.dragged = false;
                          return;
                        }
                        onSelectService(service.inquiryTitle || service.title);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-all cursor-pointer active:scale-[0.98] whitespace-nowrap"
                    >
                      <span>{service.isCustom ? 'Consultar idea' : 'Consultar'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
            {/* Right-end spacer so last card scrolls smoothly */}
            <div className="w-1 shrink-0" aria-hidden="true" />
          </div>

          {/* Centered Navigation Dots */}
          <div
            className="flex items-center justify-center gap-2 mt-2 select-none"
            aria-label="Indicadores de carrusel"
          >
            {services.map((service, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => scrollToIndex(idx)}
                  aria-label={`Ver servicio: ${service.title}`}
                  className="p-2 -m-1 focus:outline-none cursor-pointer flex items-center justify-center"
                >
                  <span
                    className={`block transition-all duration-300 rounded-full ${
                      isActive
                        ? 'w-6 h-1.5 bg-blue-600'
                        : 'w-1.5 h-1.5 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* ========================================================================= */}
        {/* DESKTOP / TABLET GRID (>= md)                                             */}
        {/* ========================================================================= */}
        <div className="hidden md:grid md:grid-cols-2 gap-5 sm:gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon;

            if (service.isCustom) {
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.42, delay: shouldReduceMotion ? 0 : idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="md:col-span-2 relative rounded-xl bg-[#0D1320] border border-blue-500/25 hover:border-blue-500/45 p-6 transition-colors duration-200 flex flex-col lg:flex-row lg:items-center justify-between gap-6 group"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 transition-colors duration-200 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-mono tabular-nums text-blue-400">
                        0{idx + 1} · {service.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-1.5 tracking-tight">
                      {service.desktopTitle || service.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-2xl mb-4">
                      {service.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                      {service.features.map((feat, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                          <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center lg:flex-col lg:items-end justify-between gap-3 pt-4 lg:pt-0 lg:pl-6 border-t lg:border-t-0 lg:border-l border-white/[0.06] shrink-0">
                    <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-blue-400" />
                      <span>Contanos tu proyecto</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectService(service.inquiryTitle || service.title)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-all cursor-pointer active:scale-[0.98] whitespace-nowrap"
                    >
                      <span>Consultar desarrollo</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              );
            }

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: shouldReduceMotion ? 0 : idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-xl bg-[#0B0F18] border border-white/[0.08] p-5 sm:p-6 hover:border-white/[0.18] transition-colors duration-200 flex flex-col justify-between group"
              >
                <div>
                  {/* Card Top */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 transition-colors duration-200">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-mono tabular-nums text-slate-400">
                      0{idx + 1} · {service.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-2 tracking-tight">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Feature Checklist */}
                  <div className="space-y-2 mb-5 pt-3.5 border-t border-white/[0.06]">
                    {service.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <div className="pt-3.5 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-blue-400" />
                    <span>Presupuesto a medida</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-all cursor-pointer active:scale-[0.98] whitespace-nowrap"
                  >
                    <span>Consultar</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
