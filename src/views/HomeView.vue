<script setup>
import { useI18n } from '../i18n'
import { defineAsyncComponent, reactive, shallowRef } from 'vue'
import { useFormationProgress } from '../composables/useFormationProgress'
import HeroSection from '../components/sections/HeroSection.vue'
import ProjectsSection from '../components/sections/ProjectsSection.vue'
import MotionReveal from '../components/ui/MotionReveal.vue'

const { t } = useI18n()

const pendingSections = reactive(new Set(['experiencia', 'habilidades', 'contacto']))

const loadSection = (id, loader) => defineAsyncComponent({
  loader,
  onError(_error, _retry, fail) {
    pendingSections.delete(id)
    fail()
  },
})

const ExperienceSection = loadSection('experiencia', () => import('../components/sections/ExperienceSection.vue'))
const SkillsSection = loadSection('habilidades', () => import('../components/sections/SkillsSection.vue'))
const ContactSection = loadSection('contacto', () => import('../components/sections/ContactSection.vue'))

const FormationEvidenceDialog = defineAsyncComponent(() => import('../components/ui/FormationEvidenceDialog.vue'))
const formationInstitution = 'Universidad Nacional de Costa Rica'

const aboutCards = [
  {
    id: 'bachillerato-sistemas',
    icon: 'm2 9 10-5 10 5-10 5z M6 11v5q6 5 12 0v-5 M22 9v7',
    title: 'formation.bachillerato.title',
    year: '2026',
    description: 'formation.bachillerato.description',
  },
  {
    id: 'diplomado-programacion',
    icon: 'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h4',
    title: 'formation.diplomado.title',
    year: '2025',
    description: 'formation.diplomado.description',
    evidence: {
      file: 'diplomado-programacion-2025.webp',
      label: 'formation.viewDiploma',
      width: 1265,
      height: 946,
      alt: 'formation.diplomado.alt',
    },
  },
  {
    id: 'merito-estudiantil',
    icon: 'M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0z M9 12l-2 9 5-3 5 3-2-9',
    title: 'formation.merito.title',
    year: '2024',
    description: 'formation.merito.description',
    evidence: {
      file: 'merito-estudiantil-2024.webp',
      label: 'formation.viewCertificate',
      width: 1268,
      height: 999,
      alt: 'formation.merito.alt',
    },
  },
]

const activeEvidence = shallowRef(null)
const timeline = shallowRef(null)
useFormationProgress(timeline)

const openEvidence = (event, card) => {
  activeEvidence.value = { title: card.title, image: card.evidence, trigger: event.currentTarget }
}
</script>

<template>
  <div>
    <HeroSection />

    <section
      id="experiencia"
      class="section-shell editorial-section"
      tabindex="-1"
      :aria-label="t('navigation.experience')"
      :data-scroll-pending="pendingSections.has('experiencia') ? '' : null"
    >
      <ExperienceSection @vue:mounted="pendingSections.delete('experiencia')" />
    </section>

    <section id="proyecto" tabindex="-1" aria-labelledby="projects-heading" class="section-shell editorial-section">
      <ProjectsSection />
    </section>

    <section
      id="habilidades"
      class="section-shell editorial-section skills-section"
      tabindex="-1"
      :aria-label="t('navigation.skills')"
      :data-scroll-pending="pendingSections.has('habilidades') ? '' : null"
    >
      <SkillsSection @vue:mounted="pendingSections.delete('habilidades')" />
    </section>

    <section id="sobre-mi" tabindex="-1" aria-labelledby="about-heading" class="section-shell editorial-section">
      <div class="section-container formation-layout">
        <MotionReveal as="header" class="section-heading" :y="16" :scale="1">
          <p class="section-eyebrow">{{ t('navigation.about') }}</p>
          <h2 id="about-heading" class="mt-3 font-semibold">{{ t('formation.heading') }}</h2>
          <p class="mt-3 text-muted">{{ t('formation.description') }}</p>
          <div class="formation-intro">
            <p>{{ t('formation.profile') }}</p>
            <p>{{ t('formation.practice') }}</p>
          </div>
        </MotionReveal>
        <ol ref="timeline" class="formation-list" role="list">
          <li v-for="(card, index) in aboutCards" :key="card.id" class="formation-milestone">
            <div class="formation-node" aria-hidden="true"></div>
            <time class="formation-year" :datetime="card.year">
              <svg aria-hidden="true" viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
                <path :d="card.icon" />
              </svg>
              {{ card.year }}
            </time>
            <MotionReveal as="article" class="formation-entry" :x="index % 2 === 0 ? -28 : 28" :y="0">
              <h3 :id="'formation-title-' + card.id" class="text-xl font-semibold tracking-tight">{{ t(card.title) }}</h3>
              <p class="mt-1 text-sm text-muted">{{ formationInstitution }}</p>
              <p class="mt-2.5 text-base leading-relaxed text-muted">{{ t(card.description) }}</p>
              <button
                v-if="card.evidence"
                type="button"
                class="premium-button-secondary formation-evidence"
                aria-haspopup="dialog"
                :aria-describedby="'formation-title-' + card.id"
                @click="openEvidence($event, card)"
              >
                {{ t(card.evidence.label) }}
                <span aria-hidden="true">↗</span>
              </button>
            </MotionReveal>
          </li>
        </ol>
      </div>

      <FormationEvidenceDialog
        v-if="activeEvidence"
        v-bind="activeEvidence"
        @close="activeEvidence = null"
      />
    </section>

    <section
      id="contacto"
      class="section-shell editorial-section"
      tabindex="-1"
      :aria-label="t('navigation.contact')"
      :data-scroll-pending="pendingSections.has('contacto') ? '' : null"
    >
      <ContactSection @vue:mounted="pendingSections.delete('contacto')" />
    </section>
  </div>
</template>
