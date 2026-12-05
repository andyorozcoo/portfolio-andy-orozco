<script setup>
import MotionReveal from '../ui/MotionReveal.vue'
import ExperienceCard from '../ui/ExperienceCard.vue'
import { experiences } from '../../data/experience'
</script>

<template>
  <div class="section-container experience-layout">
    <MotionReveal as="header" class="section-heading" :y="24">
      <p class="section-eyebrow">Experiencia</p>
      <h2 class="mt-3 font-semibold text-foreground">Experiencia profesional</h2>
    </MotionReveal>

    <ol class="experience-list" role="list">
      <li
        v-for="experience in experiences"
        :key="experience.id"
        class="experience-milestone"
        :class="{ 'experience-milestone--professional': experience.project }"
      >
        <ExperienceCard :experience="experience" />
      </li>
    </ol>
  </div>
</template>
