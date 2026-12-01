<script setup>
import { RouterLink } from 'vue-router'
import TypingTerminal from '../ui/TypingTerminal.vue'

const portraitBase = `${import.meta.env.BASE_URL}images/optimized/profile/profile-main-hero`
</script>

<template>
  <section id="inicio" class="hero-shell scroll-mt-20" tabindex="-1" aria-labelledby="hero-heading">
    <div class="hero-grid section-container">
      <div class="hero-copy motion-safe:animate-[hero-rise_600ms_ease-out_both]">
        <p class="hero-role">Backend &amp; Full Stack Developer</p>
        <h1 id="hero-heading" class="hero-title">
          Andy Orozco Castro
        </h1>

        <div class="hero-description space-y-3">
          <p>
            Desarrollo aplicaciones web y APIs REST con enfoque en arquitectura de software, bases de datos y buenas
            prácticas de desarrollo.
          </p>
          <p>
            Cuento con experiencia práctica en Flameware Technologies, donde participé en el desarrollo de CR Homes Realty.
          </p>
          <p class="flex items-start gap-2.5 font-mono text-sm leading-relaxed text-brand-blue">
            <span class="mt-[0.5em] size-2 shrink-0 rounded-full bg-brand-cyan" aria-hidden="true"></span>
            <span>Costa Rica · Disponible para trabajo remoto</span>
          </p>
        </div>

        <div class="hero-actions">
          <RouterLink
            :to="{ path: '/', hash: '#contacto' }"
            aria-current-value="false"
            class="premium-button-primary"
          >
            Contactarme
          </RouterLink>
          <a
            href="/files/cv-andy-orozco.pdf"
            download
            class="premium-button-secondary"
          >
            Descargar CV
          </a>
        </div>
        <div class="hero-links flex-wrap">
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
        </div>
      </div>

      <div class="hero-workspace">
        <div class="hero-portrait">
          <img
            :src="`${portraitBase}-480.jpg`"
            :srcset="`${portraitBase}-480.jpg 480w, ${portraitBase}-816.jpg 816w`"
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
