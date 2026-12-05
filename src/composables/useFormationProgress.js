import { onBeforeUnmount, onMounted } from 'vue'

export function useFormationProgress(timeline) {
  let dispose
  onMounted(() => {
    if (!window.IntersectionObserver || !window.ResizeObserver) return
    const list = timeline.value
    const nodes = [...list.querySelectorAll('.formation-node')]
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let tracking = false
    let dirty = true
    let frame = 0
    let start = 0
    let height = 0
    let offsets = []
    let readingLine = 0

    function paint() {
      frame = 0
      const scroll = window.scrollY
      if (dirty) {
        const rect = list.getBoundingClientRect()
        start = scroll + rect.top
        height = rect.height
        readingLine = window.innerHeight * 0.58
        offsets = nodes.map(node => {
          const box = node.getBoundingClientRect()
          return box.top + box.height / 2 - rect.top
        })
        dirty = false
      }
      const reach = scroll + readingLine - start
      const progress = height ? Math.min(1, Math.max(0, reach / height)) : 0
      list.style.setProperty('--formation-progress', progress)
      nodes.forEach((node, index) => node.classList.toggle('is-reached', reach >= offsets[index]))
      list.classList.add('is-tracking')
    }
    function schedule() {
      if (tracking && !frame) frame = requestAnimationFrame(paint)
    }
    function invalidate() {
      dirty = true
      schedule()
    }
    const sizes = new ResizeObserver(invalidate)
    function stop() {
      tracking = false
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', invalidate)
      window.removeEventListener('pageshow', invalidate)
      sizes.disconnect()
      cancelAnimationFrame(frame)
      frame = 0
    }
    function sync() {
      if (motion.matches) list.classList.remove('is-tracking')
      const enabled = visible && !motion.matches
      if (enabled === tracking) return
      if (!enabled) {
        stop()
        return
      }
      tracking = true
      sizes.observe(document.body)
      sizes.observe(list)
      for (const row of list.children) sizes.observe(row)
      window.addEventListener('scroll', schedule, { passive: true })
      window.addEventListener('resize', invalidate)
      window.addEventListener('pageshow', invalidate)
      invalidate()
    }
    const visibility = new IntersectionObserver(entries => {
      visible = entries[entries.length - 1].isIntersecting
      sync()
    })
    visibility.observe(list)
    motion.addEventListener('change', sync)
    dispose = () => {
      visibility.disconnect()
      motion.removeEventListener('change', sync)
      stop()
    }
  })
  onBeforeUnmount(() => dispose?.())
}
