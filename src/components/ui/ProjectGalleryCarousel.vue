<script setup>
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import { useI18n } from '../../i18n'

const props = defineProps({
  title: { type: String, required: true },
  total: { type: Number, required: true },
  platform: { type: String, required: true },
  previousLabel: String,
  nextLabel: String,
})

const { t } = useI18n()
const id = useId()
const viewport = ref(null)
const first = ref(0)
const columns = ref(1)
const lastStart = computed(() => Math.max(0, props.total - columns.value))
const lastVisible = computed(() => Math.min(props.total, first.value + columns.value))
const current = computed(() => first.value + 1 === lastVisible.value
  ? lastVisible.value
  : `${first.value + 1}–${lastVisible.value}`)
let slideStep = 0
let resizeObserver
const positions = new Map()

function syncPosition() {
  const index = slideStep ? Math.round(viewport.value.scrollLeft / slideStep) : 0
  first.value = Math.max(0, Math.min(index, lastStart.value))
}

function measureTrack() {
  const track = viewport.value
  const [firstSlide, secondSlide] = track.children
  columns.value = Number(getComputedStyle(track).getPropertyValue('--gallery-columns')) || 1
  slideStep = secondSlide
    ? secondSlide.getBoundingClientRect().left - firstSlide.getBoundingClientRect().left
    : 0
  syncPosition()
}

function scrollToSlide(index, behavior = 'auto') {
  const target = Math.max(0, Math.min(index, lastStart.value))
  viewport.value.scrollTo({ left: target * slideStep, behavior })
}

watch(() => props.platform, (platform, previous) => {
  positions.set(previous, first.value)
  measureTrack()
  scrollToSlide(positions.get(platform) ?? 0, 'instant')
  syncPosition()
}, { flush: 'post' })

function onKeydown(event) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return

  switch (event.key) {
    case 'ArrowLeft':
      scrollToSlide(first.value - 1)
      break
    case 'ArrowRight':
      scrollToSlide(first.value + 1)
      break
    case 'Home':
      scrollToSlide(0)
      break
    case 'End':
      scrollToSlide(lastStart.value)
      break
    default:
      return
  }
  event.preventDefault()
}

onMounted(() => {
  measureTrack()
  resizeObserver = new ResizeObserver(measureTrack)
  resizeObserver.observe(viewport.value)
})

onBeforeUnmount(() => resizeObserver?.disconnect())
</script>

<template>
  <div
    class="project-carousel"
    role="group"
    :aria-label="title"
    :aria-roledescription="t('gallery.carousel')"
  >
    <div
      :id="id"
      ref="viewport"
      class="project-carousel-track"
      :style="{ '--tablet-columns': Math.min(2, total), '--desktop-columns': Math.min(3, total) }"
      role="group"
      :aria-label="title"
      tabindex="0"
      @keydown.self="onKeydown"
      @scroll.passive="syncPosition"
    >
      <slot />
    </div>
    <div v-if="lastStart > 0" class="project-carousel-controls">
      <button
        type="button"
        class="gallery-control"
        :aria-label="previousLabel ?? t('projects.previousEvidence')"
        :aria-controls="id"
        :aria-disabled="first === 0"
        @click="first > 0 && scrollToSlide(first - 1)"
      ><span aria-hidden="true">←</span></button>
      <span class="project-carousel-counter" aria-live="polite" aria-atomic="true">
        {{ t('common.position', { current, total }) }}
      </span>
      <button
        type="button"
        class="gallery-control"
        :aria-label="nextLabel ?? t('projects.nextEvidence')"
        :aria-controls="id"
        :aria-disabled="first === lastStart"
        @click="first < lastStart && scrollToSlide(first + 1)"
      ><span aria-hidden="true">→</span></button>
    </div>
  </div>
</template>

<style scoped>
.project-carousel-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  margin-block-start: 1rem;
}

.project-carousel-counter {
  color: var(--color-muted);
  font-size: 0.8125rem;
  font-variant-numeric: tabular-nums;
}
.project-carousel-controls button[aria-disabled="true"] {
  opacity: 0.5;
  cursor: default;
}

.project-carousel-track {
  --gallery-columns: 1;
  --gallery-gap: clamp(1rem, 2.5vw, 1.75rem);
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - (var(--gallery-columns) - 1) * var(--gallery-gap)) / var(--gallery-columns));
  align-items: start;
  gap: var(--gallery-gap);
  margin-block-start: 0.7rem;
  overflow-x: auto;
  overscroll-behavior-inline: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}

.project-carousel-track:focus-visible {
  outline: 2px solid var(--color-brand-blue);
  outline-offset: 3px;
  border-radius: var(--radius-control);
}

:slotted(figure),
:slotted(.case-demo-slide) {
  min-inline-size: 0;
  scroll-snap-align: start;
}

@media (min-width: 40rem) {
  .project-carousel-track { --gallery-columns: var(--tablet-columns); }
}

@media (min-width: 64rem) {
  .project-carousel-track { --gallery-columns: var(--desktop-columns); }
}

@media (prefers-reduced-motion: no-preference) {
  .project-carousel-track { scroll-behavior: smooth; }
}
</style>
