<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from '../../i18n'
import { RouterLink } from 'vue-router'
import CvDownloadMenu from '../ui/CvDownloadMenu.vue'
import MotionReveal from '../ui/MotionReveal.vue'
import TypingTerminal from '../ui/TypingTerminal.vue'

const { t } = useI18n()

const portraitBase = `${import.meta.env.BASE_URL}images/optimized/profile/profile-main-hero`
const portraitFrame = ref(null)
const heroName = ref(null)
const pageHidden = ref(false)
let effectObserver

function syncVisibility() {
  pageHidden.value = document.hidden
}

onMounted(() => {
  if (!('IntersectionObserver' in window)) return
  effectObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle('effect-visible', entry.isIntersecting)
    }
  })
  effectObserver.observe(heroName.value)
  effectObserver.observe(portraitFrame.value)
  syncVisibility()
  document.addEventListener('visibilitychange', syncVisibility)
})

onBeforeUnmount(() => {
  effectObserver?.disconnect()
  document.removeEventListener('visibilitychange', syncVisibility)
})
</script>

<template>
  <section id="inicio" class="hero-shell scroll-mt-20" :class="{ 'effects-paused': pageHidden }" tabindex="-1" aria-labelledby="hero-heading">
    <div class="hero-grid section-container">
      <div class="hero-copy">
        <MotionReveal as="p" class="hero-role" :delay-ms="90" :x="-24" :y="0">{{ t('hero.role') }}</MotionReveal>
        <MotionReveal as="h1" id="hero-heading" class="hero-title" :start-opacity="1" :y="24">
          <span ref="heroName" class="hero-name">Andy Orozco Castro</span>
        </MotionReveal>

        <div class="hero-description space-y-3">
          <MotionReveal as="p" :delay-ms="180" :y="18">
            {{ t('hero.description') }}
          </MotionReveal>
          <MotionReveal as="p" :delay-ms="180" :y="18">
            {{ t('hero.experience') }}
          </MotionReveal>
          <MotionReveal as="p" :delay-ms="270" :y="18" class="flex items-start gap-2.5 font-mono text-sm leading-relaxed text-brand-blue">
            <span class="mt-[0.5em] size-2 shrink-0 rounded-full bg-brand-cyan" aria-hidden="true"></span>
            <span>{{ t('hero.availability') }}</span>
          </MotionReveal>
        </div>

        <MotionReveal class="hero-actions" :delay-ms="360" :y="18">
          <RouterLink
            :to="{ path: '/', hash: '#contacto' }"
            aria-current-value="false"
            class="premium-button-primary"
          >
            {{ t('hero.contact') }}
          </RouterLink>
          <CvDownloadMenu />
        </MotionReveal>
        <MotionReveal class="hero-links flex-wrap" :delay-ms="360" :y="18">
          <RouterLink
            :to="{ path: '/', hash: '#proyecto' }"
            aria-current-value="false"
            class="text-link"
          >
            {{ t('hero.projects') }}
          </RouterLink>
          <a
            href="https://www.linkedin.com/in/andy-orozco"
            target="_blank"
            rel="noopener noreferrer"
            class="text-link"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/andyorozcoo"
            target="_blank"
            rel="noopener noreferrer"
            class="text-link"
          >
            GitHub
          </a>
        </MotionReveal>
      </div>

      <div class="hero-workspace">
        <div ref="portraitFrame" class="portrait-beam">
          <div class="hero-portrait">
            <img
              :src="`${portraitBase}-480.webp`"
              :srcset="`${portraitBase}-480.webp 480w, ${portraitBase}-640.webp 640w, ${portraitBase}-816.webp 816w`"
              sizes="(min-width: 440px) 25rem, calc(100vw - 2.5rem)"
              width="480"
              height="640"
              :alt="t('hero.portraitAlt')"
              loading="eager"
              fetchpriority="high"
              decoding="async"
            />
          </div>
        </div>
        <TypingTerminal />
      </div>
    </div>
  </section>
</template>
