<script setup>
import { computed, defineAsyncComponent, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import HeroSection from '../components/sections/HeroSection.vue'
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

const projectStack = [
  'Laravel',
  'Vue 3',
  'Inertia.js',
  'MySQL',
  'TailwindCSS',
  'Docker',
  'Railway',
  'Scrum',
]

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

const unavailableProjectImages = ref(new Set())
const activeProject = ref(null)
const activeAboutCardId = ref(null)
let dialogTrigger

const projectImagesPath = `${import.meta.env.BASE_URL}images/optimized/projects/`
const projectUrl = 'https://betoymas.com/'

const projectCards = [
  {
    id: 'beto-y-mas',
    title: 'Beto y Más',
    subtitle: 'Plataforma de fidelización y gamificación',
    role: 'Full Stack Developer',
    description:
      'Sistema web desarrollado para centralizar clientes, puntos, recompensas, promociones y dinámicas de fidelización mediante una plataforma moderna y modular.',
    stack: projectStack,
    image: { src: `${projectImagesPath}beto-showcase-card.jpg`, width: 384, height: 900 },
    preview: { src: `${projectImagesPath}beto-showcase-preview.jpg`, width: 683, height: 1600 },
    url: projectUrl,
    available: true,
  },
  {
    id: 'proximamente',
    title: 'Próximamente',
    subtitle: 'Nueva experiencia digital en desarrollo',
    role: 'Frontend Developer',
    description:
      'Espacio reservado para un próximo caso de estudio con enfoque en interfaces modernas, rendimiento y una experiencia de usuario cuidada.',
    stack: ['Vue 3', 'TailwindCSS', 'API REST', 'UX/UI'],
    available: false,
  },
]

const activeAboutCard = computed(() => {
  return aboutCards.find((card) => card.id === activeAboutCardId.value)
})

const openAboutCard = (id) => {
  activeAboutCardId.value = id
}

const closeAboutCard = () => {
  activeAboutCardId.value = null
}

const openProjectPreview = (project) => {
  activeProject.value = project
}

const closeProjectPreview = () => {
  activeProject.value = null
}

const handleKeydown = (event) => {
  if (!activeProject.value && !activeAboutCardId.value) return
  if (event.key === 'Escape') {
    closeAboutCard()
    closeProjectPreview()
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

watch([activeProject, activeAboutCardId], async ([project, aboutId]) => {
  const isOpen = Boolean(project || aboutId)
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
      class="section-shell editorial-section experience-section"
      tabindex="-1"
      aria-label="Experiencia"
      :data-scroll-pending="pendingSections.has('experiencia') ? '' : null"
    >
      <ExperienceSection @vue:mounted="pendingSections.delete('experiencia')" />
    </section>

    <section id="proyecto" tabindex="-1" aria-labelledby="projects-heading" class="section-shell editorial-section">
      <div class="section-container">
        <MotionReveal as="header" class="section-heading mb-8" :y="16" :scale="1" :delay="0.02">
          <p class="section-eyebrow">Proyecto principal</p>
          <h2 id="projects-heading" class="mt-3 text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">Beto y Más</h2>
          <p class="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Proyecto real orientado a fidelización, puntos y gamificación para clientes.
          </p>
        </MotionReveal>

        <div class="project-list">
          <MotionReveal
            v-for="(project, index) in projectCards"
            :key="project.id"
            as="article"
            class="project-card"
            :class="{ 'is-pending': !project.available }"
            :delay="0.1 + index * 0.08"
            :y="16"
            :scale="1"
          >
            <div v-if="project.available" class="project-media">
              <button
                v-if="project.image && project.preview && !unavailableProjectImages.has(project.id)"
                type="button"
                class="project-preview"
                aria-haspopup="dialog"
                :aria-label="`Abrir vista previa de ${project.title}`"
                @click="openProjectPreview(project)"
              >
                <img
                  :src="project.image.src"
                  :alt="`Vista previa de ${project.title}`"
                  :width="project.image.width"
                  :height="project.image.height"
                  loading="lazy"
                  decoding="async"
                  @error="unavailableProjectImages.add(project.id)"
                />
                <span class="project-preview-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.6">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5" />
                  </svg>
                </span>
              </button>
              <div v-else class="grid h-full place-items-center p-6 text-center">
                <div>
                  <p class="text-2xl font-semibold text-foreground">{{ project.title }}</p>
                  <p class="mt-2 text-sm text-muted">{{ project.subtitle }}</p>
                </div>
              </div>
            </div>

            <div class="project-body">
              <div>
                <h3 class="text-2xl font-semibold text-foreground">{{ project.title }}</h3>
                <p class="mt-1 text-sm font-semibold text-brand-cyan">
                  {{ project.subtitle }}
                </p>
                <p class="editorial-meta mt-3 text-muted">Rol · {{ project.role }}</p>
              </div>

              <p class="project-description mt-5 text-base leading-relaxed text-muted">
                {{ project.description }}
              </p>

              <div class="project-stack mt-5">
                <p class="editorial-meta mb-3 text-muted">Stack</p>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="item in project.stack"
                    :key="`${project.id}-${item}`"
                    class="premium-pill rounded-lg px-3 py-1.5 text-sm"
                  >
                    {{ item }}
                  </span>
                </div>
              </div>

              <div class="project-actions">
                <a
                  v-if="project.available"
                  :href="project.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="premium-button-primary"
                >
                  Ver proyecto
                </a>
                <span
                  v-else
                  class="editorial-meta text-brand-blue"
                >
                  En desarrollo
                </span>
              </div>
            </div>
          </MotionReveal>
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
              v-if="activeProject"
              data-home-dialog
              class="editorial-dialog fixed inset-0 z-[90] grid place-items-center p-4"
              role="dialog"
              aria-modal="true"
              :aria-label="`Vista previa del proyecto ${activeProject.title}`"
              @click.self="closeProjectPreview"
            >

              <button
                type="button"
                class="absolute right-4 top-4 z-20 grid size-11 place-items-center rounded-xl border border-line bg-surface text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-cyan/40 hover:text-brand-cyan"
                aria-label="Cerrar vista previa"
                @click="closeProjectPreview"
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
                <figure class="premium-card dialog-content relative z-10 w-full max-w-5xl rounded-2xl p-3">
                  <img
                    :src="activeProject.preview.src"
                    :alt="`Vista ampliada del proyecto ${activeProject.title}`"
                    :width="activeProject.preview.width"
                    :height="activeProject.preview.height"
                    class="mx-auto h-auto max-h-[calc(100dvh-13rem)] w-auto max-w-full rounded-xl object-contain"
                    decoding="async"
                  />
                  <figcaption class="px-2 py-3">
                    <p class="font-semibold text-foreground">{{ activeProject.title }}</p>
                    <p class="mt-1 text-sm text-muted">Vista previa del proyecto real.</p>
                  </figcaption>
                </figure>
              </Transition>
            </div>
          </Transition>
        </Teleport>
      </div>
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
