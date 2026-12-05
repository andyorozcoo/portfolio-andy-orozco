<script setup>
import { RouterLink } from 'vue-router'
import CvDownloadMenu from '../ui/CvDownloadMenu.vue'
import MotionReveal from '../ui/MotionReveal.vue'
import TypingTerminal from '../ui/TypingTerminal.vue'

const portraitBase = `${import.meta.env.BASE_URL}images/optimized/profile/profile-main-hero`
</script>

<template>
  <section id="inicio" class="hero-shell scroll-mt-20" tabindex="-1" aria-labelledby="hero-heading">
    <div class="hero-grid section-container">
      <div class="hero-copy">
        <MotionReveal as="p" class="hero-role" :delay-ms="90" :x="-24" :y="0">Backend &amp; Full Stack Developer</MotionReveal>
        <MotionReveal as="h1" id="hero-heading" class="hero-title" :start-opacity="1" :y="24">
          Andy Orozco Castro
        </MotionReveal>

        <div class="hero-description space-y-3">
          <MotionReveal as="p" :delay-ms="180" :y="18">
            Desarrollo aplicaciones web y APIs REST con enfoque en arquitectura de software, bases de datos y buenas
            prácticas de desarrollo.
          </MotionReveal>
          <MotionReveal as="p" :delay-ms="180" :y="18">
            Cuento con experiencia práctica en Flameware Technologies, donde participé en el desarrollo de CR Homes Realty.
          </MotionReveal>
          <MotionReveal as="p" :delay-ms="270" :y="18" class="flex items-start gap-2.5 font-mono text-sm leading-relaxed text-brand-blue">
            <span class="mt-[0.5em] size-2 shrink-0 rounded-full bg-brand-cyan" aria-hidden="true"></span>
            <span>Costa Rica · Abierto a oportunidades profesionales</span>
          </MotionReveal>
        </div>

        <MotionReveal class="hero-actions" :delay-ms="360" :y="18">
          <RouterLink
            :to="{ path: '/', hash: '#contacto' }"
            aria-current-value="false"
            class="premium-button-primary"
          >
            Contactarme
          </RouterLink>
          <CvDownloadMenu />
        </MotionReveal>
        <MotionReveal class="hero-links flex-wrap" :delay-ms="360" :y="18">
          <RouterLink
            :to="{ path: '/', hash: '#proyecto' }"
            aria-current-value="false"
            class="text-link"
          >
            Ver proyectos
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
        <div class="hero-portrait">
          <img
            :src="`${portraitBase}-480.webp`"
            :srcset="`${portraitBase}-480.webp 480w, ${portraitBase}-640.webp 640w, ${portraitBase}-816.webp 816w`"
            sizes="(min-width: 440px) 25rem, calc(100vw - 2.5rem)"
            width="480"
            height="640"
            alt="Retrato de Andy Orozco Castro"
            loading="eager"
            fetchpriority="high"
            decoding="async"
          />
        </div>
        <TypingTerminal />
      </div>
    </div>
  </section>
</template>
