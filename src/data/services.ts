import { Service } from '../types';

export const SERVICES: Service[] = [
  {
    id: 'paginas-web',
    number: '01',
    title: 'Páginas web',
    shortDescription: 'Sitios modernos para negocios y profesionales.',
    description: 'Diseñamos y desarrollamos sitios web rápidos, elegantes y optimizados para causar una excelente primera impresión, transmitir confianza y convertir visitantes en consultas reales.',
    features: [
      'Diseño exclusivo alineado a tu identidad visual',
      'Velocidad de carga ultrarrápida y navegación intuitiva',
      'Adaptación perfecta a celulares y tablets',
      'Botones directos a WhatsApp y llamados a la acción claros'
    ],
    suitableFor: 'Profesionales, estudios, consultorios, empresas y comercios que buscan presencia sólida en internet.'
  },
  {
    id: 'tiendas-catalogos',
    number: '02',
    title: 'Tiendas online y catálogos',
    shortDescription: 'Exhibición y venta de productos.',
    description: 'Plataformas diseñadas para mostrar tus productos de forma atractiva, organizada y accesible. Desde catálogos interactivos con pedidos directos por WhatsApp hasta e-commerce completos.',
    features: [
      'Galería de productos organizada por categorías y filtros',
      'Carrito de compras ágil sin pasos confusos',
      'Integración de pedidos directos a WhatsApp',
      'Panel sencillo para actualizar fotos, precios y stock'
    ],
    suitableFor: 'Marcas de indumentaria, distribuidoras, emprendimientos y comercios minoristas.'
  },
  {
    id: 'sistemas-a-medida',
    number: '03',
    title: 'Sistemas a medida',
    shortDescription: 'Gestión de ventas, stock, clientes, turnos y procesos.',
    description: 'Creamos herramientas de software pensadas exactamente para la forma en que trabaja tu negocio. Olvidate de adaptar tu empresa a programas enlatados y engorrosos.',
    features: [
      'Control de ventas diarias, facturación y caja',
      'Gestión de inventario con alertas de stock mínimo',
      'Agendas de turnos y recordatorios automáticos',
      'Reportes claros sobre el rendimiento de tu negocio'
    ],
    suitableFor: 'Comercios, distribuidoras, talleres, clínicas, peluquerías y pymes con procesos específicos.'
  },
  {
    id: 'aplicaciones-web',
    number: '04',
    title: 'Aplicaciones web',
    shortDescription: 'Herramientas accesibles desde celulares y computadoras.',
    description: 'Aplicaciones dinámicas e interactivas que funcionan directamente desde el navegador web, sin requerir descargas pesadas desde tiendas de aplicaciones ni instalaciones complicadas.',
    features: [
      'Acceso seguro con usuario y contraseña desde cualquier lugar',
      'Sincronización online en tiempo real',
      'Rendimiento fluido tanto en computadoras como en teléfonos',
      'Mantenimiento simple y actualizaciones automáticas'
    ],
    suitableFor: 'Equipos de trabajo que necesitan registrar datos en la calle, supervisar tareas o gestionar clientes remotamente.'
  }
];
