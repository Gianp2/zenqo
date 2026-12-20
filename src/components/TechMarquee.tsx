import { motion, useReducedMotion } from 'motion/react';

export default function TechMarquee() {
  const shouldReduceMotion = useReducedMotion();

  const items = [
    'Sitios web de alta conversión',
    'Catálogos con pedidos a WhatsApp',
    '0% comisiones por venta',
    'Sistemas de gestión a medida',
    'Carga en menos de 1 segundo',
    'Control de stock en tiempo real',
    'Diseño 100% adaptable a celulares',
    'Acompañamiento y soporte directo',
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative py-3.5 sm:py-4 bg-[#090D16] border-y border-white/[0.05] overflow-hidden select-none"
    >
      {/* Subtle edge fade overlays */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-[#07090E] to-transparent z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-[#07090E] to-transparent z-10"
        aria-hidden="true"
      />

      {/* Marquee Track */}
      <div className="flex w-max">
        <div
          className={`flex items-center gap-8 whitespace-nowrap ${
            shouldReduceMotion ? '' : 'animate-marquee'
          }`}
        >
          {items.concat(items).map((text, idx) => (
            <div key={idx} className="flex items-center gap-8">
              <span className="text-xs sm:text-sm font-medium tracking-wide text-slate-400 hover:text-slate-200 transition-colors flex items-center gap-3">
                <span className="w-1 h-1 rounded-full bg-blue-400/70 shrink-0" />
                <span>{text}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
