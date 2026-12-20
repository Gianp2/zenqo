import { motion, useReducedMotion } from 'motion/react';
import { MonitorSmartphone, Zap, Sparkles } from 'lucide-react';

interface BenefitItem {
  title: string;
  desc: string;
  icon: typeof MonitorSmartphone;
}

const BENEFITS: BenefitItem[] = [
  {
    title: 'Diseño adaptable',
    desc: 'Perfecto en cualquier dispositivo.',
    icon: MonitorSmartphone,
  },
  {
    title: 'Rápido y eficiente',
    desc: 'Una experiencia fluida.',
    icon: Zap,
  },
  {
    title: 'A tu medida',
    desc: 'Pensado para tu negocio.',
    icon: Sparkles,
  },
];

export default function ShowcaseBanner() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative py-16 sm:py-24 bg-[#07090E] overflow-hidden">
      {/* Seamless soft radial ambient glow fading completely to transparent */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_65%_50%,rgba(37,99,235,0.065)_0%,rgba(37,99,235,0.02)_48%,transparent_80%)]"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col justify-center text-center lg:text-left"
          >
            {/* Header: Title and Subtitle */}
            <div className="space-y-3 mb-6 sm:mb-8">
              <h2 className="font-display text-[1.65rem] sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight leading-tight [text-wrap:balance]">
                Tu negocio, en todas las pantallas.
              </h2>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed [text-wrap:balance]">
                Soluciones digitales modernas, diseñadas para impulsar tu negocio.
              </p>
            </div>

            {/* Mobile-only Devices Presentation */}
            <div className="block lg:hidden my-4 sm:my-6">
              <div className="relative w-full max-w-sm mx-auto flex items-center justify-center">
                <img
                  src="/assets/optimized/pantallas-zenqo.webp"
                  alt="Sistemas web y aplicaciones móviles de ZENQO en laptop y smartphone"
                  width={669}
                  height={373}
                  loading="eager"
                  decoding="async"
                  className="w-full h-auto object-contain select-none drop-shadow-[0_14px_30px_rgba(0,0,0,0.85)]"
                />
              </div>
            </div>

            {/* 3 Compact Minimalist Benefits */}
            <div className="space-y-3">
              {BENEFITS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.35,
                      delay: shouldReduceMotion ? 0 : 0.08 + idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-center gap-3 text-left justify-center lg:justify-start"
                  >
                    <div className="w-9 h-9 rounded-xl bg-blue-400/[0.07] text-blue-400 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="text-sm">
                      <span className="font-semibold text-white">{item.title}</span>
                      <span className="text-slate-400"> — {item.desc}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Desktop-only Devices Column */}
          <motion.div
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.48, delay: shouldReduceMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex lg:col-span-6 items-center justify-center"
          >
            <div className="relative w-full max-w-lg lg:max-w-none flex items-center justify-center">
              <img
                src="/assets/optimized/pantallas-zenqo.webp"
                alt="Sistemas web y aplicaciones móviles de ZENQO en laptop y smartphone"
                width={669}
                height={373}
                loading="eager"
                decoding="async"
                className="w-full h-auto object-contain select-none drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
