import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Clock, ShieldCheck } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

export default function LaunchBanner() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative py-16 sm:py-24 bg-black overflow-hidden">
      {/* Seamless soft radial ambient glow fading completely to transparent */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_55%_at_35%_50%,rgba(37,99,235,0.10)_0%,rgba(37,99,235,0.03)_48%,transparent_80%)]"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Mascot */}
          <motion.div
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-center justify-center order-2 lg:order-1"
          >
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: [0, -7, 0],
                    }
              }
              transition={{
                repeat: Infinity,
                duration: 5.5,
                ease: 'easeInOut',
              }}
              className="relative flex items-center justify-center select-none"
            >
              <div
                className="absolute w-72 h-72 bg-[radial-gradient(circle_closest-side,rgba(37,99,235,0.16)_0%,rgba(37,99,235,0.05)_55%,transparent_100%)] pointer-events-none"
                aria-hidden="true"
              />

              <img
                src="/assets/optimized/astronauta-zenqo.webp"
                alt="Mascota astronauta ZENQO con laptop"
                width={560}
                height={617}
                loading="eager"
                decoding="async"
                className="w-44 sm:w-56 md:w-60 h-auto object-contain filter drop-shadow-[0_16px_28px_rgba(0,0,0,0.75)] pointer-events-none"
              />
            </motion.div>
          </motion.div>

          {/* Right Column: Pitch & Actions */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-5 order-1 lg:order-2 text-center lg:text-left"
          >
            <p className="text-xs font-semibold tracking-wider text-blue-400 uppercase">
              El momento de dar el paso es hoy
            </p>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight [text-wrap:balance]">
              ¿Listo para hacer despegar tu negocio?
            </h2>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0 [text-wrap:balance]">
              Tu página web o catálogo con WhatsApp listo en 3 a 7 días, con trato directo y 0% comisiones.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs text-slate-300">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-blue-400" />
                <span>3 a 7 días hábiles</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                <span>0% comisiones</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="https://wa.me/5493471417071?text=Hola%20ZENQO!%20Quiero%20hacer%20despegar%20mi%20negocio%20con%20una%20soluci%C3%B3n%20digital."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-all duration-150 cursor-pointer group active:scale-[0.98] whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Empezar por WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
