<script setup>
import { computed, defineAsyncComponent, shallowRef, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import MotionReveal from '../components/ui/MotionReveal.vue'
import ProjectArchitectureDiagram from '../components/ui/ProjectArchitectureDiagram.vue'
import ProjectBrowserFrame from '../components/ui/ProjectBrowserFrame.vue'
import ProjectGalleryCarousel from '../components/ui/ProjectGalleryCarousel.vue'
import ProjectPlatformSelector from '../components/ui/ProjectPlatformSelector.vue'
import { useProjectSpotlight } from '../composables/useProjectSpotlight'
import { projects } from '../data/projects'
import { useI18n } from '../i18n'

const props = defineProps({
  slug: { type: String, required: true },
})

const { locale, t } = useI18n()
const route = useRoute()
const { moveSpotlight, cancelSpotlight } = useProjectSpotlight()
const EvidenceViewer = defineAsyncComponent(() => import('../components/ui/ProjectEvidenceViewer.vue'))
const VideoDemo = defineAsyncComponent(() => import('../components/ui/ProjectVideoDemo.vue'))
const baseUrl = import.meta.env.BASE_URL
const projectIndex = computed(() => projects.findIndex(({ id }) => id === props.slug))
const project = computed(() => projects[projectIndex.value])
const previousProject = computed(() => projects[projectIndex.value - 1])
const nextProject = computed(() => project.value ? projects[projectIndex.value + 1] : undefined)
const projectList = { name: 'home', hash: '#proyecto' }

const sections = {
  context: { id: 'contexto', label: 'projects.caseStudy.context' },
  contributions: { id: 'aportes', label: 'projects.contributions' },
  architecture: { id: 'arquitectura', label: 'projects.architecture' },
  demos: { id: 'demostraciones', label: 'projects.caseStudy.demos' },
  evidence: { id: 'evidencias', label: 'projects.evidenceHeading' },
  results: { id: 'resultados', label: 'projects.caseStudy.results' },
  development: { id: 'estado-desarrollo', label: 'projects.caseStudy.developmentStatus' },
}

const browserCover = computed(() => project.value?.evidencePublication === 'pending' ? null : project.value?.browserCover)
const coverImages = computed(() => project.value?.evidencePublication !== 'pending' &&
  project.value?.cover.type === 'images' ? project.value.cover.images : [])
const deviceShowcase = computed(() => {
  if (!project.value?.deviceShowcaseCaption) return null
  const web = coverImages.value.find(image => image.width > image.height)
  const mobile = coverImages.value.find(image => image.height > image.width)
  return web && mobile ? [web, mobile] : null
})
const canShowProductGallery = computed(() => project.value?.showProductGallery !== false &&
  project.value?.evidencePublication !== 'pending')
const gallery = computed(() => canShowProductGallery.value
  ? project.value?.gallery.filter(({ images }) => images.length) ?? []
  : [])
const platforms = computed(() => gallery.value.filter(module => module.carousel))
const preferredGalleryCategory = shallowRef(null)
const selectedPlatform = computed({
  get: () => platforms.value.find(module => module.id === preferredGalleryCategory.value)?.id ?? platforms.value[0]?.id,
  set: id => { preferredGalleryCategory.value = id },
})
const visibleGallery = computed(() => gallery.value.filter(module => !module.carousel || module.id === selectedPlatform.value))
const demos = computed(() => canShowProductGallery.value
  ? project.value?.demos?.filter(demo => demo.source?.src) ?? []
  : [])
const demoGroups = computed(() => [
  { id: 'web', title: 'projects.demo.web', videos: demos.value.filter(({ source }) => source.height <= source.width) },
  { id: 'mobile', title: 'projects.demo.mobile', videos: demos.value.filter(({ source }) => source.height > source.width) },
].filter(({ videos }) => videos.length > 0))
const demoPlatform = shallowRef('web')
const activeDemoGroup = computed(() => demoGroups.value.find(group => group.id === demoPlatform.value) ?? demoGroups.value[0])
const galleryImages = computed(() => gallery.value.flatMap(({ images }) => images))
const viewerImages = computed(() => {
  const images = galleryImages.value
  const covers = browserCover.value ? [browserCover.value.image] : coverImages.value
  return [...covers.filter(image => !images.includes(image)), ...images]
})
const highlights = computed(() => project.value?.stackGroups
  .filter(({ id }) => ['backend', 'frontend', 'data', 'mobile'].includes(id))
  .map(({ technologies }) => technologies[0]) ?? [])
const specialties = computed(() => ['realtime', 'mobile', 'frontend', 'backend', 'data']
  .map(id => project.value?.stackGroups.find(group => group.id === id))
  .filter(Boolean)
  .slice(0, 2))
const hasResults = computed(() => {
  const current = project.value
  return !!(current?.results?.length || current?.learnings?.length || current?.recognitions?.length)
})
const activeEvidence = shallowRef(null)

watch(() => route.fullPath, () => { activeEvidence.value = null })

function openEvidence(event, image, images = viewerImages.value) {
  const initialIndex = images.indexOf(image)
  if (initialIndex < 0) return
  activeEvidence.value = { images, initialIndex, trigger: event.currentTarget }
}

function pauseOtherDemos(event) {
  for (const player of event.currentTarget.querySelectorAll('video')) {
    if (player !== event.target && !player.paused) player.pause()
  }
}

function formatDate(date) {
  return new Intl.DateTimeFormat(locale.value, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date))
}
</script>

<template>
  <div class="case-study section-shell">
    <div class="section-container">
      <RouterLink :to="projectList" class="premium-button-secondary case-back">
        <span class="project-nav-arrow" aria-hidden="true">←</span>{{ t('projects.caseStudy.back') }}
      </RouterLink>

      <article v-if="project" aria-labelledby="case-study-heading">
        <header class="case-hero">
          <div class="case-hero-copy">
            <div class="case-kicker">
              <p class="section-eyebrow">{{ t('projects.category.' + project.context.type) }}</p>
              <p class="editorial-meta text-muted">{{ specialties.map(({ title }) => t(title)).join(' · ') }}</p>
            </div>
            <h1 id="case-study-heading" tabindex="-1">{{ project.title }}</h1>
            <p class="case-summary">{{ t(project.summary) }}</p>

            <dl class="case-meta">
              <div>
                <dt>{{ t('projects.individualRole') }}</dt>
                <dd>{{ t(project.caseStudyRole ?? project.role) }}</dd>
              </div>
              <div v-if="project.period">
                <dt>{{ t('projects.caseStudy.period') }}</dt>
                <dd>{{ project.period.label ? t(project.period.label) : project.period.year }}</dd>
              </div>
              <div>
                <dt>{{ t('projects.caseStudy.status') }}</dt>
                <dd>{{ t(project.availability) }}</dd>
              </div>
            </dl>

            <ul class="case-highlights" :aria-label="t('projects.mainTechnologies')" role="list">
              <li v-for="technology in highlights" :key="technology">{{ technology }}</li>
            </ul>

            <a
              v-if="project.links?.website"
              class="premium-button-primary case-website"
              :href="project.links.website"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="t('projects.visitWebsite') + ' ' + t('common.opensInNewTab')"
            >
              {{ t('projects.visitWebsite') }} <span aria-hidden="true">↗</span>
            </a>
          </div>

          <figure v-if="deviceShowcase" class="case-device-showcase">
            <div class="case-device-stage">
              <MotionReveal
                v-for="(image, index) in deviceShowcase"
                :key="image.src"
                :class="index === 0 ? 'case-device-web' : 'case-device-mobile'"
                :delay-ms="index * 90"
                :y="index === 0 ? 14 : 18"
                :start-opacity="0.88"
              >
                <component :is="index === 0 ? ProjectBrowserFrame : 'div'" v-bind="index === 0 ? { domain: '' } : {}">
                  <button
                    type="button"
                    class="case-image-trigger case-device-trigger"
                    aria-haspopup="dialog"
                    :aria-label="t('projects.expandEvidence', { image: t(image.title), project: project.title })"
                    @click="openEvidence($event, image, deviceShowcase)"
                  >
                    <img
                      :src="baseUrl + (image.thumbnail ?? image).src"
                      :alt="t(image.alt)"
                      :width="(image.thumbnail ?? image).width"
                      :height="(image.thumbnail ?? image).height"
                      decoding="async"
                    />
                    <span class="case-expand" aria-hidden="true">↗</span>
                  </button>
                </component>
              </MotionReveal>
            </div>
            <figcaption>{{ t(project.deviceShowcaseCaption) }}</figcaption>
          </figure>

          <MotionReveal v-else-if="browserCover" :key="browserCover.image.src" class="case-browser" :y="16" :start-opacity="0.88">
            <ProjectBrowserFrame :domain="browserCover.domain">
              <button
                type="button"
                class="case-image-trigger case-browser-image"
                aria-haspopup="dialog"
                :aria-label="t('projects.expandEvidence', { image: t(browserCover.image.title), project: project.title })"
                @click="openEvidence($event, browserCover.image)"
              >
                <img
                  :src="baseUrl + browserCover.image.src"
                  :alt="t(browserCover.image.alt)"
                  :width="browserCover.image.width"
                  :height="browserCover.image.height"
                  decoding="async"
                />
                <span class="case-expand" aria-hidden="true">↗</span>
              </button>
            </ProjectBrowserFrame>
          </MotionReveal>

          <div v-else class="case-cover" :class="{ 'case-cover-architecture': !coverImages.length }">
            <div class="case-cover-surface" :class="{ 'case-cover-pair': coverImages.length > 1 }">
              <template v-if="coverImages.length">
                <figure v-for="image in coverImages" :key="image.src">
                  <button
                    type="button"
                    class="case-image-trigger"
                    aria-haspopup="dialog"
                    :aria-label="t('projects.expandEvidence', { image: t(image.title), project: project.title })"
                    @click="openEvidence($event, image, coverImages)"
                  >
                    <img
                      :src="baseUrl + (image.thumbnail ?? image).src"
                      :alt="t(image.alt)"
                      :width="(image.thumbnail ?? image).width"
                      :height="(image.thumbnail ?? image).height"
                      decoding="async"
                    />
                  </button>
                  <figcaption>{{ t(image.coverLabel) }}</figcaption>
                </figure>
              </template>
              <div v-else class="case-cover-diagram" aria-hidden="true">
                <p class="editorial-meta text-brand-blue">{{ t('projects.architecture') }}</p>
                <ProjectArchitectureDiagram :diagram="project.coverDiagram ?? project.diagram" compact />
              </div>
            </div>
          </div>
        </header>

        <section :id="sections.context.id" class="case-section" aria-labelledby="case-context-heading" data-case-section tabindex="-1">
          <header class="case-section-heading">
            <h2 id="case-context-heading">{{ t(sections.context.label) }}</h2>
          </header>
          <p class="case-context-intro">{{ t(project.context.description) }}</p>
          <div class="case-context-contrast">
            <div>
              <h3>{{ t('projects.problem') }}</h3>
              <p>{{ t(project.problem) }}</p>
            </div>
            <div>
              <h3>{{ t('projects.solution') }}</h3>
              <p>{{ t(project.caseStudySolution ?? project.solution) }}</p>
            </div>
          </div>
        </section>

        <section :id="sections.contributions.id" class="case-section" aria-labelledby="case-contributions-heading" data-case-section tabindex="-1">
          <header class="case-section-heading">
            <h2 id="case-contributions-heading">{{ t(sections.contributions.label) }}</h2>
          </header>
          <ul class="case-responsibilities" role="list">
            <MotionReveal
              v-for="(responsibility, index) in project.responsibilities"
              :key="responsibility.title"
              as="li"
              :delay-ms="Math.min(index, 4) * 90"
              :y="18"
              :start-opacity="0.6"
            >
              <div class="case-responsibility-heading">
                <h3>{{ t(responsibility.title) }}</h3>
                <ul v-if="responsibility.tags?.length" class="case-technical-tags" role="list">
                  <li v-for="tag in responsibility.tags" :key="tag">{{ t(tag) }}</li>
                </ul>
              </div>
              <div class="case-responsibility-copy">
                <p v-for="item in responsibility.items" :key="item">{{ t(item) }}</p>
              </div>
            </MotionReveal>
          </ul>
        </section>

        <section :id="sections.architecture.id" class="case-section" aria-labelledby="case-architecture-heading" data-case-section tabindex="-1">
          <header class="case-section-heading">
            <h2 id="case-architecture-heading">{{ t(sections.architecture.label) }}</h2>
          </header>
          <p class="case-lead">{{ t(project.architecture) }}</p>
          <div class="case-architecture-panel">
            <ProjectArchitectureDiagram :diagram="project.diagram" />
          </div>
          <dl class="case-stack">
            <div v-for="group in project.stackGroups" :key="group.id">
              <dt>{{ t(group.title) }}</dt>
              <dd>{{ group.technologies.join(' · ') }}</dd>
            </div>
          </dl>
          <div v-if="project.features?.length" class="case-team">
            <h3>{{ t('projects.teamFeatures') }}</h3>
            <p v-for="feature in project.features" :key="feature">{{ t(feature) }}</p>
          </div>
        </section>

        <section
          v-if="activeDemoGroup"
          :id="sections.demos.id"
          class="case-section"
          aria-labelledby="case-demos-heading"
          data-case-section
          tabindex="-1"
          @play.capture="pauseOtherDemos"
        >
          <header class="case-section-heading">
            <h2 id="case-demos-heading">{{ t(sections.demos.label) }}</h2>
          </header>
          <ProjectPlatformSelector
            v-model="demoPlatform"
            :platforms="demoGroups"
            aria-labelledby="case-demos-heading"
          />
          <ProjectGalleryCarousel
            class="case-gallery-module"
            :title="t(activeDemoGroup.title)"
            :platform="activeDemoGroup.id"
            :total="activeDemoGroup.videos.length"
            :previous-label="t('gallery.previous')"
            :next-label="t('gallery.next')"
          >
            <div v-for="demo in activeDemoGroup.videos" :key="demo.id" class="case-demo-slide">
              <VideoDemo :demo="demo" />
            </div>
          </ProjectGalleryCarousel>
        </section>

        <section v-if="galleryImages.length" :id="sections.evidence.id" class="case-section" aria-labelledby="case-evidence-heading" data-case-section tabindex="-1">
          <header class="case-section-heading">
            <h2 id="case-evidence-heading">{{ t(project.galleryIntro?.title ?? sections.evidence.label) }}</h2>
            <p v-if="project.galleryIntro?.description" class="case-lead mt-2">{{ t(project.galleryIntro.description) }}</p>
          </header>
          <ProjectPlatformSelector
            v-if="platforms.length > 1"
            v-model="selectedPlatform"
            :platforms="platforms"
            aria-labelledby="case-evidence-heading"
          />
          <div v-for="module in visibleGallery" :key="module.carousel ? 'platform-gallery' : module.id" class="case-gallery-module">
            <h3 v-if="!module.carousel">{{ t(module.title) }}</h3>
            <component
              :is="module.carousel ? ProjectGalleryCarousel : 'div'"
              v-bind="module.carousel ? { title: t(module.title), total: module.images.length, platform: module.id } : {}"
              :class="module.carousel ? undefined : ['case-gallery', {
                'case-gallery-portrait': module.images.every(image => image.height > image.width),
                'case-gallery-single': module.images.length === 1,
              }]"
            >
              <figure
                v-for="image in module.images"
                :key="image.src"
                class="case-gallery-card"
                :class="{ 'case-gallery-card--portrait': module.carousel === 'portrait' }"
                :style="{ '--image-ratio': image.width / image.height }"
              >
                <button
                  type="button"
                  class="case-gallery-image case-image-trigger"
                  aria-haspopup="dialog"
                  :aria-label="t('projects.expandEvidence', { image: t(image.title), project: project.title })"
                  @click="openEvidence($event, image, module.carousel ? module.images : galleryImages)"
                >
                  <img
                    :src="baseUrl + (image.thumbnail ?? image).src"
                    :alt="t(image.alt)"
                    :width="(image.thumbnail ?? image).width"
                    :height="(image.thumbnail ?? image).height"
                    loading="lazy"
                    decoding="async"
                  />
                  <span class="case-expand" aria-hidden="true">↗</span>
                </button>
                <figcaption>
                  <strong>{{ t(image.title) }}</strong>
                  <p>{{ t(image.description) }}</p>
                </figcaption>
              </figure>
            </component>
          </div>
        </section>

        <section v-if="project.developmentStatus" :id="sections.development.id" class="case-section" aria-labelledby="case-development-heading" data-case-section tabindex="-1">
          <header class="case-section-heading">
            <h2 id="case-development-heading">{{ t(sections.development.label) }}</h2>
          </header>
          <p class="case-lead">{{ t(project.developmentStatus) }}</p>
        </section>

        <section v-else-if="hasResults" :id="sections.results.id" class="case-section" aria-labelledby="case-results-heading" data-case-section tabindex="-1">
          <header class="case-section-heading">
            <h2 id="case-results-heading">{{ t(project.learnings?.length ? sections.results.label : 'projects.caseStudy.projectResults') }}</h2>
          </header>
          <div v-if="project.recognitions?.length" class="case-recognitions">
            <MotionReveal
              v-for="recognition in project.recognitions"
              :key="recognition.event"
              class="case-recognition"
              :class="{ 'case-recognition--with-photo': recognition.image }"
              :y="14"
              :start-opacity="0.65"
            >
              <button
                v-if="recognition.image"
                type="button"
                class="case-image-trigger case-recognition-photo"
                aria-haspopup="dialog"
                :aria-label="t('projects.expandEvidence', { image: t(recognition.image.title), project: project.title })"
                @click="openEvidence($event, recognition.image, [recognition.image])"
              >
                <img
                  :src="baseUrl + recognition.image.src"
                  :alt="t(recognition.image.alt)"
                  :width="recognition.image.width"
                  :height="recognition.image.height"
                  loading="lazy"
                  decoding="async"
                />
                <span class="case-expand" aria-hidden="true">↗</span>
              </button>
              <div>
                <p class="editorial-meta">{{ t(recognition.recipient === 'equipo' ? 'projects.teamRecognition' : 'projects.recognition') }}</p>
                <h3>{{ recognition.image
                  ? t('projects.recognition.placementAtEvent', { placement: t(recognition.title), event: recognition.event })
                  : t(recognition.title) }}</h3>
                <p v-if="recognition.summary" class="case-recognition-summary">{{ t(recognition.summary) }}</p>
                <p v-if="recognition.institution" class="case-recognition-institution">{{ recognition.institution }}</p>
                <p class="case-recognition-event">
                  <template v-if="!recognition.image">
                    {{ recognition.event }} <span aria-hidden="true">·</span>
                  </template>
                  <time :datetime="recognition.date">{{ formatDate(recognition.date) }}</time>
                </p>
              </div>
            </MotionReveal>
          </div>
          <ul v-if="project.results?.length" class="case-confirmed">
            <li v-for="result in project.results" :key="result">{{ t(result) }}</li>
          </ul>
          <div v-if="project.learnings?.length">
            <h3>{{ t('projects.caseStudy.learnings') }}</h3>
            <ul class="case-confirmed">
              <li v-for="learning in project.learnings" :key="learning">{{ t(learning) }}</li>
            </ul>
          </div>
        </section>

        <nav class="case-next" :aria-label="t('projects.caseStudy.adjacent')">
          <RouterLink
            v-if="previousProject"
            :to="{ name: 'project-case-study', params: { slug: previousProject.id } }"
            class="case-next-link"
            @pointerenter="moveSpotlight"
            @pointermove="moveSpotlight"
            @pointerleave="cancelSpotlight"
          >
            <span class="project-spotlight" aria-hidden="true"></span>
            <span class="editorial-meta text-muted">{{ t('projects.caseStudy.previousLabel') }}</span>
            <strong><span aria-hidden="true">←</span> {{ previousProject.title }}</strong>
          </RouterLink>
          <RouterLink
            v-if="nextProject"
            :to="{ name: 'project-case-study', params: { slug: nextProject.id } }"
            class="case-next-link"
            @pointerenter="moveSpotlight"
            @pointermove="moveSpotlight"
            @pointerleave="cancelSpotlight"
          >
            <span class="project-spotlight" aria-hidden="true"></span>
            <span class="editorial-meta text-muted">{{ t('projects.caseStudy.nextLabel') }}</span>
            <strong>{{ nextProject.title }} <span aria-hidden="true">→</span></strong>
          </RouterLink>
        </nav>
      </article>

      <header v-else class="case-missing case-hero-copy">
        <h1 id="case-study-heading" tabindex="-1">{{ t('projects.caseStudy.notFound') }}</h1>
        <p class="case-summary">{{ t('projects.caseStudy.notFoundDescription') }}</p>
      </header>

      <EvidenceViewer v-if="activeEvidence" v-bind="activeEvidence" @close="activeEvidence = null" />
    </div>
  </div>
</template>

<style scoped src="./project-case-study.css"></style>
