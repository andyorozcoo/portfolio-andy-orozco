/**
 * @typedef {Object} ExperienceGalleryItem
 * @property {string} src
 * @property {number} width
 * @property {number} height
 * @property {string} alt
 * @property {string} title
 * @property {string} [description]
 * @property {boolean} [uncroppedPreview] Conserva el encuadre completo en la previsualización.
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
    area: 'experience.internship',
    period: 'experience.internshipPeriod',
    project: 'CR Homes Realty',
    stack: [
      { label: 'experience.technologies', items: ['PHP', 'Flameware Framework', 'MySQL'] },
      { label: 'experience.tools', items: ['Composer', 'Docker', 'Git', 'Jira'] },
      { label: 'experience.methodology', items: ['Scrum'] },
    ],
    contributions: [
      {
        title: 'experience.contributions.errorHandling.title',
        emphasis: 'experience.contributions.errorHandling.emphasis',
        description: 'experience.contributions.errorHandling.description',
      },
      {
        title: 'experience.contributions.phpRendering.title',
        emphasis: 'experience.contributions.phpRendering.emphasis',
        description: 'experience.contributions.phpRendering.description',
      },
      {
        title: 'experience.contributions.catalogApis.title',
        emphasis: 'experience.contributions.catalogApis.emphasis',
        description: 'experience.contributions.catalogApis.description',
      },
      {
        title: 'experience.contributions.publicCatalog.title',
        emphasis: 'experience.contributions.publicCatalog.emphasis',
        description: 'experience.contributions.publicCatalog.description',
      },
      {
        title: 'experience.contributions.geographicSearch.title',
        emphasis: 'experience.contributions.geographicSearch.emphasis',
        description: 'experience.contributions.geographicSearch.description',
      },
    ],
  },
  {
    id: 'estudiante-asistente',
    role: 'experience.studentAssistant',
    organization: 'Universidad Nacional de Costa Rica',
    area: 'experience.studentEngagement',
    period: '2023–2026',
    paragraphs: [
      'experience.studentStory.1',
      'experience.studentStory.2',
      'experience.studentStory.3',
    ],
    gallery: [
      {
        src: '/images/optimized/experience/assistant-activity-01.jpg',
        width: 900,
        height: 676,
        alt: 'experience.gallery.assistant-activity-01.alt',
        title: 'experience.gallery.assistant-activity-01.title',
        description: 'experience.gallery.assistant-activity-01.description',
      },
      {
        src: '/images/optimized/experience/assistant-activity-02.jpg',
        width: 900,
        height: 676,
        alt: 'experience.gallery.assistant-activity-02.alt',
        title: 'experience.gallery.assistant-activity-02.title',
        description: 'experience.gallery.assistant-activity-02.description',
      },
      {
        src: '/images/optimized/experience/assistant-heredia.jpg',
        width: 900,
        height: 600,
        alt: 'experience.gallery.assistant-heredia.alt',
        title: 'experience.gallery.assistant-heredia.title',
        description: 'experience.gallery.assistant-heredia.description',
      },
      {
        src: '/images/optimized/experience/assistant-cycle-02.jpg',
        width: 900,
        height: 676,
        alt: 'experience.gallery.assistant-cycle-02.alt',
        title: 'experience.gallery.assistant-cycle-02.title',
        description: 'experience.gallery.assistant-cycle-02.description',
      },
      {
        src: '/images/optimized/experience/assistant-cycle-03.jpg',
        width: 900,
        height: 676,
        alt: 'experience.gallery.assistant-cycle-03.alt',
        title: 'experience.gallery.assistant-cycle-03.title',
        description: 'experience.gallery.assistant-cycle-03.description',
      },
      {
        src: '/images/optimized/experience/assistant-cycle-01.jpg',
        width: 900,
        height: 676,
        alt: 'experience.gallery.assistant-cycle-01.alt',
        title: 'experience.gallery.assistant-cycle-01.title',
        description: 'experience.gallery.assistant-cycle-01.description',
      },
      {
        src: '/images/optimized/experience/assistant-sports-team.webp',
        width: 1600,
        height: 898,
        uncroppedPreview: true,
        alt: 'experience.gallery.assistant-limon.alt',
        title: 'experience.gallery.assistant-limon.title',
        description: 'experience.gallery.assistant-limon.description',
      },
      {
        src: '/images/optimized/experience/assistant-perez.jpg',
        width: 900,
        height: 675,
        alt: 'experience.gallery.assistant-perez.alt',
        title: 'experience.gallery.assistant-perez.title',
        description: 'experience.gallery.assistant-perez.description',
      },
      {
        src: '/images/optimized/experience/assistant-open-doors-02.jpg',
        width: 900,
        height: 675,
        alt: 'experience.gallery.assistant-open-doors-02.alt',
        title: 'experience.gallery.assistant-open-doors-02.title',
        description: 'experience.gallery.assistant-open-doors-02.description',
      },
      {
        src: '/images/optimized/experience/assistant-open-doors-01.jpg',
        width: 676,
        height: 900,
        alt: 'experience.gallery.assistant-open-doors-01.alt',
        title: 'experience.gallery.assistant-open-doors-01.title',
        description: 'experience.gallery.assistant-open-doors-01.description',
      },
      {
        src: '/images/optimized/experience/assistant-puerto-viejo.jpg',
        width: 900,
        height: 599,
        alt: 'experience.gallery.assistant-puerto-viejo.alt',
        title: 'experience.gallery.assistant-puerto-viejo.title',
        description: 'experience.gallery.assistant-puerto-viejo.description',
      },
      {
        src: '/images/optimized/experience/assistant-team.jpg',
        width: 900,
        height: 676,
        alt: 'experience.gallery.assistant-team.alt',
        title: 'experience.gallery.assistant-team.title',
        description: 'experience.gallery.assistant-team.description',
      },
      {
        src: '/images/optimized/experience/assistant-promotion-team.webp',
        width: 1600,
        height: 1200,
        uncroppedPreview: true,
        alt: 'experience.gallery.assistant-promotion-team.alt',
        title: 'experience.gallery.assistant-promotion-team.title',
        description: 'experience.gallery.assistant-promotion-team.description',
      },
    ],
  },
]
