import { motion, useReducedMotion } from 'motion/react';
import { Target, Zap, HeartHandshake, Check, ArrowRight } from 'lucide-react';
import { scrollToSection } from '../utils/scroll';

export default function AboutUs() {
  const shouldReduceMotion = useReducedMotion();

  const metrics = [
    { value: '< 1s', label: 'Carga rápida', desc: 'Fluida en celulares' },
    { value: '0%', label: 'Comisiones', desc: 'Cobros 100% directos' },
    { value: '3–10d', label: 'Entrega ágil', desc: 'Avances desde el día 1' },
    { value: '1:1', label: 'Trato directo', desc: 'Soporte por WhatsApp' },
  ];

  const highlights = [
    'Desarrollo propio, sin plantillas genéricas lentas',
    'Comunicación directa con el equipo técnico',
    'Panel simple para editar precios y stock',
  ];

  const pillars = [
    {
      icon: Target,
      index: '01',
      title: 'Diseño pensado para vender',
      description:
        'Estructuras claras que generan confianza inmediata y guían al cliente directo a tu WhatsApp.',
      tag: 'Conversión',
    },
    {
      icon: Zap,
      index: '02',
      title: 'Ejecución rápida y sin vueltas',
      description:
        'Procesos cortos, entregas reales semana a semana y código optimizado desde el primer día.',
      tag: 'Velocidad',
    },
    {
      icon: HeartHandshake,
      index: '03',
      title: 'Acompañamiento post-lanzamiento',
      description:
        'Te capacitamos en minutos y quedamos disponibles por WhatsApp ante cualquier consulta o mejora.',
      tag: 'Soporte',
    },
  ];

  return (
    <section
      id="nosotros"
      className="relative py-14 sm:py-20 bg-black overflow-hidden border-t border-white/[0.04]"
    >
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Editorial Header + 2x2 Architectural Metrics Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-8 sm:mb-10">
          <motion.div
            data-section-title
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-wider text-blue-400 uppercase mb-2.5">
              Quiénes somos · ZENQO
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight mb-3 [text-wrap:balance]">
              Software y diseño web enfocado en hacer crecer tu negocio.
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xl [text-wrap:balance]">
              Ayudamos a comercios y empresas a transformar su presencia digital en un canal de ventas real: rápido, claro y sin intermediarios.
            </p>
          </motion.div>

          {/* Architectural 2x2 Stat Matrix */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.44,
              delay: shouldReduceMotion ? 0 : 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5 grid grid-cols-2 rounded-xl bg-[#080B12] border border-white/[0.08] overflow-hidden"
          >
            {metrics.map((m, idx) => (
              <div
                key={idx}
                className={`p-4 sm:p-5 border-white/[0.06] ${
                  idx % 2 === 0 ? 'border-r' : ''
                } ${idx < 2 ? 'border-b' : ''}`}
              >
                <span className="font-display font-bold tabular-nums text-xl sm:text-2xl text-white block mb-0.5 tracking-tight">
                  {m.value}
                </span>
                <span className="text-xs font-semibold text-blue-400 block">
                  {m.label}
                </span>
                <span className="text-[11px] text-slate-400 block mt-0.5">
                  {m.desc}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Asymmetric Grid: Executive Principle Card + Structured Method List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left Featured Card */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative rounded-xl bg-gradient-to-b from-[#0C1220] to-[#080B12] border border-blue-500/25 p-6 sm:p-7 flex flex-col justify-between overflow-hidden"
          >
            <div
              className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/45 to-transparent"
              aria-hidden="true"
            />

            <div>
              <span className="text-[11px] font-semibold tracking-wider text-blue-400 uppercase block mb-2">
                Nuestro enfoque
              </span>
              <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight leading-snug mb-2.5 [text-wrap:balance]">
                Tecnología simple de usar, sólida por dentro.
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-5">
                No vendemos soluciones enlatadas. Cada proyecto se construye a medida para que cargue al instante y te dé control total.
              </p>

              <ul className="space-y-2.5 mb-6">
                {highlights.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"
                  >
                    <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/[0.07]">
              <button
                type="button"
                onClick={() => scrollToSection('servicios')}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white hover:text-blue-400 transition-colors cursor-pointer group"
              >
                <span>Explorar servicios</span>
                <ArrowRight className="w-3.5 h-3.5 text-blue-400 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </motion.div>

          {/* Right Unified Pillars List */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.44,
              delay: shouldReduceMotion ? 0 : 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-7 rounded-xl bg-[#080B12] border border-white/[0.07] divide-y divide-white/[0.06] flex flex-col justify-between overflow-hidden"
          >
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-5 sm:p-6 flex items-start gap-4 hover:bg-white/[0.02] transition-colors duration-200 flex-1"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-display text-sm sm:text-base font-bold text-white tracking-tight">
                        {pillar.title}
                      </h3>
                      <span className="text-[11px] font-mono tabular-nums text-slate-500 shrink-0">
                        {pillar.index} · {pillar.tag}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
