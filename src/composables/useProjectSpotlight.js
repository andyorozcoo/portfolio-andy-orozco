import { onBeforeUnmount, onMounted } from 'vue'

export function useProjectSpotlight() {
  let spotlightMedia
  let spotlightFrame = null
  let pointerX = 0
  let pointerY = 0

  function moveSpotlight(event) {
    if (!spotlightMedia?.matches || event.pointerType === 'touch') return
    pointerX = event.clientX
    pointerY = event.clientY
    if (spotlightFrame !== null) return
    const card = event.currentTarget
    spotlightFrame = requestAnimationFrame(() => {
      spotlightFrame = null
      const bounds = card.getBoundingClientRect()
      const light = card.querySelector('.project-spotlight')
      light.style.setProperty('--spot-x', `${Math.round(pointerX - bounds.left)}px`)
      light.style.setProperty('--spot-y', `${Math.round(pointerY - bounds.top)}px`)
    })
  }

  function cancelSpotlight() {
    if (spotlightFrame !== null) cancelAnimationFrame(spotlightFrame)
    spotlightFrame = null
  }

  onMounted(() => {
    spotlightMedia = window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)')
  })
  onBeforeUnmount(cancelSpotlight)

  return { moveSpotlight, cancelSpotlight }
}
