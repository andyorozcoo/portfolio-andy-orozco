<script setup>
import { useI18n } from '../../i18n'

defineProps({ platforms: { type: Array, required: true } })
const selected = defineModel({ type: String, required: true })
const { t } = useI18n()
</script>

<template>
  <div class="case-platform-selector" role="group">
    <template v-for="(platform, index) in platforms" :key="platform.id">
      <span v-if="index" aria-hidden="true">|</span>
      <button type="button" :aria-pressed="platform.id === selected" @click="selected = platform.id">
        {{ t(platform.title) }}
      </button>
    </template>
  </div>
</template>

<style scoped>
.case-platform-selector {
  display: flex;
  align-items: center;
  gap: clamp(0.4rem, 1.5vw, 0.85rem);
  color: var(--color-muted);
}
.case-platform-selector button {
  position: relative;
  min-block-size: 2.75rem;
  font-size: 0.9375rem;
  font-weight: 600;
}
.case-platform-selector button[aria-pressed="true"] { color: var(--color-brand-blue); }
.case-platform-selector button::after {
  content: "";
  position: absolute;
  inset: auto 0 0.2rem;
  height: 2px;
  background: var(--color-brand-cyan);
  transform: scaleX(0);
}
.case-platform-selector button[aria-pressed="true"]::after { transform: scaleX(1); }
@media (prefers-reduced-motion: no-preference) {
  .case-platform-selector button::after { transition: transform 180ms var(--ease-interface); }
}
</style>
