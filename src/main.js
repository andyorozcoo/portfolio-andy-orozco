import { createApp, watch } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import { initializeI18n, useI18n } from './i18n'
import { projects } from './data/projects'

initializeI18n()

const { locale, t } = useI18n()
const description = document.querySelector('meta[name="description"]')
const canonical = document.querySelector('link[rel="canonical"]')
const homeUrl = canonical?.href

watch([router.currentRoute, locale], ([route]) => {
  const isCaseStudy = route.name === 'project-case-study'
  const project = isCaseStudy ? projects.find(({ id }) => id === route.params.slug) : undefined
  const title = project
    ? t('metadata.projectTitle', { project: project.title })
    : t(isCaseStudy ? 'metadata.projectNotFoundTitle' : 'metadata.title')
  const summary = project
    ? t(project.summary)
    : t(isCaseStudy ? 'projects.caseStudy.notFoundDescription' : 'metadata.description')

  document.title = title
  description?.setAttribute('content', summary)
  if (homeUrl) canonical.href = project ? new URL(`proyectos/${project.id}`, homeUrl).href : homeUrl
}, { immediate: true })

createApp(App).use(router).mount('#app')
