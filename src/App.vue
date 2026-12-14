<script setup>
import { ref } from 'vue'
import { RouterView } from 'vue-router'
import Footer from './components/layout/Footer.vue'
import Navbar from './components/layout/Navbar.vue'
import SpaceBackground from './components/layout/SpaceBackground.vue'
import { useI18n } from './i18n'

const { t } = useI18n()
const mainContent = ref(null)

const skipToContent = () => {
  mainContent.value?.focus({ preventScroll: true })
  mainContent.value?.scrollIntoView({ behavior: 'instant', block: 'start' })
}
</script>

<template>
  <div
    class="relative isolate flex min-h-screen flex-col bg-portfolio text-foreground"
    :class="$route.name === 'project-case-study' ? 'overflow-x-clip' : 'overflow-x-hidden'"
  >
    <a href="#contenido" class="skip-link" @click.prevent="skipToContent">{{ t('accessibility.skipToContent') }}</a>
    <SpaceBackground />

    <Navbar />

    <main id="contenido" ref="mainContent" tabindex="-1" class="relative z-10 flex-1">
      <RouterView />
    </main>

    <Footer />
  </div>
</template>
