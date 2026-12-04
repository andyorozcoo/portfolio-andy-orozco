<script setup>
import { nextTick, ref } from 'vue'
import MotionReveal from '../ui/MotionReveal.vue'
import SkillMarquee from '../ui/SkillMarquee.vue'
import { skillCategories } from '../../data/skills'

const activeCategoryId = ref(skillCategories[0].id)
const tabs = ref(null)
const marquee = ref(null)

const syncCategory = async (id) => {
  activeCategoryId.value = id
  await nextTick()
  const button = tabs.value?.querySelector('[aria-current="true"]')
  if (button) revealTab(button)
}

const revealTab = (tab) => {
  const viewport = tabs.value
  const start = tab.offsetLeft
  const end = start + tab.offsetWidth

  if (start < viewport.scrollLeft) viewport.scrollLeft = start
  else if (end > viewport.scrollLeft + viewport.clientWidth) {
    viewport.scrollLeft = end - viewport.clientWidth
  }
}

const selectTab = (tab, id) => {
  marquee.value?.navigate(id)
  revealTab(tab)
}

const handleTabKeydown = (event, id) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return

  const index = skillCategories.findIndex((category) => category.id === id)
  let nextIndex
  if (event.key === 'ArrowRight') nextIndex = (index + 1) % skillCategories.length
  else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + skillCategories.length) % skillCategories.length
  else if (event.key === 'Home') nextIndex = 0
  else if (event.key === 'End') nextIndex = skillCategories.length - 1
  else return
  event.preventDefault()
  const nextId = skillCategories[nextIndex].id
  const tab = tabs.value.children[nextIndex]
  selectTab(tab, nextId)
  tab.focus({ preventScroll: true })
}
</script>

<template>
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

    <MotionReveal class="skills-explorer" :delay-ms="60" :y="12" :scale="1">
      <nav ref="tabs" class="skills-tabs" aria-label="Categorías de habilidades">
        <button
          v-for="category in skillCategories"
          :id="`skills-tab-${category.id}`"
          :key="category.id"
          type="button"
          :aria-current="activeCategoryId === category.id ? 'true' : undefined"
          aria-controls="skills-track"
          class="skill-tab"
          @keydown="handleTabKeydown($event, category.id)"
          @focus="revealTab($event.currentTarget)"
          @click="selectTab($event.currentTarget, category.id)"
        >
          {{ category.label }}
        </button>
      </nav>
      <div class="skills-panel">
        <SkillMarquee ref="marquee" :categories="skillCategories" @category-change="syncCategory" />
      </div>
    </MotionReveal>
  </div>
</template>
