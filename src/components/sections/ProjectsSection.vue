<script setup>
import { ref, shallowRef } from 'vue'
import { projects } from '../../data/projects'
import MotionReveal from '../ui/MotionReveal.vue'

const categoryLabels = {
  professional: 'Proyecto profesional',
  'university-business': 'Proyecto universitario aplicado a una empresa',
  university: 'Proyecto universitario',
}

const featuredTechnologies = new Set([
  'PHP', 'Flameware Framework', 'MySQL',
  'Laravel', 'Vue 3', 'Inertia.js',
  'ASP.NET Core', 'PostgreSQL', 'React', 'Flutter',
  'SQL Server', 'Kotlin', 'Jetpack Compose',
])

const cards = projects.map((project) => ({
  project,
  covers: project.evidence?.filter((image) => image.thumbnail) ?? [],
  stack: project.stack.filter((technology) => featuredTechnologies.has(technology)),
}))

const baseUrl = import.meta.env.BASE_URL
const detailsDialog = shallowRef(null)
const activeDetail = shallowRef(null)
const loadingId = ref(null)
const errorId = ref(null)

const openDetail = async (event, project, image) => {
  if (loadingId.value || activeDetail.value) return

  const trigger = event.currentTarget
  errorId.value = null
  loadingId.value = project.id
  try {
    if (!detailsDialog.value) {
      detailsDialog.value = (await import('../ui/ProjectDetailsDialog.vue')).default
    }
    if (trigger.isConnected) {
      activeDetail.value = { project, trigger, initialEvidence: image }
    }
  } catch {
    errorId.value = project.id
  } finally {
    loadingId.value = null
  }
}
</script>

<template>
  <div class="section-container">
    <MotionReveal as="header" class="section-heading projects-heading" :y="14" :scale="1">
      <p class="section-eyebrow">Proyectos</p>
      <h2 id="projects-heading" class="mt-3 font-semibold">Proyectos destacados</h2>
    </MotionReveal>

    <div class="projects-layout">
      <MotionReveal
        v-for="({ project, covers, stack }, index) in cards"
        :key="project.id"
        as="article"
        class="project-entry"
        :class="'project-entry--' + project.id"
        :aria-labelledby="`project-title-${project.id}`"
        :y="14"
        :scale="1"
        :delay-ms="index * 50"
      >
        <div class="project-covers" :class="{ 'project-covers--split': covers.length > 1 }">
          <button
            v-for="image in covers"
            :key="image.src"
            type="button"
            class="project-cover"
            aria-haspopup="dialog"
            :aria-label="`Ampliar ${image.title} de ${project.title}`"
            @click="openDetail($event, project, image)"
          >
            <img
              :src="`${baseUrl}${image.thumbnail.src}`"
              alt=""
              :width="image.thumbnail.width"
              :height="image.thumbnail.height"
              loading="lazy"
              decoding="async"
            />
            <span class="project-cover-open" aria-hidden="true">↗</span>
          </button>

          <div v-if="project.architectureFlow" class="project-architecture-cover">
            <p class="editorial-meta text-brand-blue">Arquitectura</p>
            <ol class="project-architecture-flow" aria-label="Arquitectura" role="list">
              <li v-for="(node, nodeIndex) in project.architectureFlow" :key="node">
                <span v-if="nodeIndex" class="project-architecture-arrow" aria-hidden="true">→</span>
                {{ node }}
              </li>
            </ol>
          </div>
        </div>

        <div class="project-copy">
          <h3 :id="`project-title-${project.id}`" class="project-title">{{ project.title }}</h3>
          <div class="project-byline">
            <p class="editorial-meta project-category">
              {{ categoryLabels[project.context.type] }}<span v-if="project.context.organization"> · {{ project.context.organization }}</span>
            </p>
            <p class="project-role">{{ project.role }}</p>
          </div>
          <p class="project-summary">{{ project.solution }}</p>
          <ul class="project-stack" aria-label="Tecnologías principales" role="list">
            <li v-for="technology in stack" :key="technology">{{ technology }}</li>
          </ul>

          <div class="project-entry-footer">
            <div class="project-entry-status">
              <span class="project-availability">{{ project.availability }}</span>
              <p v-for="recognition in project.recognitions" :key="recognition.event" class="project-recognition">
                <strong>{{ recognition.title }} · {{ recognition.event }}</strong>
                <span v-if="recognition.recipient === 'equipo'">Reconocimiento del equipo</span>
              </p>
            </div>
            <div class="project-entry-actions">
              <button
                type="button"
                class="premium-button-secondary"
                aria-haspopup="dialog"
                :aria-label="`Ver detalle de ${project.title}`"
                :aria-busy="loadingId === project.id"
                @click="openDetail($event, project)"
              >
                Ver detalle
              </button>
              <a
                v-if="project.links?.website"
                :href="project.links.website"
                target="_blank"
                rel="noopener noreferrer"
                class="text-link project-site-link"
              >
                Visitar sitio web <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p v-if="errorId === project.id" role="status" class="text-sm text-muted">
              No se pudo abrir el detalle. Puedes intentarlo de nuevo.
            </p>
          </div>
        </div>
      </MotionReveal>
    </div>

    <component
      :is="detailsDialog"
      v-if="activeDetail"
      v-bind="activeDetail"
      @close="activeDetail = null"
    />
  </div>
</template>
