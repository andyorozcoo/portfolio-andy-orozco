/**
 * @typedef {Object} ExperienceGalleryItem
 * @property {string} src
 * @property {number} width
 * @property {number} height
 * @property {string} alt
 * @property {string} title
 * @property {string} [description]
 *
 * @typedef {Object} Experience
 * @property {string} id
 * @property {string} role
 * @property {string} organization
 * @property {string} area
 * @property {string} period
 * @property {string[]} [paragraphs]
 * @property {string} [project]
 * @property {{ label: string, items: string[] }[]} [stack]
 * @property {{ title: string, description: string, emphasis?: string }[]} [contributions]
 * @property {ExperienceGalleryItem[]} [gallery]
 */

/** @type {Experience[]} */
export const experiences = [
  {
    id: 'flameware',
    role: 'Software Developer Intern',
    organization: 'Flameware Technologies',
    area: 'Práctica Profesional Supervisada',
    period: 'agosto – noviembre de 2026',
    project: 'CR Homes Realty',
    stack: [
      { label: 'Tecnologías', items: ['PHP', 'Flameware Framework', 'MySQL'] },
      { label: 'Herramientas', items: ['Composer', 'Docker', 'Git', 'Jira'] },
      { label: 'Metodología', items: ['Scrum'] },
    ],
    contributions: [
      {
        title: 'Gestión de errores',
        emphasis: 'gestión de excepciones',
        description:
          'Implementé un sistema centralizado de gestión de excepciones y traducción de errores de base de datos, facilitando el manejo consistente de errores de negocio.',
      },
      {
        title: 'Renderizado de vistas PHP',
        emphasis: 'renderizado de vistas PHP',
        description:
          'Desarrollé componentes base para el renderizado de vistas PHP y su integración con la arquitectura existente.',
      },
      {
        title: 'APIs REST para catálogos',
        emphasis: 'registro, búsqueda, filtrado y paginación',
        description:
          'Implementé funcionalidades de gestión de catálogos mediante APIs REST, incluyendo registro, búsqueda, filtrado y paginación.',
      },
      {
        title: 'Catálogo público de propiedades',
        emphasis: 'contador de visitas',
        description:
          'Desarrollé funcionalidades del catálogo público de propiedades, incluyendo fichas de detalle, contador de visitas y recomendaciones de propiedades similares.',
      },
      {
        title: 'Búsqueda geográfica',
        emphasis: 'protección de coordenadas',
        description:
          'Implementé funcionalidades de búsqueda geográfica, protección de coordenadas y conversión monetaria, incorporando validaciones y pruebas técnicas.',
      },
    ],
  },
  {
    id: 'estudiante-asistente',
    role: 'Estudiante Asistente',
    organization: 'Universidad Nacional de Costa Rica',
    area: 'Promoción Estudiantil',
    period: '2023–2026',
    paragraphs: [
      'Desde que inicié mi carrera universitaria en 2023, también tuve la oportunidad de formar parte del área de Promoción Estudiantil como estudiante asistente, una experiencia que me acompañó durante toda mi formación universitaria.',
      'A lo largo de estos cuatro años participé en la organización, coordinación y liderazgo de diferentes actividades deportivas, recreativas e institucionales, compartiendo experiencias con estudiantes y miembros de la comunidad universitaria.',
      'Esta etapa me permitió crecer tanto personal como profesionalmente, asumir nuevas responsabilidades y fortalecer habilidades como el liderazgo, la comunicación, el trabajo en equipo y la resolución de problemas. Más allá de mi formación en ingeniería, fue una experiencia que marcó significativamente mi paso por la universidad',
    ],
    gallery: [
      {
        src: '/images/optimized/experience/assistant-activity-01.jpg',
        width: 900,
        height: 676,
        alt: 'Actividad grupal de integración universitaria en la Universidad Nacional',
        title: 'Participación universitaria',
        description: 'Acompañamiento en dinámicas de integración, convivencia y trabajo en equipo.',
      },
      {
        src: '/images/optimized/experience/assistant-activity-02.jpg',
        width: 900,
        height: 676,
        alt: 'Dinámica recreativa con estudiantes en actividad universitaria',
        title: 'Actividades institucionales',
        description: 'Apoyo logístico y coordinación de espacios recreativos para estudiantes.',
      },
      {
        src: '/images/optimized/experience/assistant-heredia.jpg',
        width: 900,
        height: 600,
        alt: 'Equipo de fútbol universitario durante indicaciones técnicas',
        title: 'Área deportiva',
        description: 'Acompañamiento en procesos deportivos y comunicación con equipos universitarios.',
      },
      {
        src: '/images/optimized/experience/assistant-cycle-02.jpg',
        width: 900,
        height: 676,
        alt: 'Grupo de estudiantes participando en actividad de inicio de ciclo',
        title: 'Inicio de ciclo',
        description: 'Participación activa en actividades de bienvenida e integración estudiantil.',
      },
      {
        src: '/images/optimized/experience/assistant-cycle-03.jpg',
        width: 900,
        height: 676,
        alt: 'Equipo de promoción estudiantil dando indicaciones a estudiantes',
        title: 'Liderazgo estudiantil',
        description: 'Organización, orientación y apoyo directo durante actividades universitarias.',
      },
      {
        src: '/images/optimized/experience/assistant-cycle-01.jpg',
        width: 900,
        height: 676,
        alt: 'Estudiantes asistentes coordinando una dinámica al aire libre',
        title: 'Trabajo en equipo',
        description: 'Coordinación colaborativa para ejecutar dinámicas seguras y ordenadas.',
      },
      {
        src: '/images/optimized/experience/assistant-limon.jpg',
        width: 446,
        height: 900,
        alt: 'Equipo universitario de fútbol recibiendo indicaciones en Limón',
        title: 'Representación deportiva',
        description: 'Acompañamiento en torneos y espacios de representación universitaria.',
      },
      {
        src: '/images/optimized/experience/assistant-perez.jpg',
        width: 900,
        height: 675,
        alt: 'Grupo universitario reunido en actividad institucional',
        title: 'Convivencia universitaria',
        description: 'Espacios que fortalecen disciplina, compañerismo y sentido de pertenencia.',
      },
      {
        src: '/images/optimized/experience/assistant-open-doors-02.jpg',
        width: 900,
        height: 675,
        alt: 'Estudiantes de Ingeniería en Sistemas en actividad de puertas abiertas',
        title: 'Puertas abiertas',
        description: 'Participación en actividades institucionales y promoción de vida universitaria.',
      },
      {
        src: '/images/optimized/experience/assistant-open-doors-01.jpg',
        width: 676,
        height: 900,
        alt: 'Actividad deportiva con estudiantes durante puertas abiertas',
        title: 'Promoción estudiantil',
        description: 'Apoyo en dinámicas deportivas para acercar la universidad a nuevos estudiantes.',
      },
      {
        src: '/images/optimized/experience/assistant-puerto-viejo.jpg',
        width: 900,
        height: 599,
        alt: 'Actividad recreativa con estudiantes en Puerto Viejo',
        title: 'Equipo de Promoción Estudiantil',
        description: 'Organización de actividades que combinan deporte, convivencia y liderazgo.',
      },
      {
        src: '/images/optimized/experience/assistant-team.jpg',
        width: 900,
        height: 676,
        alt: 'Equipo de estudiantes asistentes de la Universidad Nacional',
        title: 'Actividades recreativas',
        description: 'Trabajo colaborativo con estudiantes asistentes y el área de promoción estudiantil.',
      },
    ],
  },
]
