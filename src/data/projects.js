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
 * }} ProjectEvidence coverLabel identifica las portadas y apunta a una clave traducible.
 *
 * @typedef {{ id: string, title: string, images: ProjectEvidence[] }} ProjectGalleryModule
 * @typedef {{ title: string, items: string[], tags?: string[] }} ProjectResponsibility Las descripciones son claves de traducción.
 * @typedef {{ id: string, title: string, technologies: string[] }} ProjectStackGroup
 * @typedef {{
 *   nodes: { id: string, label: string, kind: string, technology?: string, detail?: string }[],
 *   connections: { from: string, to: string }[],
 *   notes?: { title: string, description: string }[]
 * }} ProjectDiagram
 * @typedef {{ label: string } | { year: number }} ProjectPeriod Granularidad confirmada del período.
 * @typedef {{
 *   id: string,
 *   title: string,
 *   source?: ProjectImageSource & { type: string },
 *   poster?: ProjectImageSource,
 *   captions?: { src: string, locale: 'es' | 'en' }[],
 *   transcript?: string
 * }} ProjectDemo Una demo está disponible cuando tiene un archivo de video en source.
 *
 * @typedef {Object} ProjectRecognition
 * @property {string} title
 * @property {string} event
 * @property {string} date Fecha en formato ISO.
 * @property {'equipo' | 'individual'} recipient
 * @property {string} [institution]
 * @property {string} [summary]
 * @property {ProjectEvidence} [image]
 * @property {string} [evidenceUrl]
 *
 * @typedef {Object} ProjectContent
 * @property {string} id Identificador estable para el catálogo y la futura ruta.
 * @property {string} title
 * @property {string} [summary] Clave de traducción. Se usa solution si se omite.
 * @property {{ image: ProjectEvidence, domain: string }} [browserCover] Portada exclusiva del caso de estudio.
 * @property {string} [deviceShowcaseCaption] Descripción común para una portada con capturas web y móvil.
 * @property {{ type: 'professional' | 'university' | 'university-business', description: string, organization?: string }} context
 * @property {string} problem
 * @property {string} solution
 * @property {string} [caseStudySolution] Clave de una descripción más amplia para el caso de estudio.
 * @property {string} role
 * @property {string} [caseStudyRole] Variante del rol para el Hero del caso de estudio.
 * @property {ProjectPeriod} [period]
 * @property {string} availability
 * @property {[technology: string, group: string][]} stackEntries
 * @property {ProjectResponsibility[]} responsibilities Aportes individuales por área.
 * @property {string} architecture Clave de la explicación textual del diagrama.
 * @property {ProjectDiagram} diagram
 * @property {ProjectDiagram} [coverDiagram] Vista resumida para la portada de arquitectura.
 * @property {string[]} [features] Características generales del proyecto.
 * @property {ProjectRecognition[]} [recognitions]
 * @property {ProjectGalleryModule[]} gallery
 * @property {boolean} [showProductGallery] Permite ocultar la sección multimedia del caso de estudio.
 * @property {'pending' | 'approved'} [evidencePublication] Estado de la autorización de publicación de las evidencias del caso de estudio.
 * @property {ProjectDemo[]} [demos]
 * @property {string[]} [results] Claves para resultados confirmados.
 * @property {string[]} [learnings] Claves para aprendizajes confirmados.
 * @property {string} [developmentStatus] Clave de la descripción del estado del desarrollo.
 * @property {{ website?: string, demo?: string, repository?: string, documentation?: string }} [links]
 *
 * @typedef {Omit<ProjectContent, 'stackEntries'> & {
 *   summary: string,
 *   cover: { type: 'images', images: ProjectEvidence[] } | { type: 'architecture' },
 *   stackGroups: ProjectStackGroup[],
 *   stack: string[],
 *   contributions: string[],
 *   evidence: ProjectEvidence[],
 *   architectureFlow?: string[]
 * }} Project stack, contributions, evidence y architectureFlow mantienen el contrato actual.
 */

/** @type {ProjectContent} */
const betoYMas = {
  id: 'beto-y-mas',
  title: 'Beto y Más',
  summary: 'projects.beto-y-mas.summary',
  showProductGallery: false,
  browserCover: {
    domain: 'betoymas.com',
    image: {
      src: 'images/optimized/projects/beto-landing-desktop.jpg',
      width: 1440,
      height: 751,
      title: 'projects.beto-y-mas.browserCover.title',
      alt: 'projects.beto-y-mas.browserCover.alt',
      description: 'projects.beto-y-mas.browserCover.description',
    },
  },
  context: {
    type: 'university-business',
    description: 'projects.beto-y-mas.context',
  },
  problem: 'projects.beto-y-mas.problem',
  solution: 'projects.beto-y-mas.solution',
  role: 'projects.beto-y-mas.role',
  caseStudyRole: 'projects.beto-y-mas.caseStudyRole',
  availability: 'projects.availability.online',
  architecture: 'projects.beto-y-mas.architecture',
  diagram: {
    nodes: [
      { id: 'interface', label: 'Vue 3', kind: 'web' },
      { id: 'integration', label: 'Inertia.js', kind: 'adapter' },
      { id: 'app', label: 'Laravel', kind: 'backend' },
      { id: 'database', label: 'MySQL', kind: 'data' },
    ],
    connections: [
      { from: 'interface', to: 'integration' },
      { from: 'integration', to: 'app' },
      { from: 'app', to: 'database' },
    ],
  },
  stackEntries: [
    ['Laravel', 'backend'],
    ['Vue 3', 'frontend'],
    ['Inertia.js', 'frontend'],
    ['MySQL', 'data'],
    ['Tailwind CSS', 'frontend'],
    ['Docker', 'infrastructure'],
    ['Railway', 'infrastructure'],
  ],
  responsibilities: [
    {
      title: 'projects.beto-y-mas.responsibility.loyalty',
      items: ['projects.beto-y-mas.contributions.1'],
      tags: ['projects.caseStudy.tag.pointsRewards', 'projects.beto-y-mas.tag.weeklyPoints'],
    },
    {
      title: 'projects.beto-y-mas.responsibility.games',
      items: ['projects.beto-y-mas.contributions.2'],
      tags: ['Phaser', 'Memory', 'projects.caseStudy.tag.gamification'],
    },
    {
      title: 'projects.beto-y-mas.responsibility.notifications',
      items: ['projects.beto-y-mas.contributions.3'],
      tags: ['projects.caseStudy.tag.notifications'],
    },
    {
      title: 'projects.beto-y-mas.responsibility.quality',
      items: ['projects.beto-y-mas.contributions.4'],
      tags: ['projects.caseStudy.tag.functionalTesting', 'projects.caseStudy.tag.codeReview'],
    },
    {
      title: 'projects.beto-y-mas.responsibility.collaboration',
      items: ['projects.beto-y-mas.contributions.5'],
      tags: ['Scrum', 'Git', 'GitHub', 'Pull Requests'],
    },
  ],
  recognitions: [
    {
      title: 'projects.recognition.firstPlace',
      event: 'InfoContexto 2026',
      date: '2026-06-15',
      recipient: 'equipo',
      institution: 'Universidad Nacional de Costa Rica',
      summary: 'projects.beto-y-mas.recognitionSummary',
      image: {
        src: 'images/optimized/projects/beto-equipo-infocontexto-2026.webp',
        width: 1280,
        height: 1600,
        title: 'projects.beto-y-mas.recognitionImage.title',
        alt: 'projects.beto-y-mas.recognitionImage.alt',
        description: 'projects.beto-y-mas.recognitionImage.description',
      },
    },
  ],
  gallery: [
    {
      id: 'overview',
      title: 'projects.gallery.overview',
      images: [
        {
          src: 'images/optimized/projects/beto-showcase-preview.jpg',
          width: 683,
          height: 1600,
          title: 'projects.evidence.beto-showcase-preview.title',
          description: 'projects.evidence.beto-showcase-preview.description',
          alt: 'projects.evidence.beto-showcase-preview.alt',
          coverLabel: 'projects.evidence.beto-showcase-preview.title',
          thumbnail: {
            src: 'images/optimized/projects/beto-showcase-card.jpg',
            width: 384,
            height: 900,
          },
        },
      ],
    },
  ],
  links: { website: 'https://betoymas.com/' },
}

// La autorización de estas versiones está documentada en docs/qa/security-privacy-validation.md.
/** @type {ProjectEvidence[]} */
const crHomesPublicEvidence = [
  {
    src: 'images/optimized/projects/cr-homes-realty/01-web-ficha-publica.webp',
    width: 1154,
    height: 617,
    title: 'projects.evidence.01-web-ficha-publica.title',
    description: 'projects.evidence.01-web-ficha-publica.description',
    alt: 'projects.evidence.01-web-ficha-publica.alt',
    thumbnail: {
      src: 'images/optimized/projects/cr-homes-realty/01-web-ficha-publica-card.webp',
      width: 896,
      height: 479,
    },
  },
]

/** @type {ProjectEvidence[]} */
const crHomesManagementEvidence = [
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
    coverLabel: 'projects.evidence.04-web-detalle-propiedad.title',
  },
]

/** @type {ProjectEvidence[]} */
const matchGoWebEvidence = [
  {
    src: 'images/optimized/projects/matchgo/01-web-detalle-complejo.webp',
    width: 1886,
    height: 981,
    title: 'projects.evidence.01-web-detalle-complejo.title',
    description: 'projects.evidence.01-web-detalle-complejo.description',
    alt: 'projects.evidence.01-web-detalle-complejo.alt',
    coverLabel: 'projects.gallery.web',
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
    src: 'images/optimized/projects/matchgo/11-web-reportes.jpg',
    width: 1890,
    height: 1018,
    title: 'projects.evidence.11-web-reportes.title',
    description: 'projects.evidence.11-web-reportes.description',
    alt: 'projects.evidence.11-web-reportes.alt',
  },
  {
    src: 'images/optimized/projects/matchgo/12-web-disponibilidad-precios.jpg',
    width: 1874,
    height: 974,
    title: 'projects.evidence.12-web-disponibilidad-precios.title',
    description: 'projects.evidence.12-web-disponibilidad-precios.description',
    alt: 'projects.evidence.12-web-disponibilidad-precios.alt',
  },
]

/** @type {ProjectEvidence[]} */
const matchGoMobileEvidence = [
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
    coverLabel: 'projects.gallery.mobile',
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

/** @type {ProjectDemo[]} */
const matchGoDemos = [
  ['mobile-reserva-directa', 'directBooking'],
  ['mobile-reserva-y-matchmaking', 'matchmaking'],
  ['mobile-equipos-e-invitaciones', 'teamInvites'],
  ['mobile-comunidades-y-chat', 'communityChat'],
  ['web-gestion-deportiva-y-horarios', 'venueManagement'],
  ['web-reservas-comunidad-y-competicion', 'webCompetition'],
].map(([id, label]) => {
  const mobile = id.startsWith('mobile-')
  const src = 'videos/matchgo/matchgo-' + id
  return {
    id,
    title: `projects.matchgo.demo.${label}.title`,
    transcript: `projects.matchgo.demo.${label}.description`,
    source: {
      src: src + '.mp4',
      width: mobile ? 720 : 1280,
      height: mobile ? 1560 : 656,
      type: 'video/mp4',
    },
    poster: {
      src: src + '-poster.jpg',
      width: mobile ? 443 : 960,
      height: mobile ? 960 : 492,
    },
  }
})

const cimaSystemNodes = {
  mobile: { id: 'mobile', label: 'Android', kind: 'mobile' },
  api: { id: 'api', label: 'projects.architectureFlow.restApi', kind: 'api', technology: 'ASP.NET Core' },
  database: { id: 'database', label: 'SQL Server', kind: 'data' },
}

/** @type {ProjectDiagram} */
const cimaCoverDiagram = {
  nodes: Object.values(cimaSystemNodes),
  connections: [
    { from: 'mobile', to: 'api' },
    { from: 'api', to: 'database' },
  ],
}

/** @type {ProjectContent[]} */
const projectContent = [
  {
    id: 'cr-homes-realty',
    title: 'CR Homes Realty',
    summary: 'projects.cr-homes-realty.summary',
    evidencePublication: 'approved',
    context: {
      type: 'professional',
      organization: 'Flameware Technologies',
      description: 'projects.cr-homes-realty.context',
    },
    problem: 'projects.cr-homes-realty.problem',
    solution: 'projects.cr-homes-realty.solution',
    caseStudySolution: 'projects.cr-homes-realty.caseStudySolution',
    role: 'Software Developer Intern',
    period: { label: 'experience.internshipPeriod' },
    availability: 'projects.availability.noDemo',
    architecture: 'projects.cr-homes-realty.architecture',
    diagram: {
      nodes: [
        { id: 'web-views', label: 'projects.cr-homes-realty.diagram.webViews', kind: 'web', technology: 'PHP', detail: 'projects.cr-homes-realty.diagram.webViewsDetail' },
        { id: 'routing', label: 'projects.cr-homes-realty.diagram.routing', kind: 'api', detail: 'projects.cr-homes-realty.diagram.routingDetail' },
        { id: 'services', label: 'projects.cr-homes-realty.diagram.services', kind: 'backend', detail: 'projects.cr-homes-realty.diagram.servicesDetail' },
        { id: 'repositories', label: 'projects.cr-homes-realty.diagram.repositories', kind: 'adapter', detail: 'Eloquent ORM' },
        { id: 'database', label: 'MySQL', kind: 'data' },
      ],
      connections: [
        { from: 'web-views', to: 'routing' },
        { from: 'routing', to: 'services' },
        { from: 'services', to: 'repositories' },
        { from: 'repositories', to: 'database' },
      ],
    },
    stackEntries: [
      ['PHP', 'backend'],
      ['Flameware Framework', 'backend'],
      ['MySQL', 'data'],
      ['Eloquent ORM', 'data'],
      ['JavaScript', 'frontend'],
      ['CSS', 'frontend'],
      ['Composer', 'tooling'],
      ['Docker', 'infrastructure'],
      ['Git', 'tooling'],
      ['Jira', 'tooling'],
      ['Scrum', 'methodology'],
    ],
    responsibilities: [
      {
        title: 'projects.cr-homes-realty.responsibility.backend',
        items: ['projects.cr-homes-realty.contributions.backend'],
        tags: ['projects.architectureFlow.restApi', 'Flameware Framework', 'DTOs'],
      },
      {
        title: 'projects.cr-homes-realty.responsibility.errorHandling',
        items: ['projects.cr-homes-realty.contributions.errorHandling'],
        tags: ['projects.caseStudy.tag.exceptionHandling', 'HTTP'],
      },
      {
        title: 'projects.cr-homes-realty.responsibility.adminCatalog',
        items: ['projects.cr-homes-realty.contributions.adminCatalog'],
        tags: ['PHP'],
      },
      {
        title: 'projects.responsibility.publicPropertyCatalog',
        items: ['projects.cr-homes-realty.contributions.publicCatalog'],
        tags: ['projects.caseStudy.tag.viewCounts', 'projects.caseStudy.tag.similarProperties'],
      },
      {
        title: 'projects.cr-homes-realty.responsibility.geolocation',
        items: ['projects.cr-homes-realty.contributions.geolocation'],
        tags: ['projects.caseStudy.tag.coordinateProtection', 'projects.caseStudy.tag.currencyConversion'],
      },
      {
        title: 'projects.cr-homes-realty.responsibility.quality',
        items: ['projects.cr-homes-realty.contributions.quality'],
        tags: ['Scrum', 'Git', 'projects.caseStudy.tag.functionalTesting'],
      },
    ],
    results: ['projects.cr-homes-realty.result.integration'],
    gallery: [
      { id: 'public-catalog', title: 'projects.gallery.publicCatalog', images: crHomesPublicEvidence },
      { id: 'property-management', title: 'projects.gallery.propertyManagement', images: crHomesManagementEvidence },
    ],
  },
  betoYMas,
  {
    id: 'matchgo',
    title: 'MatchGo',
    deviceShowcaseCaption: 'projects.matchgo.deviceShowcaseCaption',
    summary: 'projects.matchgo.summary',
    context: {
      type: 'university',
      description: 'projects.matchgo.context',
    },
    problem: 'projects.matchgo.problem',
    solution: 'projects.matchgo.solution',
    caseStudySolution: 'projects.matchgo.caseStudySolution',
    role: 'Backend & Full Stack Developer',
    period: { label: 'projects.matchgo.period' },
    availability: 'projects.availability.noDemo',
    architecture: 'projects.matchgo.architecture',
    diagram: {
      nodes: [
        { id: 'web', label: 'projects.diagram.webClient', kind: 'web', technology: 'React', detail: 'Next.js · React · TypeScript' },
        { id: 'mobile', label: 'projects.diagram.mobileClient', kind: 'mobile', technology: 'Flutter' },
        { id: 'gateway', label: 'API Gateway', kind: 'gateway', technology: 'YARP' },
        { id: 'identity', label: 'Identity', kind: 'service', detail: 'projects.matchgo.diagram.serviceDatabase' },
        { id: 'booking', label: 'Booking', kind: 'service', detail: 'projects.matchgo.diagram.serviceDatabase' },
        { id: 'competition', label: 'Competition', kind: 'service', detail: 'projects.matchgo.diagram.serviceDatabase' },
        { id: 'community', label: 'Community', kind: 'service', detail: 'projects.matchgo.diagram.serviceDatabase' },
        { id: 'matchmaking', label: 'projects.matchgo.diagram.matchmaking', kind: 'model', technology: 'XGBoost · ONNX Runtime' },
      ],
      connections: [
        { from: 'web', to: 'gateway' },
        { from: 'mobile', to: 'gateway' },
        { from: 'gateway', to: 'identity' },
        { from: 'gateway', to: 'booking' },
        { from: 'gateway', to: 'competition' },
        { from: 'gateway', to: 'community' },
        { from: 'competition', to: 'matchmaking' },
      ],
    },
    stackEntries: [
      ['C#', 'backend'],
      ['.NET 10', 'backend'],
      ['ASP.NET Core', 'backend'],
      ['YARP', 'serviceIntegration'],
      ['Entity Framework Core', 'data'],
      ['PostgreSQL', 'data'],
      ['RabbitMQ', 'messaging'],
      ['MassTransit', 'messaging'],
      ['SignalR', 'realtime'],
      ['XGBoost', 'machineLearning'],
      ['ONNX Runtime', 'machineLearning'],
      ['S3', 'objectStorage'],
      ['Docker', 'infrastructure'],
      ['Docker Compose', 'infrastructure'],
      ['Next.js', 'frontend'],
      ['React', 'frontend'],
      ['TypeScript', 'frontend'],
      ['Flutter', 'mobile'],
      ['Git', 'tooling'],
      ['GitHub', 'tooling'],
    ],
    responsibilities: [
      {
        title: 'projects.matchgo.responsibility.backend',
        items: ['projects.matchgo.contributions.backend'],
        tags: ['ASP.NET Core', 'projects.architectureFlow.restApi'],
      },
      {
        title: 'projects.matchgo.responsibility.distributed',
        items: ['projects.matchgo.contributions.distributed'],
        tags: ['YARP', 'Entity Framework Core', 'PostgreSQL'],
      },
      {
        title: 'projects.responsibility.messaging',
        items: ['projects.matchgo.contributions.messaging'],
        tags: ['SignalR'],
      },
      {
        title: 'projects.matchgo.responsibility.matchmaking',
        items: ['projects.matchgo.contributions.matchmaking'],
        tags: ['XGBoost', 'ONNX Runtime', 'Flutter'],
      },
      {
        title: 'projects.matchgo.responsibility.consistency',
        items: ['projects.matchgo.contributions.consistency'],
        tags: ['projects.caseStudy.tag.idempotency', 'S3'],
      },
      {
        title: 'projects.matchgo.responsibility.quality',
        items: ['projects.matchgo.contributions.quality'],
        tags: ['projects.caseStudy.tag.regressionTesting'],
      },
      {
        title: 'projects.matchgo.responsibility.collaboration',
        items: ['projects.matchgo.contributions.collaboration'],
        tags: ['Scrum', 'Git', 'GitHub', 'Pull Requests'],
      },
    ],
    features: ['projects.matchgo.feature.matchmaking'],
    results: ['projects.matchgo.result.integrated'],
    gallery: [
      { id: 'web', title: 'projects.gallery.web', images: matchGoWebEvidence },
      { id: 'mobile', title: 'projects.gallery.mobile', images: matchGoMobileEvidence },
    ],
    demos: matchGoDemos,
  },
  {
    id: 'cima',
    title: 'CIMA',
    summary: 'projects.cima.summary',
    context: {
      type: 'university',
      description: 'projects.cima.context',
    },
    problem: 'projects.cima.problem',
    solution: 'projects.cima.solution',
    caseStudySolution: 'projects.cima.caseStudySolution',
    role: 'projects.cima.role',
    period: { year: 2026 },
    availability: 'projects.availability.inProgress',
    architecture: 'projects.cima.architecture',
    coverDiagram: cimaCoverDiagram,
    diagram: {
      nodes: [
        cimaSystemNodes.mobile,
        { id: 'api', label: 'API', kind: 'api', detail: 'projects.cima.diagram.api' },
        { id: 'application', label: 'Application', kind: 'backend', detail: 'projects.cima.diagram.application' },
        { id: 'domain', label: 'Domain', kind: 'backend', detail: 'projects.cima.diagram.domain' },
        { id: 'infrastructure', label: 'Infrastructure', kind: 'adapter', detail: 'projects.cima.diagram.infrastructure' },
        cimaSystemNodes.database,
      ],
      connections: [
        { from: 'mobile', to: 'api' },
        { from: 'api', to: 'application' },
        { from: 'application', to: 'domain' },
        { from: 'application', to: 'infrastructure' },
        { from: 'infrastructure', to: 'database' },
      ],
    },
    stackEntries: [
      ['ASP.NET Core', 'backend'],
      ['C#', 'backend'],
      ['SQL Server', 'data'],
      ['Entity Framework Core', 'data'],
      ['Kotlin', 'mobile'],
      ['Jetpack Compose', 'mobile'],
      ['JWT', 'authentication'],
      ['Docker', 'infrastructure'],
      ['Docker Compose', 'infrastructure'],
    ],
    responsibilities: [
      {
        title: 'projects.cima.responsibility.architecture',
        items: ['projects.cima.contributions.architecture'],
        tags: ['Clean Architecture'],
      },
      {
        title: 'projects.cima.responsibility.backend',
        items: ['projects.cima.contributions.backend'],
        tags: ['ASP.NET Core', 'projects.architectureFlow.restApi'],
      },
      {
        title: 'projects.cima.responsibility.security',
        items: ['projects.cima.contributions.security'],
        tags: ['JWT'],
      },
      {
        title: 'projects.cima.responsibility.persistence',
        items: ['projects.cima.contributions.persistence'],
        tags: ['SQL Server', 'Entity Framework Core'],
      },
      {
        title: 'projects.responsibility.mobileDevelopment',
        items: ['projects.cima.contributions.mobile'],
        tags: ['Kotlin', 'Jetpack Compose', 'MVVM'],
      },
      {
        title: 'projects.cima.responsibility.quality',
        items: ['projects.cima.contributions.quality'],
        tags: ['Docker Compose'],
      },
    ],
    developmentStatus: 'projects.cima.developmentStatus',
    gallery: [],
  },
]

/** @type {Project[]} */
export const projects = projectContent.map(({ stackEntries, ...project }) => {
  /** @type {Map<string, ProjectStackGroup>} */
  const groups = new Map()
  for (const [technology, groupId] of stackEntries) {
    if (!groups.has(groupId)) {
      groups.set(groupId, { id: groupId, title: `projects.stackGroup.${groupId}`, technologies: [] })
    }
    groups.get(groupId).technologies.push(technology)
  }

  const evidence = project.gallery.flatMap(({ images }) => images)
  const covers = evidence.filter(({ coverLabel }) => coverLabel)
  return {
    ...project,
    summary: project.summary ?? project.solution,
    cover: covers.length ? { type: 'images', images: covers } : { type: 'architecture' },
    stackGroups: [...groups.values()],
    stack: stackEntries.map(([technology]) => technology),
    contributions: project.responsibilities.flatMap(({ items }) => items),
    evidence,
    architectureFlow: covers.length ? undefined : (project.coverDiagram ?? project.diagram).nodes.map(({ label }) => label),
  }
})
