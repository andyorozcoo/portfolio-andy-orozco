<script setup>
import { nextTick, ref, useId, watch } from 'vue'
import { useI18n } from '../../i18n'

defineProps({ demo: { type: Object, required: true } })
const { locale, t } = useI18n()
const baseUrl = import.meta.env.BASE_URL
const player = ref(null)
const requested = ref(false)
const unavailable = ref(false)
const titleId = useId()

watch(player, (video, previous, onCleanup) => {
  if (!video) return
  const observer = new IntersectionObserver(entries => {
    const latest = entries[entries.length - 1]
    if (latest.intersectionRatio === 0 && !video.paused) video.pause()
  }, { root: video.closest('.project-carousel-track'), threshold: [0, 0.001] })
  observer.observe(video)
  onCleanup(() => {
    observer.disconnect()
    if (!video.paused) video.pause()
  })
}, { flush: 'post' })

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
    :class="{ 'demo-portrait': demo.source.height > demo.source.width }"
    :style="{ '--demo-ratio': demo.source.width / demo.source.height }"
    :aria-labelledby="titleId"
  >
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
        <span class="demo-action">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
          {{ t('projects.caseStudy.loadVideo') }}
        </span>
      </button>
      <video
        v-else
        v-show="!unavailable"
        ref="player"
        controls
        playsinline
        preload="none"
        tabindex="0"
        :width="demo.source.width"
        :height="demo.source.height"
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
    <figcaption>
      <span :id="titleId" class="font-semibold">{{ t(demo.title) }}</span>
      <details v-if="demo.transcript">
        <summary class="cursor-pointer text-brand-blue">{{ t('projects.caseStudy.transcript') }}</summary>
        <p class="text-muted">{{ t(demo.transcript) }}</p>
      </details>
    </figcaption>
  </figure>
</template>

<style scoped>
.demo { display: grid; gap: 0.65rem; min-inline-size: 0; }
.demo-portrait { max-inline-size: 14rem; margin-inline: auto; }
.demo figcaption { font-size: 0.95rem; overflow-wrap: anywhere; }
.demo details { margin-block-start: 0.35rem; font-size: 0.85rem; }
.demo details p { margin-block-start: 0.3rem; }
.demo-frame {
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: var(--demo-ratio);
  overflow: hidden;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-panel);
  background: var(--color-space);
}

.demo-frame:focus-within { outline: 2px solid var(--color-brand-cyan); outline-offset: 3px; }
.demo-frame:hover { border-color: var(--color-brand-cyan); }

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
.demo-action {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  max-inline-size: calc(100% - 0.75rem);
  padding: 0.45rem 0.65rem;
  border: 1px solid var(--color-line);
  border-radius: 999px;
  background: var(--color-space);
  color: var(--color-foreground);
  font-size: clamp(0.74rem, 1.6vw, 0.87rem);
}
.demo-action svg { flex: none; color: var(--color-brand-cyan); }
</style>
