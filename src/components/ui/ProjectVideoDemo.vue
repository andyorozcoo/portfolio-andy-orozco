<script setup>
import { nextTick, ref, useId } from 'vue'
import { useI18n } from '../../i18n'

const props = defineProps({ demo: { type: Object, required: true } })
const { locale, t } = useI18n()
const baseUrl = import.meta.env.BASE_URL
const player = ref(null)
const requested = ref(false)
const unavailable = ref(false)
const titleId = useId()

async function loadVideo() {
  requested.value = true
  await nextTick()
  player.value?.focus({ preventScroll: true })
}
</script>

<template>
  <figure
    v-if="demo.source"
    class="demo"
    :class="{ 'demo--portrait': demo.source.width < demo.source.height }"
    :style="{ '--demo-ratio': demo.source.width / demo.source.height }"
    :aria-labelledby="titleId"
  >
    <figcaption :id="titleId" class="font-semibold">{{ t(demo.title) }}</figcaption>
    <div class="demo-frame">
      <button
        v-if="!requested"
        type="button"
        class="demo-trigger"
        :aria-label="t('projects.caseStudy.loadVideoFor', { title: t(demo.title) })"
        @click="loadVideo"
      >
        <img
          v-if="demo.poster"
          :src="baseUrl + demo.poster.src"
          :width="demo.poster.width"
          :height="demo.poster.height"
          alt=""
          loading="lazy"
          decoding="async"
        />
        <span class="premium-button-secondary">{{ t('projects.caseStudy.loadVideo') }}</span>
      </button>
      <video
        v-else
        v-show="!unavailable"
        ref="player"
        controls
        playsinline
        preload="none"
        tabindex="0"
        :aria-labelledby="titleId"
        :poster="demo.poster ? baseUrl + demo.poster.src : undefined"
        @error="unavailable = true"
      >
        <source :src="baseUrl + demo.source.src" :type="demo.source.type" @error="unavailable = true" />
        <track
          v-for="caption in demo.captions"
          :key="caption.locale"
          kind="captions"
          :src="baseUrl + caption.src"
          :srclang="caption.locale"
          :label="caption.locale === 'es' ? 'Español' : 'English'"
          :default="caption.locale === locale"
        />
        {{ t('projects.caseStudy.videoUnavailable') }}
      </video>
      <p v-if="unavailable" role="status" class="p-4 text-muted">{{ t('projects.caseStudy.videoUnavailable') }}</p>
    </div>
    <details v-if="demo.transcript">
      <summary class="cursor-pointer text-brand-blue">{{ t('projects.caseStudy.transcript') }}</summary>
      <p class="text-muted">{{ t(demo.transcript) }}</p>
    </details>
  </figure>
</template>

<style scoped>
.demo { display: grid; gap: 0.75rem; }
.demo--portrait { inline-size: min(100%, 23rem, calc(65svh * var(--demo-ratio))); }
.demo-frame {
  display: grid;
  place-items: center;
  aspect-ratio: var(--demo-ratio);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-panel);
  background: var(--color-space);
}

.demo-trigger {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
}

.demo-trigger img,
.demo-frame video {
  width: 100%;
  height: 100%;
  border-radius: inherit;
  object-fit: contain;
}

.demo-trigger img { position: absolute; inset: 0; }
.demo-trigger span { position: relative; }
</style>
