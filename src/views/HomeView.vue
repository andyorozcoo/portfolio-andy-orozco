<script setup>
import { computed, defineAsyncComponent, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import HeroSection from '../components/sections/HeroSection.vue'
import ProjectsSection from '../components/sections/ProjectsSection.vue'
import MotionReveal from '../components/ui/MotionReveal.vue'

const pendingSections = reactive(new Set(['experiencia', 'habilidades', 'contacto']))

const loadSection = (id, loader) => defineAsyncComponent({
  loader,
  onError(_error, _retry, fail) {
    pendingSections.delete(id)
    fail()
  },
})

const ExperienceSection = loadSection('experiencia', () => import('../components/sections/ExperienceSection.vue'))
const SkillsSection = loadSection('habilidades', () => import('../components/sections/SkillsSection.vue'))
const ContactSection = loadSection('contacto', () => import('../components/sections/ContactSection.vue'))

const aboutCards = [
  {
    id: 'diplomado-sistemas',
    title: 'Diplomado en Ingeniería en Sistemas',
    year: '2025',
    description: 'Formación en desarrollo de software, bases de datos y resolución de problemas tecnológicos.',
  },
  {
    id: 'estudiante-merito',
    title: 'Estudiante Mérito 2024',
    year: '2024',
    description: 'Reconocimiento por buenas calificaciones, compromiso universitario y rendimiento deportivo.',
  },
]

const activeAboutCardId = ref(null)
let dialogTrigger

const activeAboutCard = computed(() => {
  return aboutCards.find((card) => card.id === activeAboutCardId.value)
})

const openAboutCard = (id) => {
  activeAboutCardId.value = id
}

const closeAboutCard = () => {
  activeAboutCardId.value = null
}

const handleKeydown = (event) => {
  if (!activeAboutCardId.value) return
  if (event.key === 'Escape') {
    closeAboutCard()
  }
  if (event.key === 'Tab') {
    const controls = document.querySelector('[data-home-dialog]')?.querySelectorAll('button, a[href]')
    const first = controls?.[0]
    const last = controls?.[controls.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last?.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first?.focus()
    }
  }
}

watch(activeAboutCardId, async (aboutId) => {
  const isOpen = Boolean(aboutId)
  document.body.classList.toggle('menu-open', isOpen)
  if (isOpen) {
    dialogTrigger = document.activeElement
    await nextTick()
    document.querySelector('[data-home-dialog] button')?.focus()
  } else {
    dialogTrigger?.focus()
  }
})

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', handleKeydown)
  document.body.classList.remove('menu-open')
})
</script>

<template>
  <div>
    <HeroSection />

    <section
      id="experiencia"
      class="section-shell editorial-section"
      tabindex="-1"
      aria-label="Experiencia"
      :data-scroll-pending="pendingSections.has('experiencia') ? '' : null"
    >
      <ExperienceSection @vue:mounted="pendingSections.delete('experiencia')" />
    </section>

    <section id="proyecto" tabindex="-1" aria-labelledby="projects-heading" class="section-shell editorial-section">
      <ProjectsSection />
    </section>

    <section
      id="habilidades"
      class="section-shell editorial-section skills-section"
      tabindex="-1"
      aria-label="Habilidades"
      :data-scroll-pending="pendingSections.has('habilidades') ? '' : null"
    >
      <SkillsSection @vue:mounted="pendingSections.delete('habilidades')" />
    </section>

    <section id="sobre-mi" tabindex="-1" aria-labelledby="about-heading" class="section-shell editorial-section">
      <div class="section-container formation-layout">
        <MotionReveal as="header" class="section-heading formation-heading" :y="16" :scale="1">
          <p class="section-eyebrow">Sobre mí</p>
          <h2 id="about-heading" class="mt-3">Más allá del código</h2>
          <p class="mt-4 text-muted">Formación, reconocimientos y experiencias que han contribuido a mi crecimiento profesional.</p>
          <div class="formation-intro">
            <p>Soy desarrollador full stack en formación y estudiante de Ingeniería en Sistemas de Información en la Universidad Nacional de Costa Rica.</p>
            <p>Mi trayectoria combina desarrollo de software, trabajo colaborativo, participación universitaria y formación técnica orientada a crear soluciones funcionales y bien estructuradas.</p>
          </div>
        </MotionReveal>
        <ol class="formation-list">
          <MotionReveal v-for="(card, index) in aboutCards" :key="card.id" as="li" class="formation-milestone" :delay="index * 0.06" :y="18" :scale="1">
            <div class="formation-node" aria-hidden="true"></div>
            <time class="formation-year" :datetime="card.year">{{ card.year }}</time>
            <article class="formation-entry">
              <h3 class="text-xl font-semibold tracking-tight">{{ card.title }}</h3>
              <p class="mt-2.5 text-base leading-relaxed text-muted">{{ card.description }}</p>
              <button
                type="button"
                class="text-link formation-evidence"
                aria-haspopup="dialog"
                :aria-label="`Ver evidencia de ${card.title}`"
                @click="openAboutCard(card.id)"
              >
                Ver evidencia
              </button>
            </article>
          </MotionReveal>
        </ol>
      </div>

      <Teleport to="body">
        <Transition
          enter-active-class="transition duration-250 ease-out"
          enter-from-class="opacity-0"
          enter-to-class="opacity-100"
          leave-active-class="transition duration-180 ease-in"
          leave-from-class="opacity-100"
          leave-to-class="opacity-0"
        >
          <div
            v-if="activeAboutCard"
            data-home-dialog
            class="editorial-dialog fixed inset-0 z-[90] grid place-items-center p-4"
            role="dialog"
            aria-modal="true"
            :aria-label="activeAboutCard.title"
            @click.self="closeAboutCard"
          >
            <button
              type="button"
              class="absolute right-4 top-4 z-20 grid size-11 place-items-center rounded-xl border border-line bg-surface text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-cyan/40 hover:text-brand-cyan"
              aria-label="Cerrar evidencia"
              @click="closeAboutCard"
            >
              <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8">
                <path stroke-linecap="round" d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>

            <Transition
              appear
              enter-active-class="transition duration-300 ease-out"
              enter-from-class="translate-y-3 opacity-0 scale-[0.98]"
              enter-to-class="translate-y-0 opacity-100 scale-100"
            >
              <article class="premium-card dialog-content relative w-full max-w-2xl rounded-2xl p-5 sm:p-8">
                <div class="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-cyan/55 to-transparent"></div>
                <p class="text-xs font-semibold uppercase tracking-[0.24em] text-brand-cyan">{{ activeAboutCard.year }}</p>
                <h3 class="mt-3 text-xl font-semibold text-foreground">{{ activeAboutCard.title }}</h3>
                <p class="mt-3 text-sm leading-relaxed text-muted">{{ activeAboutCard.description }}</p>

                <div class="mt-6 grid min-h-56 place-items-center rounded-2xl border border-dashed border-brand-cyan/20 bg-white/3 p-6 text-center">
                  <div>
                    <p class="text-sm font-semibold text-foreground">Espacio para evidencia</p>
                    <p class="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-muted">
                      Aquí se puede mostrar el título, reconocimiento o comprobante correspondiente cuando agregues el archivo.
                    </p>
                  </div>
                </div>
              </article>
            </Transition>
          </div>
        </Transition>
      </Teleport>
    </section>

    <section
      id="contacto"
      class="section-shell editorial-section"
      tabindex="-1"
      aria-label="Contacto"
      :data-scroll-pending="pendingSections.has('contacto') ? '' : null"
    >
      <ContactSection @vue:mounted="pendingSections.delete('contacto')" />
    </section>
  </div>
</template>
