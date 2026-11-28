import { Palette, MousePointerClick, Smartphone, Wrench, MessagesSquare, Check } from 'lucide-react';
import LuminousCurves from './LuminousCurves';

export default function WhyChooseUs() {
  const points = [
    {
      icon: Palette,
      title: 'Diseño personalizado',
      description: 'Sin plantillas genéricas. Desarrollamos la identidad visual y estructura de tu web o sistema para que represente fielmente la seriedad y valor de tu negocio.',
      tag: 'A tu medida'
    },
    {
      icon: MousePointerClick,
      title: 'Facilidad de uso',
      description: 'Interfaces limpias e intuitivas. Diseñamos para que vos, tus empleados o tus clientes puedan operar la plataforma desde el primer día sin capacitaciones complejas.',
      tag: 'Intuitivo'
    },
    {
      icon: Smartphone,
      title: 'Adaptación a celulares',
      description: 'La gran mayoría de las personas navega desde sus teléfonos. Cada página y sistema está optimizado para funcionar a la perfección en cualquier tamaño de pantalla.',
      tag: '100% Mobile'
    },
    {
      icon: Wrench,
      title: 'Soluciones prácticas',
      description: 'Nos concentramos en lo que realmente genera resultados y ahorra tiempo a tu equipo, eliminando pasos redundantes y costos innecesarios.',
      tag: 'Eficiente'
    },
    {
      icon: MessagesSquare,
      title: 'Acompañamiento durante el desarrollo',
      description: 'Mantenemos un canal de comunicación directo y transparente en cada etapa del proyecto. Te asesoramos antes, durante y después del lanzamiento.',
      tag: 'Soporte cercano'
    },
  ];

  return (
    <section id="diferenciales" className="relative py-24 lg:py-32 bg-[#03132E]/30 border-y border-white/[0.04] overflow-hidden">
      <LuminousCurves variant="subtle" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#00B8FF] uppercase mb-3">
            <span>Por qué elegirnos</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6 [text-wrap:balance]">
            Trabajamos con un enfoque claro: tecnología útil, simple y cercana.
          </h2>
          <p className="text-base sm:text-lg text-[#D9DDE6] leading-relaxed">
            Sabemos que dar el paso digital o cambiar la forma en que gestionás tu negocio puede generar dudas. En ZENQO te ofrecemos un camino seguro, sin rodeos ni tecnicismos confusos.
          </p>
        </div>

        {/* Dynamic Bento-Style Layout for 5 Differentiators */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((point, index) => {
            const Icon = point.icon;
            const isWide = index === 0 || index === 4;
            return (
              <div
                key={index}
                className={`relative rounded-2xl bg-[#03132E] border border-[#00265B] p-8 hover:border-[#008CFF]/50 transition-all duration-300 flex flex-col justify-between group ${
                  isWide ? 'md:col-span-1 lg:col-span-1.5' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#020B1D] border border-[#00265B] flex items-center justify-center text-[#00B8FF] group-hover:bg-[#008CFF] group-hover:text-white transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-medium text-[#00B8FF]/80">
                      {point.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-[#00B8FF] transition-colors">
                    {point.title}
                  </h3>

                  <p className="text-sm text-[#D9DDE6] leading-relaxed">
                    {point.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/[0.05] flex items-center gap-2 text-xs text-[#00B8FF] font-medium">
                  <Check className="w-4 h-4" />
                  <span>Compromiso de calidad ZENQO</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
