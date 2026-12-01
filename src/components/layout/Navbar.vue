<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const navLinks = [
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#proyecto', label: 'Proyectos' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#contacto', label: 'Contacto' },
]

const isMenuOpen = ref(false)
const menuToggle = ref(null)
const activeSection = ref('inicio')
const avatarUnavailable = ref(false)
const isScrolled = ref(false)
const profileImageSrc = `${import.meta.env.BASE_URL}images/optimized/profile/profile-main-avatar.jpg`
let observer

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

const closeMenuOnDesktop = () => {
  if (window.innerWidth >= 1024) {
    closeMenu()
  }
}

const updateScrollState = () => {
  isScrolled.value = window.scrollY > 12
}

const observeSections = () => {
  if (!observer) return

  observer.disconnect()
  for (const hash of ['#inicio', ...navLinks.map((link) => link.href)]) {
    const section = document.getElementById(hash.slice(1))
    if (section) observer.observe(section)
  }
}

watch(isMenuOpen, (isOpen) => {
  document.body.classList.toggle('menu-open', isOpen)
})

watch(() => route.name, observeSections, { flush: 'post' })
watch(() => route.fullPath, () => {
  if (isMenuOpen.value) {
    closeMenu()
    menuToggle.value?.focus({ preventScroll: true })
  }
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
      rootMargin: '-72px 0px 0px 0px',
      threshold: [0, 0.16, 0.32, 0.5],
    },
  )

  observeSections()
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', closeWithEscape)
  window.removeEventListener('resize', closeMenuOnDesktop)
  window.removeEventListener('scroll', updateScrollState)
  observer?.disconnect()
  document.body.classList.remove('menu-open')
})
</script>

<template>
  <header
    class="site-header fixed inset-x-0 top-0 z-50"
    :class="{ 'is-scrolled': isScrolled }"
  >
    <nav aria-label="Navegación principal" class="site-nav">
      <RouterLink
        :to="{ path: '/', hash: '#inicio' }"
        aria-label="Andy Orozco Castro, inicio"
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
          Andy Orozco Castro
        </span>
      </RouterLink>

      <div class="ml-auto hidden items-center gap-1 lg:flex">
        <RouterLink
          v-for="link in navLinks"
          :key="link.href"
          :to="{ path: '/', hash: link.href }"
          class="nav-link"
          :class="{ 'is-active': activeSection === link.href.slice(1) }"
          :aria-current="activeSection === link.href.slice(1) ? 'location' : 'false'"
        >
          {{ link.label }}
        </RouterLink>
      </div>

      <button
        ref="menuToggle"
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
            :class="activeSection === link.href.slice(1) ? 'bg-brand-cyan/10 text-brand-cyan' : 'text-muted hover:bg-white/5 hover:text-foreground'"
            @click="closeMenuOnLink"
          >
            {{ link.label }}
            <span v-if="activeSection === link.href.slice(1)" class="size-1.5 rounded-full bg-brand-cyan"></span>
          </RouterLink>
        </div>
      </div>
    </Transition>
  </header>
</template>
