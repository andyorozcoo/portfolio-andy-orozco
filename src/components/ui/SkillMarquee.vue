<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import SkillCard from './SkillCard.vue'
import { useI18n } from '../../i18n'

const { t } = useI18n()

const props = defineProps({ categories: { type: Array, required: true } })
const emit = defineEmits(['category-change'])
const skills = computed(() => props.categories.flatMap(category => category.skills))
const viewport = ref(null)
const track = ref(null)
const paused = ref(false)
const hovered = ref(false)
const focused = ref(false)
const interactionResumed = ref(false)
const inView = ref(false)
const pageVisible = ref(!document.hidden)
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
const reduced = ref(motionQuery.matches)
const supported = typeof Element !== 'undefined' && 'animate' in Element.prototype &&
  'ResizeObserver' in window && 'IntersectionObserver' in window
const animated = computed(() => supported && !reduced.value)
const trackLabel = computed(() => {
  if (!animated.value) return 'skills.marquee.ordered'
  return paused.value ? 'skills.marquee.resume' : 'skills.marquee.pause'
})
const speed = 50
let loop
let navigation
let navigationStart = 0
let navigationEnd = 0
let distance = 0
let boundaries = []
let timer
let resizeObserver
let visibilityObserver
let activeCategory
let disposed = false
let measurementFrame = 0
let measuredMode

const running = computed(() => animated.value && inView.value && pageVisible.value &&
  !paused.value && (interactionResumed.value || (!hovered.value && !focused.value)))

function togglePlayback() {
  if (!animated.value) return
  paused.value = !paused.value
  interactionResumed.value = !paused.value
}

function onPlaybackKeydown(event) {
  if ((event.key !== 'Enter' && event.key !== ' ') || !animated.value) return
  event.preventDefault()
  if (!event.repeat) togglePlayback()
}

function position() {
  if (navigation) {
    const progress = navigation.effect.getComputedTiming().progress ?? 0
    return navigationStart + (navigationEnd - navigationStart) * progress
  }
  if (!animated.value) return viewport.value.scrollLeft
  return ((Number(loop?.currentTime) || 0) * speed / 1000) % (distance || 1)
}

function syncCategory() {
  if (!boundaries.length) return
  const offset = position() % distance
  const current = boundaries.findLast(boundary => boundary.offset <= offset + 0.5) ?? boundaries[0]
  if (current.id !== activeCategory) {
    activeCategory = current.id
    emit('category-change', current.id)
  }
}

function scheduleCategory() {
  window.clearTimeout(timer)
  syncCategory()
  if (navigation) {
    timer = window.setTimeout(scheduleCategory, 80)
  } else if (running.value && distance) {
    const offset = position()
    const next = boundaries.find(boundary => boundary.offset > offset + 0.5)?.offset ?? distance
    timer = window.setTimeout(scheduleCategory, Math.max(20, (next - offset) / speed * 1000 + 10))
  }
}

function finishNavigation() {
  if (!navigation) return
  const destination = navigationEnd % distance
  navigation.cancel()
  navigation = undefined
  loop.currentTime = destination / speed * 1000
}

function syncPlayback() {
  if (!pageVisible.value || !inView.value) finishNavigation()
  if (loop) {
    if (running.value && !navigation) loop.play()
    else loop.pause()
  }
  scheduleCategory()
}
watch([running, inView, pageVisible], syncPlayback)

function measure() {
  if (disposed) return
  const sequence = track.value.querySelector('ul')
  const nextDistance = sequence.getBoundingClientRect().width
  const entries = sequence.children
  let index = 0
  const nextBoundaries = props.categories.map(category => {
    const offset = entries[index].offsetLeft - entries[0].offsetLeft
    index += category.skills.length
    return { id: category.id, offset }
  })
  const unchanged = nextDistance === distance && measuredMode === animated.value &&
    nextBoundaries.every((boundary, i) => boundary.id === boundaries[i]?.id && boundary.offset === boundaries[i]?.offset)
  if (unchanged) return
  const fraction = distance ? position() % distance / distance : 0
  finishNavigation()
  loop?.cancel()
  loop = undefined
  distance = nextDistance
  boundaries = nextBoundaries
  measuredMode = animated.value
  if (animated.value && distance) {
    viewport.value.scrollLeft = 0
    loop = track.value.animate(
      [{ transform: 'translateX(0)' }, { transform: 'translateX(' + -distance + 'px)' }],
      { duration: distance / speed * 1000, iterations: Infinity, easing: 'linear' },
    )
    loop.pause()
    loop.currentTime = fraction * distance / speed * 1000
  }
  syncPlayback()
}

function queueMeasurement() {
  if (disposed || measurementFrame) return
  measurementFrame = window.requestAnimationFrame(() => {
    measurementFrame = 0
    measure()
  })
}

function navigate(id) {
  const boundary = boundaries.find(item => item.id === id)
  if (!boundary || !distance) return
  const start = position() % distance
  finishNavigation()
  if (!animated.value) {
    viewport.value.scrollTo({ left: boundary.offset, behavior: 'instant' })
    syncCategory()
    return
  }
  loop.pause()
  navigationStart = start
  navigationEnd = boundary.offset < start - 0.5 ? boundary.offset + distance : boundary.offset
  navigation = track.value.animate(
    [{ transform: 'translateX(' + -navigationStart + 'px)' },
      { transform: 'translateX(' + -navigationEnd + 'px)' }],
    { duration: 650, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' },
  )
  navigation.onfinish = () => {
    finishNavigation()
    syncPlayback()
  }
  scheduleCategory()
}
defineExpose({ navigate })

function updateVisibility() {
  pageVisible.value = !document.hidden
}
function updateMotion() {
  reduced.value = motionQuery.matches
}
watch(animated, async () => {
  await nextTick()
  queueMeasurement()
})

onMounted(() => {
  if ('ResizeObserver' in window) {
    resizeObserver = new ResizeObserver(queueMeasurement)
    resizeObserver.observe(viewport.value)
    resizeObserver.observe(track.value.querySelector('ul'))
  } else {
    queueMeasurement()
  }
  if ('IntersectionObserver' in window) {
    visibilityObserver = new IntersectionObserver(([entry]) => { inView.value = entry.isIntersecting })
    visibilityObserver.observe(viewport.value)
  }
  motionQuery.addEventListener('change', updateMotion)
  document.addEventListener('visibilitychange', updateVisibility)
})

onBeforeUnmount(() => {
  disposed = true
  window.cancelAnimationFrame(measurementFrame)
  window.clearTimeout(timer)
  navigation?.cancel()
  loop?.cancel()
  resizeObserver?.disconnect()
  visibilityObserver?.disconnect()
  motionQuery.removeEventListener('change', updateMotion)
  document.removeEventListener('visibilitychange', updateVisibility)
})
</script>

<template>
  <div class="skill-marquee" :class="{ 'is-static': !animated }">
    <div id="skills-track" ref="viewport" class="skill-window" tabindex="0"
      @pointerenter="hovered = $event.pointerType !== 'touch'; interactionResumed = false" @pointerleave="hovered = false"
      @focusin="focused = true; interactionResumed = false" @focusout="focused = $event.currentTarget.contains($event.relatedTarget)"
      @click="togglePlayback" @keydown="onPlaybackKeydown"
      role="region"
      :aria-label="t(trackLabel)"
      :aria-keyshortcuts="animated ? 'Enter Space' : undefined"
      @scroll.passive="syncCategory">
      <div ref="track" class="skill-track" :style="{ '--skill-count': skills.length }">
        <ul v-for="copy in animated ? 3 : 1" :key="copy" class="skill-sequence" role="list"
          :aria-hidden="copy > 1 ? 'true' : undefined" :inert="copy > 1">
          <SkillCard v-for="skill in skills" :key="skill.name" :skill="skill" />
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.skill-window {
  overflow: hidden;
  --edge: min(8%, 3rem);
  mask-image: linear-gradient(to right, transparent, black var(--edge), black calc(100% - var(--edge)), transparent);
}
.skill-window:focus-visible { outline: 2px solid var(--color-brand-blue); outline-offset: 3px; }
.skill-track { display: flex; position: relative; }
.skill-sequence {
  --spacing: clamp(0.625rem, 2vw, 1.25rem);
  display: grid;
  grid-template-columns: repeat(var(--skill-count), minmax(0, 1fr));
  flex: none;
  width: max(100%, calc(var(--skill-count) * (clamp(5.25rem, 9vw, 7.5rem) + var(--spacing))));
  gap: var(--spacing);
  padding: 0.25rem calc(var(--spacing) / 2);
}
.is-static .skill-window { overflow-x: auto; mask-image: none; }
.is-static .skill-sequence {
  padding-inline-end: calc(100% - clamp(5.25rem, 9vw, 7.5rem));
  box-sizing: content-box;
}
</style>
