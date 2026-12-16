<script setup>
import { useI18n } from '../../i18n'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const { t } = useI18n()

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
})

const activeIndex = ref(0)
const activeImage = computed(() => props.items[activeIndex.value])
const indexAt = (offset) => (activeIndex.value + offset + props.items.length) % props.items.length
const stage = ref(null)
const inView = ref(false)
const pageVisible = ref(false)
const reducedMotion = ref(true)
const hovered = ref(false)
const focused = ref(false)
const paused = ref(false)
const touching = ref(false)
const manualPending = ref(false)
const direction = ref(1)
const unavailableImages = ref(new Set())
const dialog = ref(null)
const isOpen = ref(false)
const closeButton = ref(null)
let trigger
let touchStart
let observer
let motion
let requestId = 0

const syncMotion = () => { reducedMotion.value = motion.matches }
const syncVisibility = () => { pageVisible.value = !document.hidden }
onMounted(() => {
  motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  syncMotion()
  syncVisibility()
  motion.addEventListener('change', syncMotion)
  document.addEventListener('visibilitychange', syncVisibility)
  if (stage.value && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(([entry]) => { inView.value = entry.isIntersecting })
    observer.observe(stage.value)
  }
})

const playing = computed(() => props.items.length > 1 && inView.value && pageVisible.value &&
  !reducedMotion.value && !paused.value && !hovered.value && !focused.value && !touching.value &&
  !manualPending.value && !isOpen.value)

const clearInteractionPauses = () => {
  hovered.value = false
  focused.value = false
}

const step = async (offset, { automatic = false } = {}) => {
  const id = ++requestId
  if (!automatic) {
    manualPending.value = true
    clearInteractionPauses()
  }
  const next = indexAt(offset)
  const { src } = props.items[next]
  if (!unavailableImages.value.has(src)) {
    const image = new Image()
    image.src = src
    try {
      await image.decode()
    } catch {
      if (!image.naturalWidth) unavailableImages.value.add(src)
    }
  }
  if (id !== requestId) return
  direction.value = offset
  activeIndex.value = next
  if (!automatic) manualPending.value = false
}

watch([playing, activeIndex], ([enabled], _, onCleanup) => {
  if (!enabled) return
  let automaticRequest
  const timer = window.setTimeout(() => {
    step(1, { automatic: true })
    automaticRequest = requestId
  }, 3000)
  onCleanup(() => {
    window.clearTimeout(timer)
    if (automaticRequest === requestId) ++requestId
  })
})

const openGallery = (event) => {
  ++requestId
  manualPending.value = false
  trigger = event.currentTarget
  dialog.value.showModal()
  isOpen.value = true
  document.body.classList.add('menu-open')
  closeButton.value?.focus()
}

const restoreFocus = () => {
  touching.value = false
  touchStart = null
  document.body.classList.remove('menu-open')
  trigger?.focus({ preventScroll: true })
  trigger = null
  // Returning focus to the opener should not prolong the interaction pause.
  clearInteractionPauses()
  isOpen.value = false
}

onBeforeUnmount(() => {
  ++requestId
  observer?.disconnect()
  motion?.removeEventListener('change', syncMotion)
  document.removeEventListener('visibilitychange', syncVisibility)
  if (isOpen.value) document.body.classList.remove('menu-open')
})

const onKeydown = (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  event.preventDefault()
  step(event.key === 'ArrowLeft' ? -1 : 1)
}

const onTouchStart = (event) => {
  touching.value = true
  touchStart = event.touches[0]
}

const onTouchEnd = (event) => {
  touching.value = false
  if (!touchStart) return
  const touch = event.changedTouches[0]
  const x = touch.clientX - touchStart.clientX
  const y = touch.clientY - touchStart.clientY
  touchStart = null
  if (Math.abs(x) >= 40 && Math.abs(x) > Math.abs(y)) {
    if (event.cancelable) event.preventDefault()
    step(x > 0 ? -1 : 1)
  }
}
</script>

<template>
  <div v-if="items.length" class="university-gallery"
    @pointermove="hovered = $event.pointerType !== 'touch'" @pointerleave="hovered = false"
    @focusin="focused = true" @focusout="focused = $event.currentTarget.contains($event.relatedTarget)">
    <div ref="stage" class="university-stage" role="group" :aria-roledescription="t('gallery.carousel')" :aria-label="t('gallery.universityPhotos')"
      :style="{ '--slide-enter': direction > 0 ? '100%' : '-100%', '--slide-leave': direction > 0 ? '-100%' : '100%' }"
      @keydown="onKeydown" @touchstart.passive="onTouchStart" @touchend="onTouchEnd" @touchcancel="touchStart = null; touching = false">
      <button
        type="button"
        class="university-slide"
        aria-haspopup="dialog"
        :aria-label="t('gallery.expandPhoto', { title: t(activeImage.title) })"
        @click="openGallery"
      >
        <Transition name="university-shift">
          <img
            v-if="!unavailableImages.has(activeImage.src)"
            :key="activeImage.src"
            :class="{ 'university-slide-image--uncropped': activeImage.uncroppedPreview }"
            :src="activeImage.src"
            :alt="t(activeImage.alt)"
            :width="activeImage.width"
            :height="activeImage.height"
            :loading="inView ? 'eager' : 'lazy'"
            decoding="async"
            @error="unavailableImages.add($event.currentTarget.getAttribute('src'))"
          />
          <span v-else>{{ t('gallery.noPhoto') }}</span>
        </Transition>
        <span class="university-expand" aria-hidden="true">⛶ {{ t('gallery.expand') }}</span>
      </button>
      <template v-if="items.length > 1">
        <button class="university-arrow previous" type="button" :aria-label="t('gallery.previousPhoto')" @click="step(-1)">‹</button>
        <button class="university-arrow next" type="button" :aria-label="t('gallery.nextPhoto')" @click="step(1)">›</button>
      </template>
    </div>

    <div class="university-gallery-footer">
      <p class="university-caption" :aria-live="playing ? 'off' : 'polite'" aria-atomic="true">
        <span class="editorial-meta text-brand-blue">{{ t('common.position', { current: activeIndex + 1, total: items.length }) }}</span>
        {{ t(activeImage.title) }}
      </p>
      <button v-if="items.length > 1 && !reducedMotion" type="button" class="gallery-control"
        :aria-label="t(paused ? 'gallery.resumeAutoplay' : 'gallery.pauseAutoplay')"
        :title="t(paused ? 'gallery.resumeAutoplay' : 'gallery.pauseAutoplay')" @click="paused = !paused">
        <svg aria-hidden="true" viewBox="0 0 24 24" class="size-4" fill="currentColor">
          <path :d="paused ? 'M7 4l13 8-13 8z' : 'M6 4h4v16H6z M14 4h4v16h-4z'" />
        </svg>
      </button>
    </div>

    <Teleport to="body">
      <dialog
        ref="dialog"
        class="gallery-dialog"
        :aria-label="t('gallery.university')"
        @click.self="dialog.close()"
        @close="restoreFocus"
        @keydown="onKeydown"
      >
        <div class="gallery-dialog-inner" v-if="activeImage">
          <header class="gallery-dialog-bar">
            <p class="editorial-meta text-brand-blue" aria-live="polite" aria-atomic="true">
              {{ t('common.position', { current: activeIndex + 1, total: items.length }) }} · {{ t(activeImage.title) }}
            </p>
            <button ref="closeButton" class="gallery-control" type="button" :aria-label="t('gallery.close')" autofocus @click="dialog.close()">
              <svg aria-hidden="true" viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8">
                <path stroke-linecap="round" d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </header>

          <figure class="gallery-dialog-figure">
            <div class="gallery-stage" @touchstart.passive="onTouchStart" @touchend="onTouchEnd" @touchcancel="touchStart = null; touching = false">
              <div class="gallery-frame" :style="{ '--gallery-aspect': activeImage.width / activeImage.height }">
                <Transition name="media-fade" mode="out-in">
                  <img
                    v-if="isOpen && !unavailableImages.has(activeImage.src)"
                    :key="activeImage.src"
                    :src="activeImage.src"
                    :alt="t(activeImage.alt)"
                    :width="activeImage.width"
                    :height="activeImage.height"
                    decoding="async"
                    @error="unavailableImages.add($event.currentTarget.getAttribute('src'))"
                  />
                  <p v-else-if="isOpen" class="gallery-unavailable">{{ t('gallery.unavailable') }}</p>
                </Transition>
              </div>
            </div>
            <figcaption v-if="activeImage.description" class="text-sm text-muted">{{ t(activeImage.description) }}</figcaption>
          </figure>

          <div v-if="items.length > 1" class="gallery-dialog-controls">
            <button class="premium-button-secondary" type="button" @click="step(-1)">{{ t('gallery.previous') }}</button>
            <button class="premium-button-secondary" type="button" @click="step(1)">{{ t('gallery.next') }}</button>
          </div>
        </div>
      </dialog>
    </Teleport>
  </div>
</template>
