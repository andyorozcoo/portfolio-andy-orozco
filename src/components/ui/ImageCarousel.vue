<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
})

const previewItems = computed(() => props.items.slice(0, 3))
const activeIndex = ref(0)
const activeImage = computed(() => props.items[activeIndex.value])
const unavailableImages = ref(new Set())
const dialog = ref(null)
const isOpen = ref(false)
const closeButton = ref(null)
let trigger
let touchStart

const openGallery = (event, index = 0) => {
  activeIndex.value = index
  trigger = event.currentTarget
  dialog.value.showModal()
  isOpen.value = true
  document.body.classList.add('menu-open')
  closeButton.value?.focus()
}

const restoreFocus = () => {
  isOpen.value = false
  document.body.classList.remove('menu-open')
  trigger?.focus({ preventScroll: true })
  trigger = null
}

onBeforeUnmount(() => {
  if (isOpen.value) document.body.classList.remove('menu-open')
})

const step = (direction) => {
  activeIndex.value = (activeIndex.value + direction + props.items.length) % props.items.length
}

const onKeydown = (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  event.preventDefault()
  step(event.key === 'ArrowLeft' ? -1 : 1)
}

const onTouchStart = (event) => {
  touchStart = event.touches[0]
}

const onTouchEnd = (event) => {
  if (!touchStart) return
  const touch = event.changedTouches[0]
  const x = touch.clientX - touchStart.clientX
  const y = touch.clientY - touchStart.clientY
  touchStart = null
  if (Math.abs(x) >= 40 && Math.abs(x) > Math.abs(y)) step(x > 0 ? -1 : 1)
}
</script>

<template>
  <div v-if="items.length" class="university-gallery">
    <ul class="university-gallery-previews" role="list" aria-label="Fotos destacadas de la experiencia universitaria">
      <li v-for="(item, index) in previewItems" :key="item.src">
        <button
          type="button"
          class="university-gallery-preview"
          aria-haspopup="dialog"
          :aria-label="`Abrir foto: ${item.title}`"
          @click="openGallery($event, index)"
        >
          <img
            v-if="!unavailableImages.has(item.src)"
            :src="item.src"
            :alt="item.alt"
            :width="item.width"
            :height="item.height"
            loading="lazy"
            decoding="async"
            @error="unavailableImages.add(item.src)"
          />
          <span v-else aria-hidden="true">Sin foto</span>
          <span v-if="!unavailableImages.has(item.src)" class="university-gallery-zoom" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" focusable="false">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5" />
            </svg>
          </span>
        </button>
      </li>
    </ul>

    <div class="university-gallery-footer">
      <span class="editorial-meta text-muted">{{ items.length }} fotografías</span>
      <button type="button" class="premium-button-secondary" aria-haspopup="dialog" @click="openGallery">
        Ver galería universitaria
      </button>
    </div>

    <Teleport to="body">
      <dialog
        ref="dialog"
        class="gallery-dialog"
        aria-label="Galería universitaria"
        @click.self="dialog.close()"
        @close="restoreFocus"
        @keydown="onKeydown"
      >
        <div class="gallery-dialog-inner" v-if="activeImage">
          <header class="gallery-dialog-bar">
            <p class="editorial-meta text-brand-blue" aria-live="polite" aria-atomic="true">
              {{ activeIndex + 1 }} de {{ items.length }} · {{ activeImage.title }}
            </p>
            <button ref="closeButton" class="gallery-control" type="button" aria-label="Cerrar galería" autofocus @click="dialog.close()">
              <svg aria-hidden="true" viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8">
                <path stroke-linecap="round" d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </header>

          <figure class="gallery-dialog-figure">
            <div class="gallery-stage" @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd" @touchcancel="touchStart = null">
              <div class="gallery-frame" :style="{ '--gallery-aspect': activeImage.width / activeImage.height }">
                <Transition name="media-fade" mode="out-in">
                  <img
                    v-if="isOpen && !unavailableImages.has(activeImage.src)"
                    :key="activeImage.src"
                    :src="activeImage.src"
                    :alt="activeImage.alt"
                    :width="activeImage.width"
                    :height="activeImage.height"
                    decoding="async"
                    @error="unavailableImages.add($event.currentTarget.getAttribute('src'))"
                  />
                  <p v-else-if="isOpen" class="gallery-unavailable">Imagen pendiente</p>
                </Transition>
              </div>
            </div>
            <figcaption v-if="activeImage.description" class="text-sm text-muted">{{ activeImage.description }}</figcaption>
          </figure>

          <div v-if="items.length > 1" class="gallery-dialog-controls">
            <button class="premium-button-secondary" type="button" @click="step(-1)">Anterior</button>
            <button class="premium-button-secondary" type="button" @click="step(1)">Siguiente</button>
          </div>
        </div>
      </dialog>
    </Teleport>
  </div>
</template>
