<script setup>
import { useI18n } from '../../i18n'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const { t } = useI18n()

const code = computed(() => `const developer = {
  role: "Backend & Full Stack",
  stack: [
    "Laravel", "ASP.NET Core",
    "Vue.js", "SQL"
  ],
  tools: ["Docker", "Git"],
  focus: "${t('terminal.focus')}",
  openToWork: true
};`)

const typedCode = ref('')
const isComplete = ref(false)
const terminalRef = ref(null)
const isInViewport = ref(true)
let typedIndex = 0
let typingTimer
let restartTimer
let visibilityObserver

const reduceMotion = ref(false)
const pageVisible = ref(!document.hidden)
const playing = computed(() => isInViewport.value && pageVisible.value && !reduceMotion.value)
let motionPreference

const clearTimers = () => {
  window.clearTimeout(typingTimer)
  window.clearTimeout(restartTimer)
}

const typeCode = () => {
  if (!playing.value || document.hidden) {
    clearTimers()
    return
  }

  if (typedIndex >= code.value.length) {
    isComplete.value = true
    restartTimer = window.setTimeout(() => {
      if (!playing.value || document.hidden) {
        return
      }

      typedCode.value = ''
      typedIndex = 0
      isComplete.value = false
      typeCode()
    }, 3200)
    return
  }

  typedCode.value += code.value[typedIndex]
  typedIndex += 1
  typingTimer = window.setTimeout(typeCode, 36)
}

const syncPlayback = () => {
  clearTimers()
  typeCode()
}

const syncVisibility = () => {
  pageVisible.value = !document.hidden
  syncPlayback()
}

const setupVisibilityObserver = () => {
  if (typeof IntersectionObserver === 'undefined' || !terminalRef.value) {
    return
  }

  visibilityObserver = new IntersectionObserver(
    ([entry]) => {
      isInViewport.value = entry.isIntersecting

      syncPlayback()
    },
    {
      rootMargin: '0px',
      threshold: 0.1,
    },
  )

  visibilityObserver.observe(terminalRef.value)
}

const syncMotionPreference = () => {
  clearTimers()
  reduceMotion.value = motionPreference.matches
  if (reduceMotion.value) {
    typedCode.value = code.value
    typedIndex = code.value.length
    isComplete.value = true
  } else {
    typeCode()
  }
}

watch(code, (text) => {
  typedIndex = isComplete.value ? text.length : Math.min(typedIndex, text.length)
  typedCode.value = text.slice(0, typedIndex)
})

onMounted(() => {
  document.addEventListener('visibilitychange', syncVisibility)
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionPreference.addEventListener('change', syncMotionPreference)
  setupVisibilityObserver()
  if (visibilityObserver) isInViewport.value = false
  syncMotionPreference()
})

onBeforeUnmount(() => {
  document.removeEventListener('visibilitychange', syncVisibility)
  motionPreference?.removeEventListener('change', syncMotionPreference)
  clearTimers()
  visibilityObserver?.disconnect()
})
</script>

<template>
  <div ref="terminalRef" class="terminal-panel" :class="{ 'terminal-playing': playing }">
    <div class="terminal-toolbar">
      <div class="flex gap-1.5" aria-hidden="true">
        <span class="size-2 rounded-full bg-[#a9bcd1]/40"></span>
        <span class="size-2 rounded-full bg-[#a9bcd1]/40"></span>
        <span class="size-2 rounded-full bg-[#a9bcd1]/40"></span>
      </div>
      <span class="font-mono text-sm text-muted">developer.js</span>
      <span class="font-mono text-brand-cyan" aria-hidden="true">{ }</span>
    </div>

    <!-- Keep the complete text in the layout while the visible text is typed. -->
    <div class="terminal-content grid grid-cols-1">
      <pre class="terminal-code invisible col-start-1 row-start-1" aria-hidden="true"><code>{{ code }}</code></pre>
      <pre class="terminal-code col-start-1 row-start-1"><code>{{ typedCode }}</code><span
        v-if="!reduceMotion"
        class="ml-0.5 inline-block h-3.5 w-1 translate-y-0.5 animate-pulse bg-brand-cyan align-middle"
        :style="{ animationPlayState: playing ? 'running' : 'paused' }"
        :class="isComplete ? 'opacity-70' : 'opacity-100'"
        aria-hidden="true"
      ></span></pre>
    </div>
  </div>
</template>
