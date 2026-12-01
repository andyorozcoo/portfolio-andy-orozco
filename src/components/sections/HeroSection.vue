<script setup>
import { RouterLink } from 'vue-router'
import TypingTerminal from '../ui/TypingTerminal.vue'
</script>

<template>
  <section id="inicio" class="hero-shell scroll-mt-20" tabindex="-1" aria-labelledby="hero-heading">
    <div class="hero-grid section-container">
      <div class="hero-copy motion-safe:animate-[hero-rise_600ms_ease-out_both]">
        <p class="hero-role">Full Stack Developer</p>
        <h1 id="hero-heading" class="hero-title">
          Andy Orozco Castro
        </h1>

        <div class="hero-description space-y-4">
          <p>
            Desarrollador full stack enfocado en construir soluciones web modernas, APIs REST y lógica de negocio para
            sistemas funcionales.
          </p>
          <p>
            Trabajo con Laravel, Vue.js, React y bases de datos relacionales, aplicando arquitectura, modularidad y
            colaboración ágil.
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
        <div class="hero-links">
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

      <div class="hero-workspace motion-safe:animate-[hero-rise_600ms_120ms_ease-out_both]">
        <div class="hero-workspace-grid" aria-hidden="true"></div>
        <TypingTerminal />
      </div>
    </div>
  </section>
</template>
