<script setup>
import { useI18n } from '../../i18n'
import { onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { projects } from '../../data/projects'
import MotionReveal from '../ui/MotionReveal.vue'

const { t } = useI18n()

const categoryLabels = {
  professional: 'projects.category.professional',
  'university-business': 'projects.category.university-business',
  university: 'projects.category.university',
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
let spotlightMedia
let spotlightFrame = null
let pointerX = 0
let pointerY = 0

function moveSpotlight(event) {
  if (!spotlightMedia?.matches || event.pointerType === 'touch') return
  pointerX = event.clientX
  pointerY = event.clientY
  if (spotlightFrame !== null) return
  const card = event.currentTarget
  spotlightFrame = requestAnimationFrame(() => {
    spotlightFrame = null
    const bounds = card.getBoundingClientRect()
    const light = card.querySelector('.project-spotlight')
    light.style.setProperty('--spot-x', `${Math.round(pointerX - bounds.left)}px`)
    light.style.setProperty('--spot-y', `${Math.round(pointerY - bounds.top)}px`)
  })
}

function cancelSpotlight() {
  if (spotlightFrame !== null) cancelAnimationFrame(spotlightFrame)
  spotlightFrame = null
}

onMounted(() => {
  spotlightMedia = window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)')
})
onBeforeUnmount(cancelSpotlight)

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
      <p class="section-eyebrow">{{ t('navigation.projects') }}</p>
      <h2 id="projects-heading" class="mt-3 font-semibold">{{ t('projects.heading') }}</h2>
    </MotionReveal>

    <div class="projects-layout">
      <MotionReveal
        v-for="({ project, covers, stack }, index) in cards"
        :key="project.id"
        as="article"
        class="project-entry"
        :class="'project-entry--' + project.id"
        :aria-labelledby="`project-title-${project.id}`"
        :y="20"
        :delay-ms="index * 90"
        @pointerenter="moveSpotlight"
        @pointermove="moveSpotlight"
        @pointerleave="cancelSpotlight"
      >
        <div class="project-spotlight" aria-hidden="true"></div>
        <div class="project-covers" :class="{ 'project-covers--split': covers.length > 1 }">
          <button
            v-for="image in covers"
            :key="image.src"
            type="button"
            class="project-cover"
            aria-haspopup="dialog"
            :aria-label="t('projects.expandEvidence', { image: t(image.title), project: project.title })"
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
            <p class="editorial-meta text-brand-blue">{{ t('projects.architecture') }}</p>
            <ol class="project-architecture-flow" :aria-label="t('projects.architecture')" role="list">
              <li v-for="(node, nodeIndex) in project.architectureFlow" :key="node">
                <span v-if="nodeIndex" class="project-architecture-arrow" aria-hidden="true">→</span>
                {{ t(node) }}
              </li>
            </ol>
          </div>
        </div>

        <div class="project-copy">
          <h3 :id="`project-title-${project.id}`" class="project-title">{{ project.title }}</h3>
          <div class="project-byline">
            <p class="editorial-meta project-category">
              {{ t(categoryLabels[project.context.type]) }}<span v-if="project.context.organization"> · {{ project.context.organization }}</span>
            </p>
            <p class="project-role">{{ t(project.role) }}</p>
          </div>
          <p class="project-summary">{{ t(project.solution) }}</p>
          <ul class="project-stack" :aria-label="t('projects.mainTechnologies')" role="list">
            <li v-for="technology in stack" :key="technology">{{ technology }}</li>
          </ul>

          <div class="project-entry-footer">
            <div class="project-entry-status">
              <span class="project-availability">{{ t(project.availability) }}</span>
              <p v-for="recognition in project.recognitions" :key="recognition.event" class="project-recognition">
                <strong>{{ t(recognition.title) }} · {{ recognition.event }}</strong>
                <span v-if="recognition.recipient === 'equipo'">{{ t('projects.teamRecognition') }}</span>
              </p>
            </div>
            <div class="project-entry-actions">
              <button
                type="button"
                class="premium-button-secondary"
                aria-haspopup="dialog"
                :aria-label="t('projects.viewDetailsFor', { project: project.title })"
                :aria-busy="loadingId === project.id"
                @click="openDetail($event, project)"
              >
                {{ t('projects.viewDetails') }}
              </button>
              <a
                v-if="project.links?.website"
                :href="project.links.website"
                target="_blank"
                rel="noopener noreferrer"
                class="text-link project-site-link"
              >
                {{ t('projects.visitWebsite') }} <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p v-if="errorId === project.id" role="status" class="text-sm text-muted">
              {{ t('projects.openError') }}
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
