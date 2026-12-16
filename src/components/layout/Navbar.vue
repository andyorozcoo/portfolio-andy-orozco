<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import LanguageSelector from '../ui/LanguageSelector.vue'
import { useI18n } from '../../i18n'

const route = useRoute()
const { locale, t } = useI18n()
const ownerName = 'Andy Orozco Castro'

const navLinks = [
  { href: '#experiencia', label: 'navigation.experience' },
  { href: '#proyecto', label: 'navigation.projects' },
  { href: '#habilidades', label: 'navigation.skills' },
  { href: '#sobre-mi', label: 'navigation.about' },
  { href: '#contacto', label: 'navigation.contact' },
]

const sectionIds = ['inicio', ...navLinks.map(({ href }) => href.slice(1))]
const isMenuOpen = ref(false)
const menuToggle = ref(null)
const navRow = ref(null)
const desktopLinks = ref(null)
const activeSection = ref('inicio')
const indicatorStyle = ref(null)
const avatarUnavailable = ref(false)
const isScrolled = ref(false)
const profileImageSrc = `${import.meta.env.BASE_URL}images/optimized/profile/profile-main-avatar.jpg`
let resizeObserver
let frameId
let layoutChanged = true
let sections = []
let sectionPositions = []
let anchorOffset = 0
let scrollLimit = 0

const closeMenu = () => {
  isMenuOpen.value = false
}

const closeMenuOnLink = (event) => {
  if (event.button === 0 && !event.metaKey && !event.altKey && !event.ctrlKey && !event.shiftKey) {
    if (isMenuOpen.value) menuToggle.value?.focus({ preventScroll: true })
    closeMenu()
  }
}

const closeWithEscape = (event) => {
  if (event.key === 'Escape' && isMenuOpen.value) {
    closeMenu()
    menuToggle.value?.focus({ preventScroll: true })
  }
}

const observeSections = () => {
  if (!resizeObserver) return

  sections.forEach((section) => resizeObserver.unobserve(section))
  sections = route.name === 'home'
    ? sectionIds.map((id) => document.getElementById(id)).filter(Boolean)
    : []
  sections.forEach((section) => resizeObserver.observe(section))
}

// Use layout positions so a section's visual transform does not move its activation point.
const getSectionTop = (section) => {
  let top = 0
  for (let element = section; element;) {
    const parent = element.offsetParent
    top += element.offsetTop + (parent?.clientTop ?? 0)
    element = parent
  }
  return top
}

const measureLayout = () => {
  const row = navRow.value
  const root = document.documentElement
  const scrollingElement = document.scrollingElement ?? root
  const border = Number.parseFloat(getComputedStyle(row.parentElement).borderBottomWidth)
  const gap = Number.parseFloat(getComputedStyle(root).fontSize) / 2
  const offset = row.getBoundingClientRect().height + border + gap

  sectionPositions = sections.map((section) => ({ id: section.id, top: getSectionTop(section) }))
  scrollLimit = Math.max(0, scrollingElement.scrollHeight - scrollingElement.clientHeight)
  if (offset !== anchorOffset) {
    anchorOffset = offset
    root.style.setProperty('--nav-anchor-offset', `${offset}px`)
  }
  layoutChanged = false
}

const sectionAtScroll = (scrollY) => {
  if (route.name === 'project-case-study') return 'proyecto'
  if (scrollY <= 1) return 'inicio'
  if (scrollLimit > 1 && scrollY >= scrollLimit - 1 && sectionPositions.at(-1)?.id === 'contacto') {
    return 'contacto'
  }

  const activationPoint = scrollY + anchorOffset + 1
  for (let index = sectionPositions.length - 1; index >= 0; index--) {
    if (sectionPositions[index].top <= activationPoint) return sectionPositions[index].id
  }
  return 'inicio'
}

const positionIndicator = () => {
  const links = desktopLinks.value
  const container = links.getBoundingClientRect()
  if (!container.width) {
    indicatorStyle.value = null
    return
  }
  if (activeSection.value === 'inicio') return

  const link = links.querySelector(`[data-nav-section="${activeSection.value}"]`)
  if (!link) return

  const bounds = link.getBoundingClientRect()
  const width = Math.min(bounds.width * 0.38, 2 * Number.parseFloat(getComputedStyle(link).fontSize))
  const start = bounds.left - container.left - links.clientLeft + (bounds.width - width) / 2
  indicatorStyle.value = { width: `${width}px`, transform: `translateX(${start}px)` }
}

const syncScrollState = () => {
  frameId = undefined
  const measured = layoutChanged
  if (measured) measureLayout()

  const scrollY = Math.max(0, window.scrollY)
  isScrolled.value = scrollY > 12
  const nextSection = sectionAtScroll(scrollY)
  if (!measured && nextSection === activeSection.value) return

  activeSection.value = nextSection
  positionIndicator()
}

const queueScrollUpdate = () => {
  if (navRow.value && frameId === undefined) frameId = window.requestAnimationFrame(syncScrollState)
}

const invalidateLayout = () => {
  layoutChanged = true
  queueScrollUpdate()
}

const handleResize = () => {
  if (window.innerWidth >= 1024) closeMenu()
  invalidateLayout()
}

watch(isMenuOpen, (isOpen) => {
  document.body.classList.toggle('menu-open', isOpen)
})

watch(() => route.name, () => {
  observeSections()
}, { flush: 'post' })

watch(locale, invalidateLayout, { flush: 'post' })

watch(() => route.fullPath, () => {
  if (isMenuOpen.value) {
    closeMenu()
    menuToggle.value?.focus({ preventScroll: true })
  }
  invalidateLayout()
}, { flush: 'post' })

onMounted(() => {
  document.addEventListener('keydown', closeWithEscape)
  window.addEventListener('resize', handleResize)
  window.addEventListener('scroll', queueScrollUpdate, { passive: true })
  resizeObserver = new ResizeObserver(invalidateLayout)
  resizeObserver.observe(navRow.value)
  resizeObserver.observe(desktopLinks.value)
  resizeObserver.observe(document.body)
  observeSections()
  measureLayout()
  queueScrollUpdate()
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', closeWithEscape)
  window.removeEventListener('resize', handleResize)
  window.removeEventListener('scroll', queueScrollUpdate)
  resizeObserver?.disconnect()
  if (frameId !== undefined) window.cancelAnimationFrame(frameId)
  document.documentElement.style.removeProperty('--nav-anchor-offset')
  document.body.classList.remove('menu-open')
})
</script>

<template>
  <header
    class="site-header fixed inset-x-0 top-0 z-50"
    :class="{ 'is-scrolled': isScrolled }"
  >
    <nav ref="navRow" :aria-label="t('navigation.label')" class="site-nav">
      <RouterLink
        :to="{ path: '/', hash: '#inicio' }"
        :aria-label="t('navigation.home', { name: ownerName })"
        :aria-current="activeSection === 'inicio' ? 'location' : 'false'"
        class="nav-identity group"
        @click="closeMenuOnLink"
      >
        <span class="nav-avatar">
          <span class="overflow-hidden rounded-lg">
            <img
              v-if="!avatarUnavailable"
              :src="profileImageSrc"
              alt=""
              width="36"
              height="36"
              class="size-9 object-cover object-[center_28%]"
              loading="eager"
              decoding="async"
              @error="avatarUnavailable = true"
            />
            <span v-else class="grid size-9 place-items-center text-xs font-semibold tracking-wide text-brand-cyan">
              AO
            </span>
          </span>
        </span>
        <span class="text-sm font-semibold tracking-[-0.02em] text-foreground">
          {{ ownerName }}
        </span>
      </RouterLink>

      <div ref="desktopLinks" class="relative ml-auto hidden items-center gap-1 lg:flex">
        <RouterLink
          v-for="link in navLinks"
          :key="link.href"
          :to="{ path: '/', hash: link.href }"
          class="nav-link"
          :data-nav-section="link.href.slice(1)"
          :class="{ 'is-active': activeSection === link.href.slice(1) }"
          :aria-current="activeSection === link.href.slice(1) ? 'location' : 'false'"
        >
          {{ t(link.label) }}
        </RouterLink>
        <span
          v-if="indicatorStyle"
          class="nav-indicator"
          :class="{ 'is-visible': activeSection !== 'inicio' }"
          :style="indicatorStyle"
          aria-hidden="true"
        ></span>
      </div>

      <div class="hidden shrink-0 lg:block">
        <LanguageSelector />
      </div>

      <button
        ref="menuToggle"
        type="button"
        class="nav-toggle ml-auto lg:hidden"
        :aria-expanded="isMenuOpen"
        aria-controls="mobile-navigation"
        :aria-label="t(isMenuOpen ? 'navigation.closeMenu' : 'navigation.openMenu')"
        @click="isMenuOpen = !isMenuOpen"
      >
        <svg v-if="!isMenuOpen" viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.7">
          <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg v-else viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.7">
          <path stroke-linecap="round" d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </nav>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="-translate-y-2 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <div
        v-show="isMenuOpen"
        id="mobile-navigation"
        class="mobile-nav lg:hidden"
      >
        <div class="mx-auto flex max-w-5xl flex-col">
          <RouterLink
            v-for="link in navLinks"
            :key="link.href"
            :to="{ path: '/', hash: link.href }"
            :aria-current="activeSection === link.href.slice(1) ? 'location' : 'false'"
            class="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors"
            :class="activeSection === link.href.slice(1) ? 'text-brand-blue' : 'text-muted hover:text-foreground'"
            @click="closeMenuOnLink"
          >
            <span class="mobile-nav-label">{{ t(link.label) }}</span>
          </RouterLink>
          <div class="mt-3 self-start">
            <LanguageSelector />
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>
