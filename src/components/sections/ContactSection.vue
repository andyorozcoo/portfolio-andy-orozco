<script setup>
import MotionReveal from '../ui/MotionReveal.vue'

const contactLinks = [
  {
    label: 'Email',
    href: 'mailto:andyorozcocastro98@gmail.com?subject=Contacto%20desde%20portfolio&body=Hola%20Andy%2C%20vi%20tu%20portfolio%20y%20me%20gustar%C3%ADa%20conversar%20contigo.',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/andy-orozco',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/andyorozcoo',
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/50685419197',
  },
]
</script>

<template>
  <section id="contacto" class="section-shell editorial-section">
    <MotionReveal
      class="section-container contact-panel" :y="16" :scale="1"
    >
      <div class="contact-layout">
        <div>
          <p class="section-eyebrow">Contacto</p>
          <h2 class="contact-title mt-3 font-semibold">Hablemos</h2>
          <p class="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            Estoy abierto a oportunidades de práctica profesional, posiciones junior y proyectos colaborativos.
          </p>
        </div>

        <div class="contact-links">
          <a
            v-for="contact in contactLinks"
            :key="contact.label"
            :href="contact.href"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-link"
            :class="{ 'contact-link-primary': contact.label === 'Email' }"
          >
            <span>{{ contact.label }}</span>
            <svg v-if="contact.label === 'Email'" aria-hidden="true" viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.6">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path stroke-linecap="round" stroke-linejoin="round" d="m4 7 8 6 8-6" />
            </svg>
          </a>
        </div>
      </div>
    </MotionReveal>
  </section>
</template>
