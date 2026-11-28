import { motion, useReducedMotion } from 'motion/react';

export default function FloatingAstronaut() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative flex flex-col items-center justify-center py-2 px-3 select-none">
      {/* Soft blue cosmic aura behind the astronaut */}
      <div
        className="absolute w-44 h-44 rounded-full bg-[#008CFF]/18 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute w-28 h-28 rounded-full bg-[#00B8FF]/15 blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Floating Astronaut Motion Container */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, -8, 0],
                rotate: [-1.2, 1.2, -1.2],
              }
        }
        transition={{
          repeat: Infinity,
          duration: 4.8,
          ease: 'easeInOut',
        }}
        className="relative flex items-center justify-center"
      >
        <img
          src="/assets/optimized/astronauta-zenqo.webp"
          alt="Astronauta ZENQO con laptop flotante"
          width={560}
          height={617}
          loading="eager"
          decoding="async"
          className="w-36 sm:w-44 h-auto max-h-[175px] sm:max-h-[210px] object-contain filter drop-shadow-[0_12px_24px_rgba(0,140,255,0.35)] pointer-events-none"
        />
      </motion.div>

      {/* Subtle brand tag */}
      <div className="flex items-center gap-1.5 mt-1.5 text-[10px] font-mono tracking-widest text-blue-400/80 uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
        <span>ZENQO · DIGITAL LAB</span>
      </div>
    </div>
  );
}
