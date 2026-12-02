<script setup>
import { computed, nextTick, onMounted, ref } from 'vue'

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
            <p v-if="!activeImage" class="project-dialog-context">{{ project.context.description }}</p>
            <p v-else class="project-dialog-context" aria-live="polite" aria-atomic="true">
              {{ activeIndex + 1 }} de {{ evidence.length }} · {{ activeImage.title }}
            </p>
          </div>
          <button type="button" class="gallery-control" aria-label="Cerrar detalle" @click="dialog.close()">
            <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path stroke-linecap="round" d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </header>

        <div v-show="!activeImage" class="project-detail-content" tabindex="0" role="region" aria-label="Información del proyecto">
          <div class="project-detail-meta">
            <div>
              <p class="editorial-meta text-muted">Rol individual</p>
              <p class="font-semibold">{{ project.role }}</p>
            </div>
            <p class="project-availability">{{ project.availability }}</p>
          </div>

          <div class="project-detail-brief">
            <section>
              <h3>Problema</h3>
              <p>{{ project.problem }}</p>
            </section>
            <section>
              <h3>Solución</h3>
              <p>{{ project.solution }}</p>
            </section>
          </div>

          <section>
            <h3>Aportes individuales</h3>
            <ul class="project-detail-contributions">
              <li v-for="contribution in project.contributions" :key="contribution">{{ contribution }}</li>
            </ul>
          </section>

          <section v-if="project.architecture">
            <h3>Arquitectura</h3>
            <p>{{ project.architecture }}</p>
          </section>

          <section>
            <h3>Stack</h3>
            <p>{{ project.stack.join(' · ') }}</p>
          </section>

          <section v-if="project.features?.length">
            <h3>Funcionalidades del equipo</h3>
            <p v-for="feature in project.features" :key="feature">{{ feature }}</p>
          </section>

          <section v-if="project.recognitions?.length">
            <h3>Reconocimiento</h3>
            <p v-for="recognition in project.recognitions" :key="recognition.event">
              {{ recognition.title }} · {{ recognition.event }}
              <span v-if="recognition.recipient === 'equipo'"> · Reconocimiento del equipo</span>
            </p>
          </section>

          <section v-if="evidence.length">
            <h3>Evidencias</h3>
            <ul class="project-evidence-list" role="list">
              <li v-for="(image, index) in evidence" :key="image.src">
                <button type="button" class="project-evidence-link" @click="openEvidence($event, index)">
                  {{ image.title }} <span aria-hidden="true">↗</span>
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
            Visitar sitio web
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
                    :alt="activeImage.alt"
                    :width="activeImage.width"
                    :height="activeImage.height"
                    decoding="async"
                    @error="unavailableImages.add($event.currentTarget.getAttribute('src').slice(baseUrl.length))"
                  />
                </Transition>
                <p v-if="unavailableImages.has(activeImage.src)" class="gallery-unavailable" role="status">
                  No se pudo cargar esta captura.
                </p>
              </div>
            </div>
            <figcaption>{{ activeImage.description }}</figcaption>
          </figure>
          <footer class="project-viewer-controls">
            <button ref="backButton" type="button" class="text-link" @click="returnToDetails">Volver al detalle</button>
            <div v-if="evidence.length > 1" class="project-viewer-navigation">
              <button type="button" class="gallery-control" aria-label="Evidencia anterior" @click="step(-1)">←</button>
              <button type="button" class="gallery-control" aria-label="Evidencia siguiente" @click="step(1)">→</button>
            </div>
          </footer>
        </template>
      </div>
    </dialog>
  </Teleport>
</template>
