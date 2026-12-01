<script setup>
import MotionReveal from '../ui/MotionReveal.vue'
import ExperienceCard from '../ui/ExperienceCard.vue'
import { experiences } from '../../data/experience'
</script>

<template>
  <section id="experiencia" class="section-shell editorial-section experience-section">
    <div class="section-container experience-layout">
      <MotionReveal as="header" class="section-heading" :y="16" :scale="1">
        <p class="section-eyebrow">Experiencia</p>
        <h2 class="mt-3 text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
          Trayectoria universitaria y liderazgo
        </h2>
        <p class="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          Experiencia práctica en organización, acompañamiento estudiantil y participación activa en espacios
          universitarios.
        </p>
      </MotionReveal>

      <div class="experience-list">
        <MotionReveal v-for="(experience, index) in experiences" :key="experience.id" :delay="index * 0.06" :y="16" :scale="1">
          <ExperienceCard :experience="experience" />
        </MotionReveal>
      </div>
    </div>
  </section>
</template>
