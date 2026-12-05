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
    description: 'projects.beto-y-mas.context',
  },
  problem: 'projects.beto-y-mas.problem',
  solution: 'projects.beto-y-mas.solution',
  role: 'projects.beto-y-mas.role',
  availability: 'projects.availability.online',
  architecture: 'projects.beto-y-mas.architecture',
  stack: ['Laravel', 'Vue 3', 'Inertia.js', 'MySQL', 'Tailwind CSS', 'Docker', 'Railway'],
  contributions: [
    'projects.beto-y-mas.contributions.1',
    'projects.beto-y-mas.contributions.2',
    'projects.beto-y-mas.contributions.3',
  ],
  recognitions: [
    { title: 'projects.recognition.firstPlace', event: 'InfoContexto 2026', date: '2026-06-15', recipient: 'equipo' },
  ],
  evidence: [
    {
      src: 'images/optimized/projects/beto-showcase-preview.jpg',
      width: 683,
      height: 1600,
      title: 'projects.evidence.beto-showcase-preview.title',
      description: 'projects.evidence.beto-showcase-preview.description',
      alt: 'projects.evidence.beto-showcase-preview.alt',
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
    title: 'projects.evidence.01-web-ficha-publica.title',
    description: 'projects.evidence.01-web-ficha-publica.description',
    alt: 'projects.evidence.01-web-ficha-publica.alt',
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
    title: 'projects.evidence.02-web-registro-propiedad.title',
    description: 'projects.evidence.02-web-registro-propiedad.description',
    alt: 'projects.evidence.02-web-registro-propiedad.alt',
  },
  {
    src: 'images/optimized/projects/cr-homes-realty/03-web-creacion-oferta.webp',
    width: 1151,
    height: 593,
    title: 'projects.evidence.03-web-creacion-oferta.title',
    description: 'projects.evidence.03-web-creacion-oferta.description',
    alt: 'projects.evidence.03-web-creacion-oferta.alt',
  },
  {
    src: 'images/optimized/projects/cr-homes-realty/04-web-detalle-propiedad.webp',
    width: 1153,
    height: 609,
    title: 'projects.evidence.04-web-detalle-propiedad.title',
    description: 'projects.evidence.04-web-detalle-propiedad.description',
    alt: 'projects.evidence.04-web-detalle-propiedad.alt',
  },
]

/** @type {ProjectEvidence[]} */
const matchGoEvidence = [
  {
    src: 'images/optimized/projects/matchgo/01-web-detalle-complejo.webp',
    width: 1886,
    height: 981,
    title: 'projects.evidence.01-web-detalle-complejo.title',
    description: 'projects.evidence.01-web-detalle-complejo.description',
    alt: 'projects.evidence.01-web-detalle-complejo.alt',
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
    title: 'projects.evidence.02-web-panel-inicio.title',
    description: 'projects.evidence.02-web-panel-inicio.description',
    alt: 'projects.evidence.02-web-panel-inicio.alt',
  },
  {
    src: 'images/optimized/projects/matchgo/03-web-reservas.webp',
    width: 1877,
    height: 966,
    title: 'projects.evidence.03-web-reservas.title',
    description: 'projects.evidence.03-web-reservas.description',
    alt: 'projects.evidence.03-web-reservas.alt',
  },
  {
    src: 'images/optimized/projects/matchgo/04-web-partidos.webp',
    width: 1871,
    height: 926,
    title: 'projects.evidence.04-web-partidos.title',
    description: 'projects.evidence.04-web-partidos.description',
    alt: 'projects.evidence.04-web-partidos.alt',
  },
  {
    src: 'images/optimized/projects/matchgo/05-mobile-inicio-sesion.webp',
    width: 590,
    height: 1280,
    title: 'projects.evidence.05-mobile-inicio-sesion.title',
    description: 'projects.evidence.05-mobile-inicio-sesion.description',
    alt: 'projects.evidence.05-mobile-inicio-sesion.alt',
  },
  {
    src: 'images/optimized/projects/matchgo/06-mobile-reserva-confirmada.webp',
    width: 945,
    height: 2048,
    title: 'projects.evidence.06-mobile-reserva-confirmada.title',
    description: 'projects.evidence.06-mobile-reserva-confirmada.description',
    alt: 'projects.evidence.06-mobile-reserva-confirmada.alt',
  },
  {
    src: 'images/optimized/projects/matchgo/07-mobile-rival-ia.webp',
    width: 945,
    height: 2048,
    title: 'projects.evidence.07-mobile-rival-ia.title',
    description: 'projects.evidence.07-mobile-rival-ia.description',
    alt: 'projects.evidence.07-mobile-rival-ia.alt',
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
    title: 'projects.evidence.08-mobile-reto-confirmado.title',
    description: 'projects.evidence.08-mobile-reto-confirmado.description',
    alt: 'projects.evidence.08-mobile-reto-confirmado.alt',
  },
  {
    src: 'images/optimized/projects/matchgo/09-mobile-invitaciones-equipo.webp',
    width: 945,
    height: 2048,
    title: 'projects.evidence.09-mobile-invitaciones-equipo.title',
    description: 'projects.evidence.09-mobile-invitaciones-equipo.description',
    alt: 'projects.evidence.09-mobile-invitaciones-equipo.alt',
  },
  {
    src: 'images/optimized/projects/matchgo/10-mobile-chat-partido.webp',
    width: 590,
    height: 1280,
    title: 'projects.evidence.10-mobile-chat-partido.title',
    description: 'projects.evidence.10-mobile-chat-partido.description',
    alt: 'projects.evidence.10-mobile-chat-partido.alt',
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
      description: 'projects.cr-homes-realty.context',
    },
    problem: 'projects.cr-homes-realty.problem',
    solution: 'projects.cr-homes-realty.solution',
    role: 'Software Developer Intern',
    availability: 'projects.availability.noDemo',
    architecture: 'projects.cr-homes-realty.architecture',
    stack: ['PHP', 'Flameware Framework', 'MySQL', 'Composer', 'Docker', 'Git', 'Scrum'],
    contributions: [
      'projects.cr-homes-realty.contributions.1',
      'projects.cr-homes-realty.contributions.2',
      'projects.cr-homes-realty.contributions.3',
    ],
    evidence: crHomesEvidence,
  },
  betoYMas,
  {
    id: 'matchgo',
    title: 'MatchGo',
    context: {
      type: 'university',
      description: 'projects.matchgo.context',
    },
    problem: 'projects.matchgo.problem',
    solution: 'projects.matchgo.solution',
    role: 'Backend & Full Stack Developer',
    availability: 'projects.availability.noDemo',
    architecture: 'projects.matchgo.architecture',
    stack: ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'SignalR', 'AWS S3', 'Docker', 'React', 'TypeScript', 'Flutter'],
    contributions: [
      'projects.matchgo.contributions.1',
      'projects.matchgo.contributions.2',
      'projects.matchgo.contributions.3',
    ],
    features: ['projects.matchgo.feature.matchmaking'],
    evidence: matchGoEvidence,
  },
  {
    id: 'cima',
    title: 'CIMA',
    context: {
      type: 'university',
      description: 'projects.cima.context',
    },
    problem: 'projects.cima.problem',
    solution: 'projects.cima.solution',
    role: 'projects.cima.role',
    availability: 'projects.availability.inProgress',
    architecture: 'projects.cima.architecture',
    architectureFlow: ['Android', 'projects.architectureFlow.restApi', 'SQL Server'],
    stack: ['ASP.NET Core', 'C#', 'SQL Server', 'EF Core', 'Kotlin', 'Jetpack Compose', 'JWT', 'Docker'],
    contributions: [
      'projects.cima.contributions.1',
      'projects.cima.contributions.2',
      'projects.cima.contributions.3',
    ],
  },
]
