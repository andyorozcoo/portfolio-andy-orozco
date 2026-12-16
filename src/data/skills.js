import {
  siCss,
  siDocker,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMysql,
  siPostgresql,
  siPostman,
  siReact,
  siSpringboot,
  siSwagger,
  siTailwindcss,
  siTypescript,
} from 'simple-icons'

/**
 * @typedef {Object} Skill
 * @property {string} name
 * @property {'academic' | 'applied' | 'support' | 'knowledge'} context
 * @property {{ path: string, hex: string }} [icon]
 * @property {string} [logo] Archivo SVG en images/skills.
 * @property {boolean} [wideLogo]
 * @property {string} [symbol] Trazo conceptual sin asociación con una marca.
 * @property {'dotnet' | 'label'} [textStyle] Etiqueta tipográfica que conserva su posición en la cuadrícula.
 * @property {boolean} [outlineIcon]
 * @property {boolean} [lightIcon]
 * @property {string[]} [projectIds]
 * @property {string[]} [experienceIds]
 * @property {string[]} [sourcePaths]
 *
 * @typedef {Object} SkillCategory
 * @property {string} id
 * @property {string} label
 * @property {Skill[]} skills
 */

// academic: práctica documentada en un proyecto universitario.
// applied: práctica documentada en la PPS o en el portafolio.
// support: herramienta de apoyo al desarrollo.
// knowledge: competencia declarada sin una aplicación específica documentada.
/** @type {SkillCategory[]} */
export const skillCategories = [
  {
    id: 'backend',
    label: 'skills.backend',
    skills: [
      { name: 'C#', logo: 'csharp.svg', context: 'academic', projectIds: ['matchgo', 'cima'] },
      { name: '.NET', logo: 'dotnet.svg', context: 'academic', projectIds: ['matchgo'] },
      {
        name: 'ASP.NET Core',
        textStyle: 'dotnet',
        context: 'academic',
        projectIds: ['matchgo', 'cima'],
      },
      { name: 'PHP', logo: 'php.svg', wideLogo: true, context: 'applied', projectIds: ['cr-homes-realty'], experienceIds: ['flameware'] },
      { name: 'Laravel', logo: 'laravel.svg', context: 'academic', projectIds: ['beto-y-mas'] },
      { name: 'Java', logo: 'java.svg', context: 'knowledge' },
      { name: 'Spring Boot', icon: siSpringboot, context: 'knowledge' },
      {
        name: 'REST APIs',
        textStyle: 'label',
        context: 'applied',
        projectIds: ['cr-homes-realty', 'matchgo', 'cima'],
        experienceIds: ['flameware'],
      },
    ],
  },
  {
    id: 'databases',
    label: 'skills.databases',
    skills: [
      { name: 'SQL Server', logo: 'sqlserver.svg', context: 'academic', projectIds: ['cima'] },
      {
        name: 'MySQL',
        icon: siMysql,
        context: 'applied',
        projectIds: ['cr-homes-realty', 'beto-y-mas'],
        experienceIds: ['flameware'],
      },
      { name: 'PostgreSQL', icon: siPostgresql, context: 'academic', projectIds: ['matchgo'] },
      { name: 'Oracle', logo: 'oracle.svg', wideLogo: true, context: 'knowledge' },
    ],
  },
  {
    id: 'frontend',
    label: 'skills.frontend',
    skills: [
      { name: 'Vue.js', logo: 'vuejs.svg', context: 'applied', projectIds: ['beto-y-mas'], sourcePaths: ['package.json'] },
      { name: 'React', icon: siReact, context: 'academic', projectIds: ['matchgo'] },
      { name: 'JavaScript', icon: siJavascript, context: 'applied', sourcePaths: ['src/data/projects.js'] },
      { name: 'TypeScript', icon: siTypescript, context: 'academic', projectIds: ['matchgo'] },
      { name: 'HTML5', icon: siHtml5, context: 'applied', sourcePaths: ['index.html'] },
      { name: 'CSS', icon: siCss, outlineIcon: true, context: 'applied', sourcePaths: ['src/style.css'] },
      { name: 'Tailwind CSS', icon: siTailwindcss, context: 'applied', projectIds: ['beto-y-mas'], sourcePaths: ['src/style.css'] },
      { name: 'Inertia.js', logo: 'inertiajs.svg', context: 'academic', projectIds: ['beto-y-mas'] },
    ],
  },
  {
    id: 'mobile',
    label: 'skills.mobile',
    skills: [
      { name: 'Kotlin', logo: 'kotlin.svg', context: 'academic', projectIds: ['cima'] },
      { name: 'Jetpack Compose', logo: 'jetpackcompose.svg', context: 'academic', projectIds: ['cima'] },
      { name: 'Flutter', logo: 'flutter.svg', context: 'academic', projectIds: ['matchgo'] },
    ],
  },
  {
    id: 'architecture',
    label: 'skills.architecture',
    skills: [
      { name: 'Clean Architecture', context: 'academic', projectIds: ['cima'] },
      { name: 'skills.microservices', context: 'academic', projectIds: ['matchgo'] },
      { name: 'MVC', context: 'knowledge' },
      { name: 'MVVM', context: 'academic', projectIds: ['cima'] },
    ],
  },
  {
    id: 'tools',
    label: 'skills.tools',
    skills: [
      {
        name: 'Docker',
        icon: siDocker,
        context: 'applied',
        projectIds: ['cr-homes-realty', 'beto-y-mas', 'matchgo', 'cima'],
        experienceIds: ['flameware'],
      },
      { name: 'Git', icon: siGit, context: 'applied', projectIds: ['cr-homes-realty'], experienceIds: ['flameware'] },
      { name: 'GitHub', icon: siGithub, lightIcon: true, context: 'support' },
      { name: 'Postman', icon: siPostman, context: 'support' },
      { name: 'Swagger', icon: siSwagger, context: 'support' },
      {
        name: 'AWS S3',
        symbol: 'M5 7a7 3 0 1 0 14 0 7 3 0 1 0-14 0Zm0 0 1.6 12c.2 1.2 2.4 2 5.4 2s5.2-.8 5.4-2L19 7',
        context: 'academic',
        projectIds: ['matchgo'],
      },
      { name: 'Jira', logo: 'jira.svg', context: 'applied', experienceIds: ['flameware'] },
    ],
  },
  {
    id: 'methodologies',
    label: 'skills.methodologies',
    // Iconos conceptuales locales, no logotipos de marcas u organizaciones.
    skills: [
      { name: 'Scrum', logo: 'scrum.svg', context: 'applied', projectIds: ['cr-homes-realty'], experienceIds: ['flameware'] },
      { name: 'Kanban', logo: 'kanban.svg', context: 'knowledge' },
    ],
  },
]
