import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import {
  Globe,
  ShoppingBag,
  Cpu,
  MonitorSmartphone,
  Check,
  Clock,
  ShieldCheck,
  ArrowRight,
  SlidersHorizontal,
} from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

interface SolutionType {
  id: string;
  title: string;
  badge: string;
  description: string;
  baseDays: string;
  icon: typeof Globe;
  defaultFeatures: string[];
}

interface FeatureOption {
  id: string;
  label: string;
  tag: string;
  description: string;
}

export default function ProjectEstimator() {
  const shouldReduceMotion = useReducedMotion();

  const solutionTypes: SolutionType[] = [
    {
      id: 'web',
      title: 'Página Web',
      badge: 'Presencia digital',
      description: 'Presencia profesional.',
      baseDays: '3 - 5 días hábiles',
      icon: Globe,
      defaultFeatures: ['seo_google', 'admin_panel'],
    },
    {
      id: 'ecommerce',
      title: 'Catálogo Web',
      badge: '0% comisiones',
      description: 'Pedidos por WhatsApp.',
      baseDays: '5 - 7 días hábiles',
      icon: ShoppingBag,
      defaultFeatures: ['whatsapp_orders', 'admin_panel', 'stock_control'],
    },
    {
      id: 'sistema',
      title: 'Sistema de Gestión',
      badge: 'Control operativo',
      description: 'Controlá tu negocio.',
      baseDays: '7 - 12 días hábiles',
      icon: Cpu,
      defaultFeatures: ['admin_panel', 'stock_control', 'client_database'],
    },
    {
      id: 'app',
      title: 'Aplicación Web',
      badge: 'Multiplataforma',
      description: 'Accedé desde cualquier lugar.',
      baseDays: '10 - 15 días hábiles',
      icon: MonitorSmartphone,
      defaultFeatures: ['admin_panel', 'client_database', 'booking'],
    },
  ];

  const featureOptions: FeatureOption[] = [
    {
      id: 'whatsapp_orders',
      label: 'Pedidos por WhatsApp',
      tag: 'Ventas',
      description: 'Recibí pedidos fácilmente.',
    },
    {
      id: 'admin_panel',
      label: 'Panel de gestión',
      tag: 'Gestión',
      description: 'Administrá tu negocio.',
    },
    {
      id: 'stock_control',
      label: 'Control de stock',
      tag: 'Inventario',
      description: 'Gestioná tu inventario.',
    },
    {
      id: 'booking',
      label: 'Turnos y reservas',
      tag: 'Agenda',
      description: 'Organizá tus citas.',
    },
    {
      id: 'seo_google',
      label: 'Posicionamiento web',
      tag: 'Google',
      description: 'Mejorá tu presencia en Google.',
    },
    {
      id: 'client_database',
      label: 'Registro de clientes',
      tag: 'Clientes',
      description: 'Organizá tus contactos.',
    },
  ];

  const [selectedSolution, setSelectedSolution] = useState<string>('ecommerce');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'whatsapp_orders',
    'admin_panel',
    'stock_control',
  ]);

  // Direct element refs for measuring scroll progression
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);

  // Track progress of incoming cards to apply smooth scaling and depth
  const { scrollYProgress: card2Progress } = useScroll({
    target: card2Ref,
    offset: ['start end', 'start start'],
  });

  const { scrollYProgress: card3Progress } = useScroll({
    target: card3Ref,
    offset: ['start end', 'start start'],
  });

  // Card 1 scales down gently from 1 -> 0.95 (Card 2) -> 0.90 (Card 3)
  const card1Scale = useTransform(
    [card2Progress, card3Progress],
    ([p2, p3]: number[]) => {
      if (shouldReduceMotion) return 1;
      return Math.max(0.90, 1 - p2 * 0.05 - p3 * 0.05);
    }
  );

  const card1Opacity = useTransform(
    [card2Progress, card3Progress],
    ([p2, p3]: number[]) => {
      if (shouldReduceMotion) return 1;
      return Math.max(0.70, 1 - p2 * 0.20 - p3 * 0.10);
    }
  );

  // Card 2 scales down gently from 1 -> 0.95 when Card 3 arrives
  const card2Scale = useTransform(card3Progress, (p3: number) => {
    if (shouldReduceMotion) return 1;
    return Math.max(0.95, 1 - p3 * 0.05);
  });

  const card2Opacity = useTransform(card3Progress, (p3: number) => {
    if (shouldReduceMotion) return 1;
    return Math.max(0.80, 1 - p3 * 0.20);
  });

  const handleSelectSolution = (sol: SolutionType) => {
    setSelectedSolution(sol.id);
    setSelectedFeatures(sol.defaultFeatures);
  };

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const currentSolution =
    solutionTypes.find((s) => s.id === selectedSolution) || solutionTypes[0];

  const selectedFeaturesLabels = featureOptions
    .filter((f) => selectedFeatures.includes(f.id))
    .map((f) => f.label);

  const generateWhatsappUrl = () => {
    const text = `Hola ZENQO! Estuve usando el cotizador de la web para planificar mi proyecto:
- Solución: ${currentSolution.title}
- Plazo estimado: ${currentSolution.baseDays}
- Módulos de interés: ${
      selectedFeaturesLabels.length > 0
        ? selectedFeaturesLabels.join(', ')
        : 'A coordinar según necesidad'
    }

¿Podrían brindarme una cotización formal y asesoramiento para mi negocio?`;

    return `https://wa.me/5493471417071?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="cotizador" className="relative py-14 sm:py-20 bg-[#090C12] border-t border-white/[0.06]">
      <div className="relative max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          data-section-title
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="max-w-xl mx-auto text-center mb-6 sm:mb-10"
        >
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 uppercase tracking-wider mb-2">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Simulador de proyecto</span>
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight mb-2 [text-wrap:balance]">
            Configurá tu proyecto en simples pasos.
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md mx-auto [text-wrap:balance]">
            Elegí la base, sumá funciones y pedí tu presupuesto directo por WhatsApp.
          </p>
        </motion.div>

        {/* 
          TRUE STACKING CARDS DECK:
          All 3 cards are direct siblings inside this shared container.
          - Card 1 sticks at top-18 sm:top-24 (z-10)
          - Card 2 sticks at top-22 sm:top-28 (z-20) and slides directly OVER Card 1
          - Card 3 sticks at top-26 sm:top-32 (z-30) and slides directly OVER Card 2
        */}
        <div className="relative pb-16 sm:pb-24">
          
          {/* ========================================================================= */}
          {/* CARD 1: PASO 1 - TIPO DE SOLUCIÓN */}
          {/* ========================================================================= */}
          <div
            id="card-paso-1"
            ref={card1Ref}
            className="sticky top-18 sm:top-24 z-10 mb-20 sm:mb-28 will-change-transform"
          >
            <motion.div
              style={{
                scale: card1Scale,
                opacity: card1Opacity,
                transformOrigin: 'top center',
              }}
              className="rounded-xl sm:rounded-2xl bg-[#0D121D] border border-white/[0.08] p-4 sm:p-6 shadow-[0_12px_36px_rgba(0,0,0,0.65)]"
            >
              {/* Header Card 1 */}
              <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-white/[0.06]">
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-md bg-blue-600 text-white text-[10px] font-bold tabular-nums flex items-center justify-center">
                    1
                  </span>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-white tracking-tight">
                      ¿Qué tipo de solución necesitás?
                    </h3>
                    <p className="text-[10px] text-slate-400 hidden sm:block">
                      Paso 1 de 3 · Seleccioná la base que mejor se adapta a tu negocio
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                  {currentSolution.badge}
                </span>
              </div>

              {/* Solution Options Grid: 1 col on small phones, 2 cols on wider screens */}
              <div className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-2 sm:gap-2.5 mb-3.5">
                {solutionTypes.map((sol) => {
                  const Icon = sol.icon;
                  const isSelected = selectedSolution === sol.id;
                  return (
                    <button
                      key={sol.id}
                      type="button"
                      onClick={() => handleSelectSolution(sol)}
                      className={`text-left p-2.5 sm:p-3 rounded-lg border transition-colors duration-150 cursor-pointer relative flex flex-col justify-between active:scale-[0.99] ${
                        isSelected
                          ? 'bg-blue-600/15 border-blue-500/70 text-white'
                          : 'bg-[#121826] border-white/[0.06] hover:border-white/[0.16] text-slate-300'
                      }`}
                    >
                      <div className="w-full">
                        <div className="flex items-center justify-between mb-1.5">
                          <div
                            className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors shrink-0 ${
                              isSelected
                                ? 'bg-blue-600 text-white shadow-sm'
                                : 'bg-white/[0.04] text-slate-400'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </div>

                          <div
                            className={`w-3.5 h-3.5 rounded-full flex items-center justify-center border transition-colors shrink-0 ${
                              isSelected
                                ? 'bg-blue-600 border-blue-500 text-white'
                                : 'border-white/20'
                            }`}
                          >
                            {isSelected && <Check className="w-2 h-2 stroke-[3]" />}
                          </div>
                        </div>

                        <h4 className="font-display text-xs sm:text-sm font-bold text-white line-clamp-2 leading-snug mb-0.5">
                          {sol.title}
                        </h4>

                        <p className="text-[10px] sm:text-[11px] text-slate-400 leading-snug mb-2">
                          {sol.description}
                        </p>
                      </div>

                      <div className="pt-1.5 border-t border-white/[0.04] text-[9px] sm:text-[10px] text-slate-400 font-mono flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5 text-blue-400 shrink-0" />
                        <span>{sol.baseDays}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Card 1 Hint */}
              <div className="pt-2.5 border-t border-white/[0.06] flex items-center justify-between gap-2">
                <span className="text-[10px] sm:text-[11px] text-slate-400 flex items-center gap-1.5 truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                  <span className="truncate">Selección: <strong className="text-white">{currentSolution.title}</strong></span>
                </span>
                <span className="text-[10px] text-slate-500 hidden sm:inline">
                  Deslizá para sumar funciones
                </span>
              </div>
            </motion.div>
          </div>

          {/* ========================================================================= */}
          {/* CARD 2: PASO 2 - FUNCIONALIDADES (SLIDES OVER CARD 1) */}
          {/* ========================================================================= */}
          <div
            id="card-paso-2"
            ref={card2Ref}
            className="sticky top-22 sm:top-28 z-20 mb-20 sm:mb-28 will-change-transform"
          >
            <motion.div
              style={{
                scale: card2Scale,
                opacity: card2Opacity,
                transformOrigin: 'top center',
              }}
              className="rounded-xl sm:rounded-2xl bg-[#0D121D] border border-white/[0.1] border-t border-t-blue-500/50 p-4 sm:p-6 shadow-[0_-14px_34px_rgba(0,0,0,0.85),0_12px_30px_rgba(0,0,0,0.65)]"
            >
              {/* Header Card 2 */}
              <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-white/[0.06]">
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-md bg-blue-600 text-white text-[10px] font-bold tabular-nums flex items-center justify-center">
                    2
                  </span>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-white tracking-tight">
                      Elegí las funcionalidades deseadas
                    </h3>
                    <p className="text-[10px] text-slate-400 hidden sm:block">
                      Paso 2 de 3 · Activá o desactivá los módulos para tu propuesta
                    </p>
                  </div>
                </div>

                <span className="text-[10px] font-mono tabular-nums text-blue-400 font-medium">
                  {selectedFeatures.length} activas
                </span>
              </div>

              {/* Feature Options Grid: 1 col on small phones, 2 cols on wider screens */}
              <div className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-2 sm:gap-2.5 mb-3.5">
                {featureOptions.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat.id);
                  return (
                    <div
                      key={feat.id}
                      onClick={() => toggleFeature(feat.id)}
                      className={`p-2.5 sm:p-3 rounded-lg border transition-colors duration-150 cursor-pointer flex items-start gap-2.5 select-none active:scale-[0.99] ${
                        isChecked
                          ? 'bg-blue-600/15 border-blue-500/65 text-white'
                          : 'bg-[#121826] border-white/[0.06] hover:border-white/[0.14] text-slate-300'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded mt-0.5 shrink-0 flex items-center justify-center border transition-colors ${
                          isChecked
                            ? 'bg-blue-600 border-blue-500 text-white'
                            : 'border-white/20'
                        }`}
                      >
                        {isChecked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1 mb-0.5">
                          <span
                            className={`text-xs sm:text-[13px] font-semibold leading-snug line-clamp-2 ${
                              isChecked ? 'text-white' : 'text-slate-200'
                            }`}
                          >
                            {feat.label}
                          </span>
                        </div>
                        <p className="text-[10px] sm:text-[11px] text-slate-400 leading-snug">
                          {feat.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* ========================================================================= */}
          {/* CARD 3: PASO 3 - PROPUESTA ESTIMADA (SLIDES OVER CARD 2, TOPS FULL FOCUS) */}
          {/* ========================================================================= */}
          <div
            id="card-paso-3"
            ref={card3Ref}
            className="sticky top-26 sm:top-32 z-30 will-change-transform"
          >
            <motion.div
              style={{
                transformOrigin: 'top center',
              }}
              className="rounded-xl sm:rounded-2xl bg-[#0E1422] border border-blue-500/35 border-t border-t-blue-400/70 p-4 sm:p-6 shadow-[0_-18px_42px_rgba(0,0,0,0.9),0_12px_30px_rgba(0,0,0,0.65)] relative overflow-hidden"
            >
              {/* Header Card 3 */}
              <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-white/[0.06]">
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-md bg-blue-600 text-white text-[10px] font-bold tabular-nums flex items-center justify-center">
                    3
                  </span>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-white tracking-tight">
                      Tu propuesta estimada lista
                    </h3>
                    <p className="text-[10px] text-slate-400 hidden sm:block">
                      Paso 3 de 3 · Resumen y contacto directo por WhatsApp
                    </p>
                  </div>
                </div>

              </div>

              {/* 2-Column Content Layout */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 mb-3.5 items-stretch">
                {/* Left Side: Solution & Selected Features */}
                <div className="sm:col-span-7 space-y-2">
                  <div className="p-2.5 rounded-lg bg-[#141B2B] border border-white/[0.07] flex items-center justify-between">
                    <div>
                      <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400 block">
                        Solución seleccionada
                      </span>
                      <h4 className="font-display text-xs sm:text-sm font-bold text-white">
                        {currentSolution.title}
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono text-blue-400">
                      {currentSolution.badge}
                    </span>
                  </div>

                  {/* Delivery Timeline Card */}
                  <div className="p-2.5 rounded-lg bg-[#121826] border border-white/[0.07] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-md bg-blue-600/20 flex items-center justify-center text-blue-400">
                        <Clock className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 block">Tiempo estimado de entrega:</span>
                        <span className="font-mono tabular-nums text-xs font-bold text-white">
                          {currentSolution.baseDays}
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-slate-300">
                      Plazo estimado
                    </span>
                  </div>

                  {/* Features List */}
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase tracking-wide block mb-1">
                      Módulos incluidos ({selectedFeatures.length})
                    </span>
                    {selectedFeatures.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto pr-1">
                        {selectedFeaturesLabels.map((label, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#141B2B] border border-white/[0.06] text-[10px] sm:text-[11px] text-slate-300"
                          >
                            <Check className="w-2.5 h-2.5 text-blue-400 shrink-0" />
                            <span>{label}</span>
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[10px] text-slate-400 italic">
                        Sin módulos adicionales seleccionados
                      </p>
                    )}
                  </div>
                </div>

                {/* Right Side: Guarantees & CTA Button */}
                <div className="sm:col-span-5 flex flex-col justify-between p-3 rounded-lg bg-[#121826] border border-white/[0.06]">
                  <div className="space-y-1.5 mb-3 text-[10px] text-slate-300">
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>0% comisiones sobre ventas</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>Panel autogestionable</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>Soporte directo por WhatsApp</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-center sm:items-stretch">
                    <a
                      href={generateWhatsappUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex sm:flex px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-all duration-150 items-center justify-center gap-2 cursor-pointer group active:scale-[0.98] text-center mb-1.5 whitespace-nowrap"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Pedir por WhatsApp</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </a>

                    <p className="text-[10px] text-center text-slate-400">
                      Respuesta rápida · Sin costo
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
