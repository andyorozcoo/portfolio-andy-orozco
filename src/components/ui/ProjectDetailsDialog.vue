<script setup>
import { useI18n } from '../../i18n'
import { computed, nextTick, onMounted, ref } from 'vue'

const { t } = useI18n()

const props = defineProps({
  project: { type: Object, required: true },
  trigger: { type: Object, required: true },
  initialEvidence: { type: Object, default: null },
})

const emit = defineEmits(['close'])
const baseUrl = import.meta.env.BASE_URL
const evidence = props.project.evidence ?? []
const initialIndex = evidence.indexOf(props.initialEvidence)
const activeIndex = ref(initialIndex)
const activeImage = computed(() => evidence[activeIndex.value])
const unavailableImages = ref(new Set())
const dialog = ref(null)
const heading = ref(null)
const backButton = ref(null)
let evidenceTrigger
let touchStart

onMounted(() => {
  dialog.value.showModal()
  const firstFocus = activeImage.value ? backButton.value : heading.value
  firstFocus?.focus({ preventScroll: true })
})

const restoreFocus = () => {
  props.trigger.focus({ preventScroll: true })
  emit('close')
}

const openEvidence = async (event, index) => {
  evidenceTrigger = event.currentTarget
  activeIndex.value = index
  await nextTick()
  backButton.value?.focus({ preventScroll: true })
}

const returnToDetails = async () => {
  activeIndex.value = -1
  touchStart = null
  await nextTick()
  const nextFocus = evidenceTrigger ?? heading.value
  nextFocus?.focus()
}

const step = (direction) => {
  activeIndex.value = (activeIndex.value + direction + evidence.length) % evidence.length
}

const onKeydown = (event) => {
  if (!activeImage.value || evidence.length < 2 || event.altKey || event.ctrlKey || event.metaKey) return
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    step(event.key === 'ArrowLeft' ? -1 : 1)
  }
}

const onTouchStart = (event) => {
  touchStart = event.touches.length === 1 ? event.touches[0] : null
}

const onTouchEnd = (event) => {
  if (!touchStart || evidence.length < 2) return
  const touch = event.changedTouches[0]
  const x = touch.clientX - touchStart.clientX
  const y = touch.clientY - touchStart.clientY
  touchStart = null
  if (Math.abs(x) >= 40 && Math.abs(x) > Math.abs(y)) step(x > 0 ? -1 : 1)
}
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="dialog"
      class="project-details-dialog"
      :class="{ 'project-details-dialog--viewer': activeImage }"
      aria-labelledby="project-detail-heading"
      @click.self="dialog.close()"
      @close="restoreFocus"
      @keydown="onKeydown"
    >
      <div class="project-dialog-layout">
        <header class="project-dialog-header">
          <div>
            <h2 id="project-detail-heading" ref="heading" tabindex="-1">{{ project.title }}</h2>
            <p v-if="!activeImage" class="project-dialog-context">{{ t(project.context.description) }}</p>
            <p v-else class="project-dialog-context" aria-live="polite" aria-atomic="true">
              {{ t('common.position', { current: activeIndex + 1, total: evidence.length }) }} · {{ t(activeImage.title) }}
            </p>
          </div>
          <button type="button" class="gallery-control" :aria-label="t('projects.closeDetails')" @click="dialog.close()">
            <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path stroke-linecap="round" d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </header>

        <div v-show="!activeImage" class="project-detail-content" tabindex="0" role="region" :aria-label="t('projects.detailsRegion')">
          <div class="project-detail-meta">
            <div>
              <p class="editorial-meta text-muted">{{ t('projects.individualRole') }}</p>
              <p class="font-semibold">{{ t(project.role) }}</p>
            </div>
            <p class="project-availability">{{ t(project.availability) }}</p>
          </div>

          <div class="project-detail-brief">
            <section>
              <h3>{{ t('projects.problem') }}</h3>
              <p>{{ t(project.problem) }}</p>
            </section>
            <section>
              <h3>{{ t('projects.solution') }}</h3>
              <p>{{ t(project.solution) }}</p>
            </section>
          </div>

          <section>
            <h3>{{ t('projects.contributions') }}</h3>
            <ul class="project-detail-contributions">
              <li v-for="contribution in project.contributions" :key="contribution">{{ t(contribution) }}</li>
            </ul>
          </section>

          <section v-if="project.architecture">
            <h3>{{ t('projects.architecture') }}</h3>
            <p>{{ t(project.architecture) }}</p>
          </section>

          <section>
            <h3>Stack</h3>
            <p>{{ project.stack.join(' · ') }}</p>
          </section>

          <section v-if="project.features?.length">
            <h3>{{ t('projects.teamFeatures') }}</h3>
            <p v-for="feature in project.features" :key="feature">{{ t(feature) }}</p>
          </section>

          <section v-if="project.recognitions?.length">
            <h3>{{ t('projects.recognition') }}</h3>
            <p v-for="recognition in project.recognitions" :key="recognition.event">
              {{ t(recognition.title) }} · {{ recognition.event }}
              <span v-if="recognition.recipient === 'equipo'"> · {{ t('projects.teamRecognition') }}</span>
            </p>
          </section>

          <section v-if="evidence.length">
            <h3>{{ t('projects.evidenceHeading') }}</h3>
            <ul class="project-evidence-list" role="list">
              <li v-for="(image, index) in evidence" :key="image.src">
                <button type="button" class="project-evidence-link" @click="openEvidence($event, index)">
                  {{ t(image.title) }} <span aria-hidden="true">↗</span>
                </button>
              </li>
            </ul>
          </section>

          <a
            v-if="project.links?.website"
            :href="project.links.website"
            target="_blank"
            rel="noopener noreferrer"
            class="premium-button-primary"
          >
            {{ t('projects.visitWebsite') }}
          </a>
        </div>

        <template v-if="activeImage">
          <figure class="project-viewer-figure">
            <div
              class="gallery-stage project-viewer-stage"
              @touchstart.passive="onTouchStart"
              @touchend.passive="onTouchEnd"
              @touchcancel="touchStart = null"
            >
              <div class="gallery-frame" :style="{ '--gallery-aspect': activeImage.width / activeImage.height }">
                <Transition name="media-fade" mode="out-in">
                  <img
                    v-if="!unavailableImages.has(activeImage.src)"
                    :key="activeImage.src"
                    :src="`${baseUrl}${activeImage.src}`"
                    :alt="t(activeImage.alt)"
                    :width="activeImage.width"
                    :height="activeImage.height"
                    decoding="async"
                    @error="unavailableImages.add($event.currentTarget.getAttribute('src').slice(baseUrl.length))"
                  />
                </Transition>
                <p v-if="unavailableImages.has(activeImage.src)" class="gallery-unavailable" role="status">
                  {{ t('projects.screenshotUnavailable') }}
                </p>
              </div>
            </div>
            <figcaption>{{ t(activeImage.description) }}</figcaption>
          </figure>
          <footer class="project-viewer-controls">
            <button ref="backButton" type="button" class="text-link" @click="returnToDetails">{{ t('projects.backToDetails') }}</button>
            <div v-if="evidence.length > 1" class="project-viewer-navigation">
              <button type="button" class="gallery-control" :aria-label="t('projects.previousEvidence')" @click="step(-1)">←</button>
              <button type="button" class="gallery-control" :aria-label="t('projects.nextEvidence')" @click="step(1)">→</button>
            </div>
          </footer>
        </template>
      </div>
    </dialog>
  </Teleport>
</template>
