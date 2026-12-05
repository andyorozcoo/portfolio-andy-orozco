<script setup>
import { useI18n } from '../../i18n'
import { onMounted, ref } from 'vue'

const { t } = useI18n()

const props = defineProps({
  title: { type: String, required: true },
  image: { type: Object, required: true },
  trigger: { type: Object, required: true },
})

const emit = defineEmits(['close'])
const dialog = ref(null)
const imageFailed = ref(false)
const imageUrl = `${import.meta.env.BASE_URL}images/formation/${props.image.file}`

onMounted(() => {
  dialog.value.showModal()
})

const restoreFocus = () => {
  props.trigger.focus({ preventScroll: true })
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="dialog"
      class="gallery-dialog formation-dialog"
      aria-labelledby="formation-evidence-title"
      @click.self="dialog.close()"
      @close="restoreFocus"
    >
      <div class="formation-dialog-layout">
        <header class="formation-dialog-header">
          <h2 id="formation-evidence-title" class="text-base font-semibold leading-snug">{{ t(title) }}</h2>
          <button class="gallery-control" type="button" :aria-label="t('formation.closeEvidence')" autofocus @click="dialog.close()">
            <svg aria-hidden="true" viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </header>

        <figure class="formation-dialog-figure">
          <div class="gallery-stage">
            <div class="gallery-frame formation-dialog-frame" :style="{ '--gallery-aspect': image.width / image.height }">
              <img
                v-if="!imageFailed"
                :src="imageUrl"
                :alt="t(image.alt)"
                :width="image.width"
                :height="image.height"
                decoding="async"
                @error="imageFailed = true"
              />
              <p v-else class="gallery-unavailable" role="status">{{ t('formation.evidenceUnavailable') }}</p>
            </div>
          </div>
        </figure>

        <footer v-if="!imageFailed" class="formation-dialog-actions">
          <a :href="imageUrl" target="_blank" rel="noopener noreferrer" class="text-link">
            {{ t('formation.originalSize') }} <span class="sr-only">{{ t('common.opensInNewTab') }}</span>
          </a>
        </footer>
      </div>
    </dialog>
  </Teleport>
</template>

<style scoped>
:global(body:has(.formation-dialog[open])) { overflow: hidden; }

.formation-dialog {
  overflow-y: auto;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-panel);
  background: var(--color-surface);
  box-shadow: var(--shadow-panel);
}

.formation-dialog-layout {
  display: grid;
  grid-template-rows: auto minmax(4rem, 1fr) auto;
  height: 100%;
}

.formation-dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.625rem var(--gallery-padding);
  border-block-end: 1px solid var(--color-line);
}

.formation-dialog-figure {
  display: grid;
  min-height: 0;
  padding: var(--gallery-padding);
}

.formation-dialog-frame { border-radius: 0; }

.formation-dialog-actions {
  display: flex;
  justify-content: center;
  padding: 0.25rem var(--gallery-padding);
  border-block-start: 1px solid var(--color-line);
}
</style>
