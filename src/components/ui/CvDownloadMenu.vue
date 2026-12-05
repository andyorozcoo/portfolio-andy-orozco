<script setup>
import { useI18n } from '../../i18n'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const { locale, t } = useI18n()

const filesBase = `${import.meta.env.BASE_URL}files/`
const downloads = [
  {
    language: 'es',
    label: 'Español',
    file: 'Andy Orozco Castro Software Engineer CV_ES.pdf',
    downloadName: 'Andy_Orozco_Castro_CV_ES.pdf',
  },
  {
    language: 'en',
    label: 'English',
    file: 'Andy Orozco Castro Software Engineer CV_EN.pdf',
    downloadName: 'Andy_Orozco_Castro_CV_EN.pdf',
  },
]

const orderedDownloads = computed(() => locale.value === 'en' ? [...downloads].reverse() : downloads)

const menu = ref(null)
const toggle = ref(null)
const isOpen = ref(false)

const closeAndRestoreFocus = () => {
  isOpen.value = false
  toggle.value?.focus({ preventScroll: true })
}

const dismissOutside = (event) => {
  if (isOpen.value && !menu.value?.contains(event.target)) isOpen.value = false
}

const dismissOnEscape = (event) => {
  if (event.key !== 'Escape' || !isOpen.value) return
  event.preventDefault()
  closeAndRestoreFocus()
}

onMounted(() => {
  document.addEventListener('pointerdown', dismissOutside)
  document.addEventListener('focusin', dismissOutside)
  document.addEventListener('keydown', dismissOnEscape)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', dismissOutside)
  document.removeEventListener('focusin', dismissOutside)
  document.removeEventListener('keydown', dismissOnEscape)
})
</script>

<template>
  <div ref="menu" class="cv-download">
    <button
      ref="toggle"
      type="button"
      class="premium-button-secondary cv-download-toggle"
      :aria-expanded="isOpen"
      aria-controls="cv-download-options"
      @click="isOpen = !isOpen"
    >
      {{ t('cv.download') }}
      <svg aria-hidden="true" viewBox="0 0 16 16" class="cv-download-chevron" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="m4 6 4 4 4-4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <Transition name="cv-download">
      <ul
        v-show="isOpen"
        id="cv-download-options"
        class="cv-download-options"
        role="list"
        :aria-label="t('cv.languages')"
        :inert="!isOpen"
      >
        <li v-for="item in orderedDownloads" :key="item.language">
          <a
            :href="filesBase + encodeURIComponent(item.file)"
            :download="item.downloadName"
            :hreflang="item.language"
            class="cv-download-option"
            @click="closeAndRestoreFocus"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span :lang="item.language">{{ item.label }}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </li>
      </ul>
    </Transition>
  </div>
</template>

<style scoped>
.cv-download {
  position: relative;
  display: flex;
}

.cv-download-toggle { position: relative; }

.cv-download-chevron {
  position: absolute;
  inset-inline-end: 0.375rem;
  inset-block-start: calc(50% - 0.375rem);
  width: 0.75rem;
  height: 0.75rem;
  color: var(--color-muted);
}

.cv-download-toggle[aria-expanded="true"] .cv-download-chevron { transform: rotate(180deg); }

.cv-download-options {
  position: absolute;
  z-index: 10;
  inset-inline: 0;
  inset-block-start: calc(100% + 0.375rem);
  padding: 0.25rem;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  background: var(--color-surface);
  box-shadow: var(--shadow-panel);
}

.cv-download-option {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.375rem;
  min-block-size: 2.75rem;
  padding: 0.375rem 0.5rem;
  border-radius: calc(var(--radius-control) - 0.25rem);
  color: var(--color-foreground);
  font-size: 0.875rem;
}

.cv-download-option svg { color: var(--color-brand-blue); }
.cv-download-option:is(:hover, :focus-visible) { background: var(--color-surface-soft); }
.cv-download-option:focus-visible { outline-offset: -2px; }

@media (prefers-reduced-motion: no-preference) {
  .cv-download-chevron { transition: transform 160ms var(--ease-interface); }

  .cv-download-enter-active,
  .cv-download-leave-active { transition: opacity 150ms ease, transform 160ms var(--ease-interface); }

  .cv-download-enter-from,
  .cv-download-leave-to {
    opacity: 0;
    transform: translateY(-0.25rem);
  }
}
</style>
