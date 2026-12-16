<script setup>
defineProps({ domain: { type: String, required: true } })
</script>

<template>
  <div class="browser-frame">
    <div class="browser-bar">
      <span class="browser-controls" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="browser-domain">{{ domain }}</span>
    </div>
    <slot />
  </div>
</template>

<style scoped>
.browser-frame {
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-panel);
  background: var(--color-space);
  box-shadow: var(--shadow-panel);
}

.browser-bar {
  position: relative;
  display: grid;
  place-items: center;
  min-block-size: 2.5rem;
  padding-inline: 3rem;
  border-block-end: 1px solid var(--color-line);
  background: var(--color-surface);
}

.browser-controls {
  position: absolute;
  inset-inline-start: 0.85rem;
  display: flex;
  gap: 0.28rem;
}

.browser-controls i {
  inline-size: 0.32rem;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--color-line);
}

.browser-domain {
  color: var(--color-muted);
  font: 0.78rem / 1.4 var(--font-mono);
  overflow-wrap: anywhere;
}
</style>
