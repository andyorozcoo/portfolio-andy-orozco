<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const navLinks = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#proyecto', label: 'Proyecto' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#contacto', label: 'Contacto' },
]

const isMenuOpen = ref(false)
const activeSection = ref('inicio')
const avatarUnavailable = ref(false)
const isScrolled = ref(false)
const profileImageSrc = `${import.meta.env.BASE_URL}images/optimized/profile/profile-main-avatar.jpg`
let observer
let sectionMutationObserver
const observedSectionIds = new Set()

const closeMenu = () => {
  isMenuOpen.value = false
}

const scrollToSection = (href) => {
  closeMenu()

  const target = document.querySelector(href)

  if (!target) {
    return
  }

  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  target.scrollIntoView({ behavior, block: 'start' })
  history.replaceState(null, '', href)
}

const closeWithEscape = (event) => {
  if (event.key === 'Escape') {
    closeMenu()
  }
}

const closeMenuOnDesktop = () => {
  if (window.innerWidth >= 1024) {
    closeMenu()
  }
}

const updateScrollState = () => {
  isScrolled.value = window.scrollY > 12
}

const observeAvailableSections = () => {
  navLinks.forEach((link) => {
    const section = document.querySelector(link.href)

    if (section && !observedSectionIds.has(section.id)) {
      observer.observe(section)
      observedSectionIds.add(section.id)
    }
  })

  if (observedSectionIds.size === navLinks.length) {
    sectionMutationObserver?.disconnect()
  }
}

watch(isMenuOpen, (isOpen) => {
  document.body.classList.toggle('menu-open', isOpen)
})

onMounted(() => {
  document.addEventListener('keydown', closeWithEscape)
  window.addEventListener('resize', closeMenuOnDesktop)
  window.addEventListener('scroll', updateScrollState, { passive: true })
  updateScrollState()

  observer = new IntersectionObserver(
    (entries) => {
      const visibleEntry = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

      if (visibleEntry?.target?.id) {
        activeSection.value = visibleEntry.target.id
      }
    },
    {
      rootMargin: '-22% 0px -58% 0px',
      threshold: [0.16, 0.32, 0.5],
    },
  )

  observeAvailableSections()

  sectionMutationObserver = new MutationObserver(observeAvailableSections)
  sectionMutationObserver.observe(document.body, { childList: true, subtree: true })
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', closeWithEscape)
  window.removeEventListener('resize', closeMenuOnDesktop)
  window.removeEventListener('scroll', updateScrollState)
  observer?.disconnect()
  sectionMutationObserver?.disconnect()
  observedSectionIds.clear()
  document.body.classList.remove('menu-open')
})
</script>

<template>
  <header
    class="site-header fixed inset-x-0 top-0 z-50"
    :class="{ 'is-scrolled': isScrolled }"
  >
    <nav aria-label="Navegación principal" class="site-nav">
      <a
        href="#inicio"
        aria-label="Andy Orozco, inicio"
        class="nav-identity group"
        @click.prevent="scrollToSection('#inicio')"
      >
        <span class="nav-avatar">
          <span class="overflow-hidden rounded-lg">
            <img
              v-if="!avatarUnavailable"
              :src="profileImageSrc"
              alt="Andy Orozco"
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
          Andy Orozco Castro
        </span>
      </a>

      <div class="ml-auto hidden items-center gap-1 lg:flex">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          class="nav-link"
          :class="{ 'is-active': activeSection === link.href.slice(1) }"
          :aria-current="activeSection === link.href.slice(1) ? 'location' : undefined"
          @click.prevent="scrollToSection(link.href)"
        >
          {{ link.label }}
        </a>
      </div>

      <button
        type="button"
        class="nav-toggle ml-auto lg:hidden"
        :aria-expanded="isMenuOpen"
        aria-controls="mobile-navigation"
        :aria-label="isMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'"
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
        v-if="isMenuOpen"
        id="mobile-navigation"
        class="mobile-nav lg:hidden"
      >
        <div class="mx-auto flex max-w-5xl flex-col">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            :aria-current="activeSection === link.href.slice(1) ? 'location' : undefined"
            class="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors"
            :class="activeSection === link.href.slice(1) ? 'bg-brand-cyan/10 text-brand-cyan' : 'text-muted hover:bg-white/5 hover:text-foreground'"
            @click.prevent="scrollToSection(link.href)"
          >
            {{ link.label }}
          <span v-if="activeSection === link.href.slice(1)" class="size-1.5 rounded-full bg-brand-cyan"></span>
          </a>
        </div>
      </div>
    </Transition>
  </header>
</template>
