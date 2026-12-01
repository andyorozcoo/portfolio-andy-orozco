<script setup>
import { computed, ref } from 'vue'
import MotionReveal from '../ui/MotionReveal.vue'
import SkillCard from '../ui/SkillCard.vue'
import { skillCategories } from '../../data/skills'

const activeCategoryId = ref(skillCategories[0].id)

const activeCategory = computed(() => {
  return skillCategories.find((category) => category.id === activeCategoryId.value)
})
const handleTabKeydown = (event, id) => {
  const index = skillCategories.findIndex((category) => category.id === id)
  let nextIndex
  if (event.key === 'ArrowRight') nextIndex = (index + 1) % skillCategories.length
  else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + skillCategories.length) % skillCategories.length
  else if (event.key === 'Home') nextIndex = 0
  else if (event.key === 'End') nextIndex = skillCategories.length - 1
  else return
  event.preventDefault()
  activeCategoryId.value = skillCategories[nextIndex].id
  document.getElementById('skills-tab-' + activeCategoryId.value)?.focus()
}
</script>

<template>
  <section id="habilidades" class="section-shell editorial-section skills-section">
    <div class="section-container">
      <MotionReveal as="header" class="section-heading mb-8" :y="16" :scale="1">
        <p class="section-eyebrow">Stack</p>
        <h2 class="mt-3 text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
          Habilidades técnicas
        </h2>
        <p class="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          Tecnologías y herramientas que utilizo para construir aplicaciones web, móviles y servicios backend.
        </p>
      </MotionReveal>

      <MotionReveal class="skills-bento" :delay="0.06" :y="12" :scale="1">
        <div class="skills-tabs" role="tablist" aria-label="Categorías de habilidades">
          <button
            v-for="category in skillCategories"
            :id="`skills-tab-${category.id}`"
            :key="category.id"
            type="button"
            role="tab"
            :aria-selected="activeCategoryId === category.id"
            aria-controls="skills-panel"
            class="skill-tab"
            :class="{ 'is-active': activeCategoryId === category.id }"
            :tabindex="activeCategoryId === category.id ? 0 : -1"
            @keydown="handleTabKeydown($event, category.id)"
            @click="activeCategoryId = category.id"
          >
            <span>{{ category.label }}</span>
            <span class="skill-tab-mark" aria-hidden="true">{{ activeCategoryId === category.id ? '−' : '+' }}</span>
          </button>
        </div>
        <div id="skills-panel" class="skills-panel" role="tabpanel" tabindex="0" :aria-labelledby="`skills-tab-${activeCategory.id}`">
          <Transition
            mode="out-in"
            enter-active-class="transition duration-250 ease-out"
            enter-from-class="translate-y-2 opacity-0"
            enter-to-class="translate-y-0 opacity-100"
            leave-active-class="transition duration-150 ease-in"
            leave-from-class="translate-y-0 opacity-100"
            leave-to-class="-translate-y-1 opacity-0"
          >
            <div
              :key="activeCategory.id"
              class="skills-panel-content"
            >
              <h3 class="text-2xl font-semibold tracking-tight">{{ activeCategory.label }}</h3>
              <p class="mt-2 mb-5 max-w-xl text-base leading-relaxed text-muted">{{ activeCategory.description }}</p>

              <div class="skills-grid">
                <SkillCard v-for="skill in activeCategory.skills" :key="skill.name" :skill="skill" />
              </div>
            </div>
          </Transition>
        </div>
      </MotionReveal>
    </div>
  </section>
</template>
