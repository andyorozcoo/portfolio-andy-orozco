import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/inicio', redirect: { path: '/', hash: '#inicio' } },
  { path: '/sobre-mi', redirect: { path: '/', hash: '#sobre-mi' } },
  { path: '/experiencia', redirect: { path: '/', hash: '#experiencia' } },
  { path: '/proyectos', redirect: { path: '/', hash: '#proyecto' } },
  {
    path: '/proyectos/:slug',
    name: 'project-case-study',
    component: () => import('../views/ProjectCaseStudyView.vue'),
    props: true,
  },
  { path: '/proyecto', redirect: { path: '/', hash: '#proyecto' } },
  { path: '/habilidades', redirect: { path: '/', hash: '#habilidades' } },
  { path: '/stack', redirect: { path: '/', hash: '#habilidades' } },
  { path: '/certificaciones', redirect: { path: '/', hash: '#sobre-mi' } },
  { path: '/contacto', redirect: { path: '/', hash: '#contacto' } },
]

let cancelLayoutWait
let scrollRequest = 0

const waitForSectionLayout = (target) => {
  const content = document.getElementById('contenido')
  if (!content) return

  // A block above the destination can still change its position when its chunk mounts.
  const isPending = () => Array.from(content.querySelectorAll('[data-scroll-pending]')).some((block) =>
    !target || block === target || Boolean(block.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING),
  )

  if (!isPending()) return

  return new Promise((resolve) => {
    const finish = () => {
      observer.disconnect()
      cancelLayoutWait = undefined
      resolve()
    }
    const observer = new MutationObserver(() => {
      if (!isPending()) finish()
    })

    cancelLayoutWait = finish
    observer.observe(content, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-scroll-pending'] })
  })
}

const router = createRouter({
  history: createWebHistory(),
  routes,
  async scrollBehavior(to, from, savedPosition) {
    if (router.currentRoute.value !== to) return false

    const request = ++scrollRequest
    cancelLayoutWait?.()

    const target = to.hash ? document.getElementById(to.hash.slice(1)) : null
    const changesPage = to.path !== from.path
    const heading = changesPage && to.name === 'project-case-study'
      ? document.getElementById('case-study-heading')
      : null

    if (!savedPosition && !target) {
      if (from.matched.length > 0) heading?.focus({ preventScroll: true })
      if (!to.hash || heading) return { top: 0, behavior: 'instant' }
      return false
    }

    await waitForSectionLayout(savedPosition ? null : target)
    if (request !== scrollRequest || router.currentRoute.value !== to) return false

    if (savedPosition) {
      if (changesPage && to.name === 'home' && from.name === 'project-case-study') {
        const card = document.getElementById(`project-title-${from.params.slug}`)
        const returnTarget = card ?? document.getElementById('proyecto')
        returnTarget?.focus({ preventScroll: true })
      } else {
        heading?.focus({ preventScroll: true })
      }
      return { ...savedPosition, behavior: 'instant' }
    }

    if (from.matched.length > 0) {
      target.focus({ preventScroll: true })
    }

    const top = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return { el: target, top, behavior: reduceMotion ? 'instant' : 'smooth' }
  },
})

export default router
