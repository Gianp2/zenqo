import { useEffect } from 'react';
import { X, Check, MessageCircle } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const whatsappUrl = `https://wa.me/5493471417071?text=${encodeURIComponent(project.whatsappMessage)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200"
    >
      {/* Backdrop overlay */}
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#020B1D] border border-[#00265B] shadow-2xl p-6 sm:p-8 text-left z-10">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#D9DDE6] hover:text-white bg-[#03132E] hover:bg-[#00265B] rounded-full border border-white/[0.08] transition-colors focus:outline-none cursor-pointer"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Metadata */}
        <div className="flex items-center gap-2 text-xs text-[#00B8FF] mb-2 font-medium">
          <span>{project.categoryLabel}</span>
          <span aria-hidden="true" className="text-white/20">·</span>
          <span>Desarrollo ZENQO</span>
        </div>

        <h3 id="modal-project-title" className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
          {project.name}
        </h3>
        <p className="text-xs sm:text-sm text-[#D9DDE6] mb-5">
          {project.tagline}
        </p>

        {/* Image Showcase Frame */}
        <div className="relative rounded-xl overflow-hidden border border-[#00265B]/60 bg-[#010714] mb-6 aspect-video">
          <img
            src={project.image}
            alt={`Captura real de pantalla del sistema ${project.name}`}
            className="w-full h-full object-cover object-top"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Project Detailed Body */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          
          {/* Main Description & Solved Problem (col-span-2) */}
          <div className="md:col-span-2 space-y-4">
            <div>
              <h4 className="text-xs font-semibold text-white/90 uppercase tracking-wider mb-2">
                Descripción
              </h4>
              <p className="text-xs sm:text-sm text-[#D9DDE6] leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#03132E]/60 border border-[#00265B]/60">
              <h4 className="text-[11px] font-semibold text-[#00B8FF] uppercase tracking-wider mb-1.5">
                Solución implementada
              </h4>
              <p className="text-xs sm:text-sm text-[#D9DDE6] leading-relaxed">
                {project.solvedProblem}
              </p>
            </div>
          </div>

          {/* Features and Device Compatibility */}
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#03132E]/40 border border-white/[0.04]">
              <h4 className="text-xs font-semibold text-white/90 uppercase tracking-wider mb-2.5">
                Funciones destacadas
              </h4>
              <ul className="space-y-2">
                {project.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-[#D9DDE6]">
                    <Check className="w-3.5 h-3.5 text-[#00B8FF] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-[#03132E]/40 border border-white/[0.04]">
              <h4 className="text-xs font-semibold text-white/90 uppercase tracking-wider mb-2">
                Dispositivos
              </h4>
              <div className="flex flex-wrap gap-1.5 text-xs text-[#D9DDE6]">
                {project.devices.map((dev, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-md bg-[#00265B]/40 border border-[#008CFF]/20 text-[11px]">
                    {dev}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Modal Actions */}
        <div className="pt-4 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#D9DDE6]/60 text-center sm:text-left">
            Consultá por una solución digital a medida para tu negocio.
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="w-1/2 sm:w-auto px-4 py-2 text-xs font-semibold text-[#D9DDE6] hover:text-white bg-transparent hover:bg-[#03132E] rounded-xl border border-white/[0.1] transition-colors cursor-pointer"
            >
              Cerrar
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-1/2 sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2 text-xs font-semibold text-white bg-[#008CFF] hover:bg-[#007cdb] rounded-xl shadow-md transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Quiero un sistema similar</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
