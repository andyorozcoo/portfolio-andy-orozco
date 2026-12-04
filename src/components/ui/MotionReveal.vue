<script>
const pending = new Set()
let observer

function stopObserving(element) {
  if (!pending.delete(element)) return
  observer.unobserve(element)
  if (!pending.size) {
    observer.disconnect()
    observer = undefined
  }
}

function observeEntry(element) {
  if (!('IntersectionObserver' in window)) return
  observer ??= new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || !pending.has(entry.target)) continue
      stopObserving(entry.target)
      if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches &&
          !entry.target.matches(':focus-within')) {
        entry.target.classList.add('motion-entering')
      }
    }
  })
  pending.add(element)
  observer.observe(element)
}
</script>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

defineProps({
  as: { type: String, default: 'div' },
  delayMs: { type: Number, default: 0 },
  x: { type: Number, default: 0 },
  y: { type: Number, default: 22 },
  scale: { type: Number, default: 1 },
  startOpacity: { type: Number, default: 0.15 },
})

const element = ref(null)
const finish = () => element.value?.classList.remove('motion-entering')
onMounted(() => observeEntry(element.value))
onBeforeUnmount(() => stopObserving(element.value))
</script>

<template>
  <component
    :is="as" ref="element"
    :style="{ '--entry-delay': `${delayMs}ms`, '--entry-x': `${x}px`, '--entry-y': `${y}px`, '--entry-scale': scale, '--entry-opacity': startOpacity }"
    @animationend.self="finish" @animationcancel.self="finish" @focusin="finish"
  >
    <slot />
  </component>
</template>
