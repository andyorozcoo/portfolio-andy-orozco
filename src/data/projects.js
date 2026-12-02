/**
 * @typedef {Object} ProjectImageSource
 * @property {string} src Ruta relativa al BASE_URL del portafolio.
 * @property {number} width
 * @property {number} height
 *
 * @typedef {ProjectImageSource & {
 *   title: string,
 *   description: string,
 *   alt: string,
 *   coverLabel?: string,
 *   thumbnail?: ProjectImageSource
 * }} ProjectEvidence La variante pequeña identifica las evidencias destacadas.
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
 * @property {{ type: 'professional' | 'university' | 'university-business', description: string, organization?: string }} context
 * @property {string} problem
 * @property {string} solution
 * @property {string} role
 * @property {string} availability
 * @property {string[]} stack
 * @property {string[]} contributions Aportes individuales.
 * @property {string} [architecture]
 * @property {string[]} [architectureFlow]
 * @property {string[]} [features] Características generales del proyecto.
 * @property {ProjectRecognition[]} [recognitions]
 * @property {ProjectEvidence[]} [evidence]
 * @property {{ website?: string, demo?: string, repository?: string, documentation?: string }} [links]
 */

/** @type {Project} */
const betoYMas = {
  id: 'beto-y-mas',
  title: 'Beto y Más',
  context: {
    type: 'university-business',
    description: 'Proyecto universitario de ingeniería aplicado a una empresa real.',
  },
  problem: 'Necesidad de centralizar información de clientes y fortalecer la fidelización.',
  solution: 'Plataforma de puntos, recompensas, promociones, eventos y gamificación.',
  role: 'Full Stack Developer con enfoque backend',
  availability: 'Disponible en línea',
  architecture: 'Aplicación web con Laravel, una interfaz Vue 3 integrada mediante Inertia.js y persistencia en MySQL.',
  stack: ['Laravel', 'Vue 3', 'Inertia.js', 'MySQL', 'Tailwind CSS', 'Docker', 'Railway'],
  contributions: [
    'Lógica de negocio para puntos y recompensas.',
    'Funcionalidades de notificaciones y gamificación.',
    'Validaciones, pruebas funcionales y revisión de código.',
  ],
  recognitions: [
    { title: 'Primer lugar', event: 'InfoContexto 2026', date: '2026-06-15', recipient: 'equipo' },
  ],
  evidence: [
    {
      src: 'images/optimized/projects/beto-showcase-preview.jpg',
      width: 683,
      height: 1600,
      title: 'Presentación de Beto y Más',
      description: 'Vista completa de la página de presentación de la plataforma de fidelización.',
      alt: 'Página de Beto y Más con sus secciones de presentación y beneficios.',
      thumbnail: {
        src: 'images/optimized/projects/beto-showcase-card.jpg',
        width: 384,
        height: 900,
      },
    },
  ],
  links: { website: 'https://betoymas.com/' },
}

/** @type {ProjectEvidence[]} */
const crHomesEvidence = [
  {
    src: 'images/optimized/projects/cr-homes-realty/01-web-ficha-publica.webp',
    width: 1154,
    height: 617,
    title: 'Ficha pública de una oferta inmobiliaria',
    description: 'Visualización de la oferta, galería, precio, contador de visitas y acceso de contacto.',
    alt: 'Vista de la ficha pública con galería, precio y contador de visitas.',
    coverLabel: 'Ficha pública',
    thumbnail: {
      src: 'images/optimized/projects/cr-homes-realty/01-web-ficha-publica-card.webp',
      width: 896,
      height: 479,
    },
  },
  {
    src: 'images/optimized/projects/cr-homes-realty/02-web-registro-propiedad.webp',
    width: 1153,
    height: 612,
    title: 'Registro y administración de propiedades',
    description: 'Formulario de alta con datos de identificación, ubicación y validaciones previstas en el flujo.',
    alt: 'Formulario administrativo de registro de una propiedad.',
  },
  {
    src: 'images/optimized/projects/cr-homes-realty/03-web-creacion-oferta.webp',
    width: 1151,
    height: 593,
    title: 'Creación de ofertas de venta o alquiler',
    description: 'Selección de operación, condiciones comerciales, moneda y vista previa de la oferta.',
    alt: 'Formulario de creación de una oferta con opciones de venta y alquiler y vista previa.',
  },
  {
    src: 'images/optimized/projects/cr-homes-realty/04-web-detalle-propiedad.webp',
    width: 1153,
    height: 609,
    title: 'Detalle y gestión de una propiedad',
    description: 'Interfaz de detalle, galería, características y acciones administrativas.',
    alt: 'Detalle administrativo de una propiedad con galería y características; datos privados ocultos.',
  },
]

/** @type {ProjectEvidence[]} */
const matchGoEvidence = [
  {
    src: 'images/optimized/projects/matchgo/01-web-detalle-complejo.webp',
    width: 1886,
    height: 981,
    title: 'Detalle del complejo',
    description: 'Vista administrativa de un complejo, portada, indicadores y estado operativo.',
    alt: 'Panel web con la fotografía de una cancha y el estado operativo del complejo.',
    coverLabel: 'Web',
    thumbnail: {
      src: 'images/optimized/projects/matchgo/01-web-detalle-complejo-card.webp',
      width: 960,
      height: 499,
    },
  },
  {
    src: 'images/optimized/projects/matchgo/02-web-panel-inicio.webp',
    width: 1877,
    height: 978,
    title: 'Inicio del panel web',
    description: 'Navegación de los módulos de gestión deportiva, competición, comunidad y administración.',
    alt: 'Panel de inicio con accesos a gestión deportiva, competición, comunidad y administración.',
  },
  {
    src: 'images/optimized/projects/matchgo/03-web-reservas.webp',
    width: 1877,
    height: 966,
    title: 'Gestión de reservas',
    description: 'Filtros por complejo, espacio y estado, junto al listado de reservas.',
    alt: 'Listado web de reservas con filtros por complejo, espacio y estado.',
  },
  {
    src: 'images/optimized/projects/matchgo/04-web-partidos.webp',
    width: 1871,
    height: 926,
    title: 'Gestión de partidos',
    description: 'Panel de competición con filtros y agenda de partidos.',
    alt: 'Agenda web con filtros y resultados de partidos.',
  },
  {
    src: 'images/optimized/projects/matchgo/05-mobile-inicio-sesion.webp',
    width: 590,
    height: 1280,
    title: 'Acceso a la app móvil',
    description: 'Pantalla de inicio de sesión con identidad visual MatchGo.',
    alt: 'Pantalla móvil de inicio de sesión con campos de correo y contraseña.',
  },
  {
    src: 'images/optimized/projects/matchgo/06-mobile-reserva-confirmada.webp',
    width: 945,
    height: 2048,
    title: 'Reserva confirmada',
    description: 'Confirmación de una reserva, con espacio, fecha, hora y total.',
    alt: 'Confirmación móvil de una reserva con espacio, horario y total.',
  },
  {
    src: 'images/optimized/projects/matchgo/07-mobile-rival-ia.webp',
    width: 945,
    height: 2048,
    title: 'Rival sugerido por IA',
    description: 'Vista de revisión del reto con un rival sugerido por MatchGo.',
    alt: 'Pantalla móvil de revisión de un reto con un rival sugerido.',
    coverLabel: 'Móvil',
    thumbnail: {
      src: 'images/optimized/projects/matchgo/07-mobile-rival-ia-card.webp',
      width: 256,
      height: 555,
    },
  },
  {
    src: 'images/optimized/projects/matchgo/08-mobile-reto-confirmado.webp',
    width: 945,
    height: 2048,
    title: 'Reto confirmado',
    description: 'Encuentro confirmado con datos del partido y acceso al chat.',
    alt: 'Confirmación móvil de un reto con datos del partido y acceso al chat.',
  },
  {
    src: 'images/optimized/projects/matchgo/09-mobile-invitaciones-equipo.webp',
    width: 945,
    height: 2048,
    title: 'Invitaciones de equipo',
    description: 'Vista para crear un equipo y aceptar o rechazar invitaciones.',
    alt: 'Pantalla móvil con una invitación de equipo y controles para aceptarla o rechazarla.',
  },
  {
    src: 'images/optimized/projects/matchgo/10-mobile-chat-partido.webp',
    width: 590,
    height: 1280,
    title: 'Chat del partido',
    description: 'Conversación asociada a un encuentro entre equipos.',
    alt: 'Chat móvil asociado a un partido entre dos equipos.',
  },
]

/** @type {Project[]} */
export const projects = [
  {
    id: 'cr-homes-realty',
    title: 'CR Homes Realty',
    context: {
      type: 'professional',
      organization: 'Flameware Technologies',
      description: 'Proyecto profesional desarrollado durante la PPS en Flameware Technologies, agosto–noviembre de 2026.',
    },
    problem: 'Gestión y publicación de ofertas inmobiliarias y búsqueda de propiedades.',
    solution: 'Plataforma inmobiliaria con catálogos administrativos, servicios backend y consulta pública.',
    role: 'Software Developer Intern',
    availability: 'Sin demo pública',
    architecture: 'Aplicación PHP sobre Flameware Framework y MySQL, con APIs REST para catálogos y vistas PHP para la consulta pública.',
    stack: ['PHP', 'Flameware Framework', 'MySQL', 'Composer', 'Docker', 'Git', 'Scrum'],
    contributions: [
      'Gestión centralizada de excepciones y APIs REST para catálogos.',
      'Fichas públicas de propiedades, contador de visitas y propiedades similares.',
      'Búsqueda geográfica, protección de coordenadas y conversión monetaria.',
    ],
    evidence: crHomesEvidence,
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
    solution: 'Plataforma web y móvil para reservar espacios, gestionar encuentros y encontrar equipos rivales.',
    role: 'Backend & Full Stack Developer',
    availability: 'Sin demo pública',
    architecture: 'Cuatro microservicios (Identity, Booking, Competition y Community) integrados mediante API Gateway para los clientes web y móvil.',
    stack: ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'SignalR', 'AWS S3', 'Docker', 'React', 'TypeScript', 'Flutter'],
    contributions: [
      'APIs REST para equipos, desafíos y funcionalidades competitivas.',
      'Mensajería en tiempo real mediante SignalR y mecanismos de idempotencia.',
      'Manejo tolerante a fallos de imágenes S3, validaciones y pruebas de regresión.',
    ],
    features: ['Matchmaking mediante XGBoost y ONNX Runtime integrado en el microservicio Competition.'],
    evidence: matchGoEvidence,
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
    availability: 'En evolución, sin demo pública',
    architecture: 'Cliente Android con Kotlin, Jetpack Compose y MVVM. API REST en ASP.NET Core organizada con Clean Architecture y persistencia en SQL Server mediante EF Core.',
    architectureFlow: ['Android', 'API REST', 'SQL Server'],
    stack: ['ASP.NET Core', 'C#', 'SQL Server', 'EF Core', 'Kotlin', 'Jetpack Compose', 'JWT', 'Docker'],
    contributions: [
      'APIs REST para categorías, presupuestos, ingresos y gastos.',
      'Clean Architecture, persistencia mediante EF Core y autenticación JWT.',
      'Funcionalidades móviles utilizando Kotlin, Jetpack Compose y MVVM.',
    ],
  },
]
