<script setup>
import { useI18n } from '../../i18n'
import { RouterLink } from 'vue-router'
import { useProjectSpotlight } from '../../composables/useProjectSpotlight'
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
  destination: { name: 'project-case-study', params: { slug: project.id } },
  covers: project.cover.type === 'images' ? project.cover.images : [],
  stack: project.stack.filter((technology) => featuredTechnologies.has(technology)),
}))

const baseUrl = import.meta.env.BASE_URL
const { moveSpotlight, cancelSpotlight } = useProjectSpotlight()

</script>

<template>
  <div class="section-container">
    <MotionReveal as="header" class="section-heading projects-heading" :y="14" :scale="1">
      <p class="section-eyebrow">{{ t('navigation.projects') }}</p>
      <h2 id="projects-heading" class="mt-3 font-semibold">{{ t('projects.heading') }}</h2>
    </MotionReveal>

    <div class="projects-layout">
      <MotionReveal
        v-for="({ project, destination, covers, stack }, index) in cards"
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
          <RouterLink
            v-for="image in covers"
            :key="image.src"
            :to="destination"
            class="project-cover"
            :aria-label="t('projects.caseStudy.coverLink', { image: t(image.title), project: project.title })"
          >
            <img
              :src="baseUrl + (image.thumbnail ?? image).src"
              alt=""
              :width="(image.thumbnail ?? image).width"
              :height="(image.thumbnail ?? image).height"
              loading="lazy"
              decoding="async"
            />
            <span class="project-cover-open" aria-hidden="true">↗</span>
          </RouterLink>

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
          <h3 :id="`project-title-${project.id}`" class="project-title" tabindex="-1">{{ project.title }}</h3>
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
              <RouterLink
                :to="destination"
                class="premium-button-secondary project-view-link"
                :aria-label="t('projects.viewProjectFor', { project: project.title })"
              >
                {{ t('projects.viewProject') }}
                <span class="project-nav-arrow" aria-hidden="true">→</span>
              </RouterLink>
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
          </div>
        </div>
      </MotionReveal>
    </div>

  </div>
</template>
