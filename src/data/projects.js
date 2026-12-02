/**
 * @typedef {Object} ProjectImage
 * @property {string} src Ruta relativa al BASE_URL del portafolio.
 * @property {number} width
 * @property {number} height
 * @property {string} alt
 *
 * @typedef {Object} ProjectRecognition
 * @property {string} title
 * @property {string} event
 * @property {string} date Fecha en formato ISO.
 * @property {'equipo' | 'individual'} recipient
 * @property {string} [evidenceUrl]
 *
 * @typedef {Object} Project
 * @property {string} id
 * @property {string} title
 * @property {{ type: 'professional' | 'university' | 'university-business', description: string }} context
 * @property {string} problem
 * @property {string} solution
 * @property {string} role
 * @property {string[]} stack
 * @property {string[]} contributions Aportes individuales.
 * @property {string[]} [features] Características generales del proyecto.
 * @property {ProjectRecognition[]} [recognitions]
 * @property {{ card: ProjectImage, preview: ProjectImage }} [images]
 * @property {{ website?: string, demo?: string, repository?: string, documentation?: string }} [links]
 */

// PP-45: fichas de trabajo pendientes de contrastar con evidencias publicables.
/** @type {Project} */
export const betoYMas = {
  id: 'beto-y-mas',
  title: 'Beto y Más',
  context: {
    type: 'university-business',
    description: 'Proyecto universitario de ingeniería aplicado a una empresa real.',
  },
  problem: 'Necesidad de centralizar información de clientes y fortalecer la fidelización.',
  solution: 'Plataforma de puntos, recompensas, promociones, eventos y gamificación.',
  role: 'Full Stack Developer con enfoque backend',
  stack: ['Laravel', 'Vue 3', 'Inertia.js', 'MySQL', 'Tailwind CSS', 'Docker', 'Railway'],
  contributions: [
    'Lógica de negocio para puntos y recompensas.',
    'Funcionalidades de notificaciones y gamificación.',
    'Validaciones, pruebas funcionales y revisión de código.',
  ],
  recognitions: [
    { title: 'Primer lugar', event: 'InfoContexto 2026', date: '2026-06-15', recipient: 'equipo' },
  ],
  images: {
    card: {
      src: 'images/optimized/projects/beto-showcase-card.jpg',
      width: 384,
      height: 900,
      alt: 'Vista previa de la plataforma de fidelización Beto y Más',
    },
    preview: {
      src: 'images/optimized/projects/beto-showcase-preview.jpg',
      width: 683,
      height: 1600,
      alt: 'Vista ampliada de la plataforma de fidelización Beto y Más',
    },
  },
  links: { website: 'https://betoymas.com/' },
}

/** @type {Project[]} */
export const projects = [
  {
    id: 'cr-homes-realty',
    title: 'CR Homes Realty',
    context: {
      type: 'professional',
      description: 'Proyecto profesional desarrollado durante la PPS en Flameware Technologies, agosto–noviembre de 2026.',
    },
    problem: 'Gestión y publicación de ofertas inmobiliarias y búsqueda de propiedades.',
    solution: 'Plataforma inmobiliaria con catálogos administrativos, servicios backend y consulta pública.',
    role: 'Software Developer Intern',
    stack: ['PHP', 'Flameware Framework', 'MySQL', 'Composer', 'Docker', 'Git', 'Scrum'],
    contributions: [
      'Gestión centralizada de excepciones y APIs REST para catálogos.',
      'Fichas públicas de propiedades, contador de visitas y propiedades similares.',
      'Búsqueda geográfica, protección de coordenadas y conversión monetaria.',
    ],
  },
  betoYMas,
  {
    id: 'matchgo',
    title: 'MatchGo',
    context: {
      type: 'university',
      description: 'Proyecto universitario de Aplicaciones Informáticas Globales, 2026.',
    },
    problem: 'Organización de encuentros deportivos, reservas y búsqueda de equipos rivales.',
    solution:
      'Plataforma web y móvil de gestión deportiva basada en cuatro microservicios: Identity, Booking, Competition y Community, integrados mediante API Gateway.',
    role: 'Backend & Full Stack Developer',
    stack: ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'SignalR', 'AWS S3', 'Docker', 'React', 'TypeScript', 'Flutter'],
    contributions: [
      'APIs REST para equipos, desafíos y funcionalidades competitivas.',
      'Mensajería en tiempo real mediante SignalR y mecanismos de idempotencia.',
      'Manejo tolerante a fallos de imágenes S3, validaciones y pruebas de regresión.',
    ],
    features: ['Matchmaking mediante XGBoost y ONNX Runtime integrado en el microservicio Competition.'],
  },
  {
    id: 'cima',
    title: 'CIMA',
    context: {
      type: 'university',
      description: 'Proyecto universitario de finanzas personales, 2026.',
    },
    problem: 'Control centralizado de ingresos, gastos, presupuestos y compras personales.',
    solution: 'Aplicación móvil conectada a una API REST.',
    role: 'Desarrollador backend y móvil',
    stack: ['ASP.NET Core', 'C#', 'SQL Server', 'EF Core', 'Kotlin', 'Jetpack Compose', 'JWT', 'Docker'],
    contributions: [
      'APIs REST para categorías, presupuestos, ingresos y gastos.',
      'Clean Architecture, persistencia mediante EF Core y autenticación JWT.',
      'Funcionalidades móviles utilizando Kotlin, Jetpack Compose y MVVM.',
    ],
  },
]
