<script setup>
import { useI18n } from '../../i18n'

const { locale, setLocale, t } = useI18n()
const languages = [
  { code: 'es', shortLabel: 'ES', name: 'Español' },
  { code: 'en', shortLabel: 'EN', name: 'English' },
]
</script>

<template>
  <div class="language-selector" role="group" :aria-label="t('navigation.language')">
    <svg class="language-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" />
      <path d="M3 12h18" />
    </svg>
    <template v-for="(language, index) in languages" :key="language.code">
      <span v-if="index > 0" class="language-divider" aria-hidden="true">/</span>
      <button
        type="button"
        :lang="language.code"
        :aria-label="language.name"
        :aria-pressed="locale === language.code"
        @click="setLocale(language.code)"
      >
        {{ language.shortLabel }}
      </button>
    </template>
  </div>
</template>

<style scoped>
.language-selector {
  display: inline-flex;
  align-items: center;
  gap: 0.1rem;
  color: var(--color-muted);
}

.language-globe {
  inline-size: 1rem;
  block-size: 1rem;
  flex: none;
  margin-inline-end: 0.1rem;
}

.language-divider {
  font: 500 0.75rem/1 var(--font-mono);
}

.language-selector button {
  position: relative;
  min-inline-size: 2.25rem;
  min-block-size: 2rem;
  border-radius: 0.5rem;
  font: 600 0.75rem/1 var(--font-mono);
}

.language-selector button::after {
  content: "";
  position: absolute;
  inset-inline: 0.5rem;
  inset-block-end: 0.2rem;
  block-size: 2px;
  background: var(--color-brand-cyan);
  opacity: 0;
  transform: scaleX(0);
}

.language-selector button:hover { color: var(--color-foreground); }
.language-selector button:focus-visible { outline-offset: -2px; }

.language-selector button[aria-pressed="true"] { color: var(--color-brand-blue); }

.language-selector button[aria-pressed="true"]::after {
  opacity: 1;
  transform: scaleX(1);
}

@media (prefers-reduced-motion: no-preference) {
  .language-selector button { transition: color 160ms var(--ease-interface); }

  .language-selector button::after {
    transition: transform 160ms var(--ease-interface), opacity 160ms var(--ease-interface);
  }
}
</style>
