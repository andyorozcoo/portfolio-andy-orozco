<script setup>
import { computed, ref, useId, watchPostEffect } from 'vue'
import { siMysql, siReact } from 'simple-icons'
import { useI18n } from '../../i18n'
import MotionReveal from './MotionReveal.vue'

const props = defineProps({
  diagram: { type: Object, required: true },
  compact: Boolean,
})
const { t } = useI18n()
const surface = ref(null)
const paths = ref([])
const markerId = useId()
const logoBase = `${import.meta.env.BASE_URL}images/skills/`
const localLogos = {
  'Vue 3': 'vuejs.svg',
  'Inertia.js': 'inertiajs.svg',
  Laravel: 'laravel.svg',
  PHP: 'php.svg',
  Flutter: 'flutter.svg',
  'SQL Server': 'sqlserver.svg',
}
const brandIcons = { MySQL: siMysql, React: siReact }
const nodeIcons = {
  web: 'M3 4h18v14H3z M3 8h18 M8 21h8 M12 18v3',
  adapter: 'M3 8h16m-4-4 4 4-4 4 M21 16H5m4-4-4 4 4 4',
  backend: 'M4 3h16v7H4z M4 14h16v7H4z M8 6.5h.01 M8 17.5h.01 M12 6.5h5 M12 17.5h5',
  data: 'M20 5c0 1.7-3.6 3-8 3S4 6.7 4 5s3.6-3 8-3 8 1.3 8 3Z M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  mobile: 'M7 2h10v20H7z M11 18h2',
  api: 'm7 7-5 5 5 5m10-10 5 5-5 5m-4-13-2 16',
  gateway: 'M3 12h6m6 0h6m-6 0 4-6m-4 6 4 6 M9 9h6v6H9z',
  service: 'm12 2 9 5v10l-9 5-9-5V7z M3 7l9 5 9-5m-9 5v10',
  model: 'M5 12h4m6 0h4M12 9V5m0 14v-4M9 9h6v6H9z M10 3h4v2h-4z M10 19h4v2h-4z M3 10h2v4H3z M19 10h2v4h-2z',
}

const labels = computed(() => new Map(props.diagram.nodes.map(({ id, label, technology, detail }) => {
  const description = detail ? t(detail) : technology
  return [id, description ? `${t(label)} (${description})` : t(label)]
})))
const levels = computed(() => {
  const { nodes, connections } = props.diagram
  const layers = []
  const placed = new Set()
  let remaining = nodes.map((node) => {
    const brand = node.technology ?? node.label
    return { ...node, logo: localLogos[brand], brandIcon: brandIcons[brand] }
  })

  while (remaining.length) {
    const ready = remaining.filter(({ id }) => connections.every(({ from, to }) => to !== id || placed.has(from)))
    if (!ready.length) return [...layers, remaining]
    layers.push(ready)
    ready.forEach(({ id }) => placed.add(id))
    remaining = remaining.filter(({ id }) => !placed.has(id))
  }
  return layers
})

watchPostEffect((onCleanup) => {
  const element = surface.value
  if (!element) return

  const connections = props.diagram.connections
  const nodes = [...element.querySelectorAll('[data-node]')]
  let frame = null

  function measure() {
    frame = null
    const origin = element.getBoundingClientRect()
    const horizontal = getComputedStyle(element).gridAutoFlow === 'column'
    const bounds = new Map(nodes.map((node) => [node.dataset.node, node.getBoundingClientRect()]))
    paths.value = connections.flatMap(({ from, to }) => {
      const source = bounds.get(from)
      const target = bounds.get(to)
      if (!source || !target) return []
      const startX = (horizontal ? source.right : source.left + source.width / 2) - origin.left
      const startY = (horizontal ? source.top + source.height / 2 : source.bottom) - origin.top
      const endX = (horizontal ? target.left - 3 : target.left + target.width / 2) - origin.left
      const endY = (horizontal ? target.top + target.height / 2 : target.top - 3) - origin.top
      const midX = (startX + endX) / 2
      const midY = (startY + endY) / 2
      const curve = horizontal
        ? `${midX} ${startY}, ${midX} ${endY}`
        : `${startX} ${midY}, ${endX} ${midY}`
      return [{ id: `${from}-${to}`, path: `M ${startX} ${startY} C ${curve}, ${endX} ${endY}` }]
    })
  }

  function schedule() {
    if (frame === null) frame = requestAnimationFrame(measure)
  }

  const observer = new ResizeObserver(schedule)
  observer.observe(element)
  nodes.forEach((node) => observer.observe(node))
  schedule()
  onCleanup(() => {
    observer.disconnect()
    if (frame !== null) cancelAnimationFrame(frame)
  })
})
</script>

<template>
  <div class="architecture-diagram" :class="{ 'architecture-diagram--compact': compact }" :aria-hidden="compact || undefined">
    <div ref="surface" class="diagram-flow" aria-hidden="true">
      <svg class="diagram-connections" focusable="false">
        <defs>
          <marker :id="markerId" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M1 1l6 3-6 3" fill="none" stroke="currentColor" stroke-width="1.3" />
          </marker>
        </defs>
        <path v-for="edge in paths" :key="edge.id" :d="edge.path" :marker-end="`url(#${markerId})`" />
      </svg>
      <div v-for="(level, index) in levels" :key="level[0].id" class="diagram-level">
        <div v-for="node in level" :key="node.id" class="diagram-node" :data-node="node.id" :data-kind="node.kind">
          <MotionReveal class="diagram-node-copy" :delay-ms="index * 95" :y="10" :start-opacity="0.55">
            <img v-if="node.logo" :src="logoBase + node.logo" alt="" width="24" height="24" loading="lazy" decoding="async" />
            <svg v-else-if="node.brandIcon" class="diagram-brand" viewBox="0 0 24 24" width="24" height="24" focusable="false">
              <path :d="node.brandIcon.path" :fill="'#' + node.brandIcon.hex" />
            </svg>
            <svg v-else viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" focusable="false">
              <path :d="nodeIcons[node.kind]" />
            </svg>
            <span>{{ t(node.label) }}</span>
            <small v-if="!compact && node.detail">{{ t(node.detail) }}</small>
            <small v-else-if="!compact">{{ node.technology ? node.technology + ' · ' : '' }}{{ t('projects.diagram.kind.' + node.kind) }}</small>
          </MotionReveal>
        </div>
      </div>
    </div>
    <ul v-if="!compact" class="sr-only" role="list">
      <li v-for="{ from, to } in diagram.connections" :key="`${from}-${to}`">
        {{ t('projects.caseStudy.connection', { from: labels.get(from), to: labels.get(to) }) }}
      </li>
    </ul>
    <dl v-if="!compact && diagram.notes?.length" class="diagram-notes">
      <div v-for="note in diagram.notes" :key="note.title">
        <dt>{{ t(note.title) }}</dt>
        <dd>{{ t(note.description) }}</dd>
      </div>
    </dl>
  </div>
</template>

<style scoped>
.architecture-diagram { container-type: inline-size; }

.diagram-flow {
  position: relative;
  display: grid;
  gap: clamp(1.65rem, 4vw, 3.5rem);
  padding: clamp(0.65rem, 2.5vw, 2.25rem);
}

.diagram-level {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: clamp(0.55rem, 1.5vw, 0.9rem);
}

.diagram-node {
  position: relative;
  flex: 1 1 6.75rem;
  max-inline-size: 14rem;
  min-inline-size: 0;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-control);
  background: var(--color-space);
  color: var(--color-foreground);
  overflow-wrap: anywhere;
}

.diagram-node-copy {
  display: grid;
  align-content: start;
  gap: 0.35rem;
  padding: clamp(0.55rem, 1.7vw, 1rem);
  font-weight: 650;
  font-size: clamp(0.83rem, 1.7vw, 1.05rem);
  line-height: 1.3;
}

.diagram-node-copy :is(svg, img) { color: var(--color-brand-blue); margin-block-end: 0.1rem; }
.diagram-node-copy img { object-fit: contain; }
.diagram-node:is([data-kind="api"], [data-kind="gateway"], [data-kind="service"]) svg { color: var(--color-brand-violet); }
.diagram-node-copy small { color: var(--color-muted); font: 0.68rem / 1.35 var(--font-mono); }
.diagram-node[data-kind="gateway"] { border-color: color-mix(in srgb, var(--color-brand-violet) 65%, var(--color-line)); }
.architecture-diagram--compact .diagram-flow { padding-inline: 0; }
.architecture-diagram--compact .diagram-node-copy { font-size: 0.85rem; }

.diagram-connections {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: var(--color-brand-violet);
}

.diagram-connections > path { fill: none; stroke: currentColor; stroke-width: 1.6; opacity: 0.9; }

.diagram-notes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
  gap: 0.9rem 1.4rem;
  padding: 0.5rem clamp(0.65rem, 2.5vw, 2.25rem) 1rem;
}

.diagram-notes dt { color: var(--color-brand-blue); font: 0.75rem / 1.4 var(--font-mono); }
.diagram-notes dd { color: var(--color-muted); font-size: 0.875rem; }

@container (min-width: 30rem) {
  .diagram-flow {
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
  }
  .diagram-level { flex-direction: column; flex-wrap: nowrap; align-items: stretch; }
  .diagram-node { flex: none; inline-size: 100%; margin-inline: auto; }
}
</style>
