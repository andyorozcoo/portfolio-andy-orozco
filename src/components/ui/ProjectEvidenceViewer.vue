<script setup>
import { computed, onMounted, ref, useId } from 'vue'
import { useI18n } from '../../i18n'

const props = defineProps({
  images: { type: Array, required: true },
  initialIndex: { type: Number, required: true },
  trigger: { type: Object, required: true },
})
const emit = defineEmits(['close'])
const { t } = useI18n()

const baseUrl = import.meta.env.BASE_URL
const dialog = ref(null)
const closeButton = ref(null)
const headingId = useId()
const index = ref(props.initialIndex)
const activeImage = computed(() => props.images[index.value])
const unavailable = ref(new Set())
let touchStart

onMounted(() => {
  dialog.value.showModal()
  closeButton.value.focus({ preventScroll: true })
})

function restoreFocus() {
  if (props.trigger.isConnected) props.trigger.focus({ preventScroll: true })
  emit('close')
}

function step(direction) {
  index.value = (index.value + direction + props.images.length) % props.images.length
}

function onKeydown(event) {
  if (props.images.length < 2 || event.altKey || event.ctrlKey || event.metaKey) return
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  event.preventDefault()
  step(event.key === 'ArrowLeft' ? -1 : 1)
}

function onTouchStart(event) {
  touchStart = event.touches.length === 1 ? event.touches[0] : null
}

function onTouchEnd(event) {
  if (!touchStart) return
  const touch = event.changedTouches[0]
  const x = touch.clientX - touchStart.clientX
  const y = touch.clientY - touchStart.clientY
  touchStart = null
  if (props.images.length > 1 && Math.abs(x) >= 40 && Math.abs(x) > Math.abs(y)) step(x > 0 ? -1 : 1)
}
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="dialog"
      class="project-details-dialog project-details-dialog--viewer"
      :aria-labelledby="headingId"
      @click.self="dialog.close()"
      @close="restoreFocus"
      @keydown="onKeydown"
    >
      <div class="project-dialog-layout">
        <header class="project-dialog-header">
          <div aria-live="polite" aria-atomic="true">
            <h2 :id="headingId">{{ t(activeImage.title) }}</h2>
            <p class="project-dialog-context">{{ t('common.position', { current: index + 1, total: images.length }) }}</p>
          </div>
          <button
            ref="closeButton"
            type="button"
            class="gallery-control"
            :aria-label="t('gallery.close')"
            autofocus
            @click="dialog.close()"
          >
            <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path stroke-linecap="round" d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </header>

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
                  v-if="!unavailable.has(activeImage.src)"
                  :key="activeImage.src"
                  :src="`${baseUrl}${activeImage.src}`"
                  :data-image="activeImage.src"
                  :alt="t(activeImage.alt)"
                  :width="activeImage.width"
                  :height="activeImage.height"
                  decoding="async"
                  @error="unavailable.add($event.currentTarget.dataset.image)"
                />
              </Transition>
              <p v-if="unavailable.has(activeImage.src)" class="gallery-unavailable" role="status">
                {{ t('projects.screenshotUnavailable') }}
              </p>
            </div>
          </div>
          <figcaption>{{ t(activeImage.description) }}</figcaption>
        </figure>

        <footer v-if="images.length > 1" class="project-viewer-controls">
          <div class="project-viewer-navigation">
            <button type="button" class="gallery-control" :aria-label="t('projects.previousEvidence')" @click="step(-1)">←</button>
            <button type="button" class="gallery-control" :aria-label="t('projects.nextEvidence')" @click="step(1)">→</button>
          </div>
        </footer>
      </div>
    </dialog>
  </Teleport>
</template>

<style scoped>
.gallery-frame > * { grid-area: 1 / 1; }
.project-viewer-controls { justify-content: flex-end; }
</style>
