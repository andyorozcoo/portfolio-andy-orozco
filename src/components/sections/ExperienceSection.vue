<script setup>
import MotionReveal from '../ui/MotionReveal.vue'
import ExperienceCard from '../ui/ExperienceCard.vue'
import { experiences } from '../../data/experience'
</script>

<template>
  <div class="section-container experience-layout">
    <MotionReveal as="header" class="section-heading" :y="16" :scale="1">
      <p class="section-eyebrow">Experiencia</p>
      <h2 class="mt-3 font-semibold text-foreground">Experiencia profesional</h2>
    </MotionReveal>

    <ol class="experience-list" role="list">
      <MotionReveal
        v-for="(experience, index) in experiences"
        :key="experience.id"
        as="li"
        class="experience-milestone"
        :class="{ 'experience-milestone--professional': experience.project }"
        :delay="index * 0.06"
        :y="12"
        :scale="1"
      >
        <ExperienceCard :experience="experience" />
      </MotionReveal>
    </ol>
  </div>
</template>
