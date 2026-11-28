import { motion, useReducedMotion } from 'motion/react';
import { Instagram, ArrowUp } from 'lucide-react';
import ZenqoLogo from './ZenqoLogo';
import WhatsAppIcon from './WhatsAppIcon';
import { scrollToSection } from '../utils/scroll';

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Quiénes somos', href: '#nosotros' },
    { label: 'Proyectos', href: '#proyectos' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Cotizador', href: '#cotizador' },
    { label: 'Preguntas', href: '#faq' },
  ];

  return (
    <footer className="bg-black border-t border-white/[0.04] py-12 text-[#D9DDE6] text-xs">
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center"
      >
        
        {/* Logo ZENQO centrado al medio */}
        <div className="mb-6 flex justify-center">
          <ZenqoLogo size="md" />
        </div>

        {/* Enlaces de navegación centrados */}
        <nav className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs text-slate-400 mb-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.href);
              }}
              className="hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Redes sociales y botón volver arriba */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <a
            href="https://wa.me/5493471417071?text=Hola%20ZENQO!%20Quiero%20hacer%20una%20consulta."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp ZENQO"
            className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-slate-400 hover:text-white hover:border-white/25 transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
          </a>
          <a
            href="https://www.instagram.com/zenqo.ar"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram @zenqo.ar"
            className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-slate-400 hover:text-white hover:border-white/25 transition-colors"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-slate-400 hover:text-white hover:border-white/25 transition-colors cursor-pointer focus:outline-none"
            aria-label="Volver arriba"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Quiet copyright */}
        <div className="pt-6 border-t border-white/[0.04] w-full max-w-sm text-center text-[11px] text-slate-500">
          © {new Date().getFullYear()} ZENQO · Santa Fe, Argentina.
        </div>

      </motion.div>
    </footer>
  );
}
