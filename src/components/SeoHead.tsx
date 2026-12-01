import { useEffect } from 'react';

interface SectionMeta {
  id: string;
  title: string;
  description: string;
}

const DEFAULT_TITLE = 'ZENQO · Desarrollo Web y Soluciones Digitales';
const DEFAULT_DESCRIPTION =
  'Sitio web oficial de ZENQO: páginas web modernas, tiendas online y sistemas a medida en Santa Fe, Argentina.';

const SECTION_META: SectionMeta[] = [
  {
    id: 'inicio',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  {
    id: 'nosotros',
    title: 'Quiénes somos | ZENQO · Desarrollo Web y Soluciones Digitales',
    description:
      'Estudio digital en Santa Fe, Argentina. Creamos software a medida, páginas web veloces y sistemas enfocados en hacer crecer tu negocio.',
  },
  {
    id: 'proyectos',
    title: 'Proyectos reales | ZENQO · Desarrollo Web y Soluciones Digitales',
    description:
      'Explorá trabajos reales desarrollados por ZENQO: plataformas institucionales, catálogos web, tiendas online y sistemas de gestión.',
  },
  {
    id: 'servicios',
    title: 'Servicios | ZENQO · Desarrollo Web, Catálogos Web y Sistemas',
    description:
      'Páginas web profesionales, Catálogos Web sin comisiones y sistemas de turnos o stock a medida para potenciar tu empresa.',
  },
  {
    id: 'cotizador',
    title: 'Simulador de proyecto | ZENQO · Cotizá tu solución digital',
    description:
      'Configurá tu proyecto digital en simples pasos y recibí asesoramiento directo por WhatsApp con el equipo de ZENQO.',
  },
  {
    id: 'faq',
    title: 'Preguntas frecuentes | ZENQO · Desarrollo Web y Soluciones Digitales',
    description:
      'Respuestas claras sobre tiempos de entrega, inversión, mantenimiento y desarrollo web a medida en ZENQO.',
  },
];

function updateMetaTag(attribute: 'name' | 'property', key: string, value: string) {
  const element = document.querySelector(`meta[${attribute}="${key}"]`);
  if (element) {
    element.setAttribute('content', value);
  }
}

export default function SeoHead() {
  useEffect(() => {
    let activeId = 'inicio';

    const applyMeta = (id: string) => {
      const match = SECTION_META.find((item) => item.id === id) ?? SECTION_META[0];
      if (document.title !== match.title) {
        document.title = match.title;
      }
      updateMetaTag('name', 'description', match.description);
      updateMetaTag('property', 'og:title', match.title);
      updateMetaTag('property', 'og:description', match.description);
      updateMetaTag('name', 'twitter:title', match.title);
      updateMetaTag('name', 'twitter:description', match.description);
    };

    // Apply on initial mount or hash navigation
    const initialHash = window.location.hash.replace('#', '');
    if (initialHash) {
      activeId = initialHash;
    }
    applyMeta(activeId);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const nextId = visible[0].target.id;
          if (nextId && nextId !== activeId) {
            activeId = nextId;
            applyMeta(nextId);
          }
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35],
      }
    );

    const observedIds = new Set<string>();
    const observeSections = () => {
      SECTION_META.forEach(({ id }) => {
        if (observedIds.has(id)) return;
        const el = document.getElementById(id);
        if (el) {
          observer.observe(el);
          observedIds.add(id);
        }
      });
    };

    observeSections();

    // Also attach lazily loaded sections once Suspense resolves
    const mutationObserver = new MutationObserver(() => {
      if (observedIds.size < SECTION_META.length) {
        observeSections();
      }
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const handleHashChange = () => {
      const hashId = window.location.hash.replace('#', '') || 'inicio';
      activeId = hashId;
      applyMeta(hashId);
    };

    window.addEventListener('hashchange', handleHashChange);

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  return null;
}
