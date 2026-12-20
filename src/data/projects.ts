export interface ProjectSlide {
  id: string;
  /** Ruta optimizada WebP en /public/assets/projects/... */
  src: string;
  /** Respaldo PNG original en /public/assets/aistudio/... */
  fallbackSrc?: string;
  alt: string;
  label: string;
  width: number;
  height: number;
}

export interface ProjectItem {
  id: string;
  name: string;
  solutionType: string;
  description: string;
  highlights: string[];
  /** Solo definido en proyectos con demo pública habilitada */
  demoUrl?: string;
  /** Proyectos con demo pública usan 1 imagen de portada; proyectos privados permiten abrir visor ampliado */
  slides: ProjectSlide[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'como-perros-y-gatos',
    name: 'Como Perros & Gatos',
    solutionType: 'Web institucional & adopciones',
    description:
      'Plataforma web integral para protectora animal en Armstrong con catálogo de animales en adopción responsable, donaciones, denuncias y panel administrativo.',
    highlights: [
      'Catálogo de perros y gatos en adopción',
      'Sección de donaciones y campañas',
      'Canal de denuncias y castración masiva',
      'Panel administrativo de gestión interna',
    ],
    demoUrl: 'https://www.comoperrosygatosarmstrong.com/',
    slides: [
      {
        id: 'cpyg-1',
        src: '/assets/projects/comoperrosygatos-1.webp',
        alt: 'Portada de Como Perros & Gatos Armstrong — Rescate y adopción responsable',
        label: 'Portada e inicio solidario',
        width: 1352,
        height: 635,
      },
    ],
  },
  {
    id: 'cecla-111',
    name: 'CECLA N.º 111',
    solutionType: 'Web institucional',
    description:
      'Sitio institucional con presentación de cursos de formación profesional, historia de la entidad e inscripciones.',
    highlights: [
      'Catálogo de cursos por áreas de oficio',
      'Historia e información institucional',
      'Galería de talleres y formación',
      'Consultas e inscripciones por WhatsApp',
    ],
    demoUrl: 'https://www.ceclalasparejas.com.ar/',
    slides: [
      {
        id: 'cecla-1',
        src: '/assets/projects/cecla-1.webp',
        fallbackSrc: '/assets/aistudio/image_fc062b16.png',
        alt: 'Portada del sitio institucional CECLA N.º 111',
        label: 'Portada institucional',
        width: 1352,
        height: 635,
      },
    ],
  },
  {
    id: 'tatanino',
    name: 'Tatanino',
    solutionType: 'Plataforma de gestión',
    description:
      'Plataforma para guardería enfocada en administración de alumnos, familias, cuotas, actividades y seguimiento.',
    highlights: [
      'Gestión de alumnos y familias',
      'Control de cuotas y pagos',
      'Registro diario de actividades',
      'Acceso web para familias y docentes',
    ],
    demoUrl: 'https://guarderia-five.vercel.app',
    slides: [
      {
        id: 'tatanino-1',
        src: '/assets/projects/tatanino-1.webp',
        fallbackSrc: '/assets/aistudio/image_6dd23817.png',
        alt: 'Portada principal de Tatanino — Tiempo de jugar',
        label: 'Portada e ingreso familias',
        width: 1347,
        height: 630,
      },
    ],
  },
  {
    id: 'catalogo-iphone',
    name: 'Catálogo iPhone',
    solutionType: 'Catálogo Web',
    description:
      'Catálogo web de iPhones nuevos y seminuevos con filtros, ficha técnica y consulta directa por WhatsApp.',
    highlights: [
      'Equipos nuevos y seminuevos',
      'Filtros por modelo y capacidad',
      'Ficha técnica y comparativa',
      'Consulta directa por WhatsApp',
    ],
    demoUrl: 'https://iphone-catalogo-eight.vercel.app',
    slides: [
      {
        id: 'iphone-1',
        src: '/assets/projects/iphone-1.webp',
        fallbackSrc: '/assets/aistudio/image_f330be64.png',
        alt: 'Portada del Catálogo iPhone — Arista Mobile',
        label: 'Portada del catálogo',
        width: 1165,
        height: 600,
      },
    ],
  },
  {
    id: 'fabrica',
    name: 'VORTEX CNC',
    solutionType: 'Plataforma industrial',
    description:
      'Solución digital para equipamiento industrial CNC, líneas de conformado, corte láser y cotizaciones técnicas.',
    highlights: [
      'Catálogo de maquinaria CNC',
      'Líneas y sectores industriales',
      'Ficha de especificaciones técnicas',
      'Solicitud directa de cotizaciones',
    ],
    demoUrl: 'https://fabrica-iota-gray.vercel.app',
    slides: [
      {
        id: 'fabrica-1',
        src: '/assets/projects/vortex-cnc-1.webp',
        fallbackSrc: '/assets/aistudio/image_f0f49115.png',
        alt: 'Portada de VORTEX CNC — Maquinarias industriales',
        label: 'Portada industrial',
        width: 1365,
        height: 623,
      },
    ],
  },
  {
    id: 'elege',
    name: 'Lavadero eLeGe',
    solutionType: 'Sistema web de gestión interna',
    description:
      'Plataforma a medida para lavandería que centraliza clientes, pedidos, prendas con códigos QR, pagos, entregas y avisos por WhatsApp.',
    highlights: [
      'Clientes, pedidos y estados',
      'Identificación de prendas con QR',
      'Control de caja, pagos y saldos',
      'Entregas y avisos por WhatsApp',
    ],
    slides: [
      {
        id: 'elege-1',
        src: '/assets/projects/elege-1.webp',
        fallbackSrc: '/assets/aistudio/image_f018d127.png',
        alt: 'Panel operativo de Lavadero eLeGe con resumen de pedidos, prendas, caja y saldos',
        label: 'Panel operativo y resumen del día',
        width: 1364,
        height: 628,
      },
      {
        id: 'elege-2',
        src: '/assets/projects/elege-2.webp',
        fallbackSrc: '/assets/aistudio/image_780ea40a.png',
        alt: 'Lector QR e identificador de prendas y comprobantes en Lavadero eLeGe',
        label: 'Lector QR e identificador de prendas',
        width: 1365,
        height: 629,
      },
    ],
  },
  {
    id: 'firu',
    name: 'Firu House',
    solutionType: 'Sistema de gestión comercial',
    description:
      'Sistema web integral para bar con punto de venta, caja y cierres, control de stock con descuento automático, combos, recetas, gastos y reportes.',
    highlights: [
      'Punto de venta (POS) y caja',
      'Stock con descuento automático',
      'Combos, recetas y bebidas por medida',
      'Gastos, reportes y cierres de caja',
    ],
    slides: [
      {
        id: 'firu-1',
        src: '/assets/projects/firu-1.webp',
        fallbackSrc: '/assets/aistudio/image_d11ede1c.png',
        alt: 'Panel general y resumen operativo de Firu House con ventas, ganancias y alertas de stock',
        label: 'Panel general y métricas de caja',
        width: 1350,
        height: 628,
      },
      {
        id: 'firu-2',
        src: '/assets/projects/firu-2.webp',
        fallbackSrc: '/assets/aistudio/image_2b21952e.png',
        alt: 'Punto de venta Caja POS de Firu House con combos, bebidas y medios de pago',
        label: 'Punto de venta (Caja POS) y combos',
        width: 1365,
        height: 633,
      },
    ],
  },
];
