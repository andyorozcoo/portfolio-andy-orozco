<script setup>
import { computed, defineAsyncComponent, ref } from 'vue'
import MotionReveal from './MotionReveal.vue'

const galleryPending = ref(true)
const ImageCarousel = defineAsyncComponent({
  loader: () => import('./ImageCarousel.vue'),
  onError(_error, _retry, fail) {
    galleryPending.value = false
    fail()
  },
})

const props = defineProps({
  experience: {
    type: Object,
    required: true,
  },
})

const contributions = computed(() => (props.experience.contributions ?? []).map(({ title, description, emphasis }) => {
  const start = emphasis ? description.indexOf(emphasis) : -1
  if (start < 0) return { title, before: description }

  return {
    title,
    before: description.slice(0, start),
    emphasis,
    after: description.slice(start + emphasis.length),
  }
}))
</script>

<template>
  <article class="experience-entry">
    <header class="experience-summary">
      <div>
        <h3 class="experience-organization font-semibold tracking-tight text-foreground">
          {{ experience.organization }}
        </h3>
        <p class="experience-role text-base leading-relaxed text-muted">
          {{ experience.role }} — {{ experience.area }}
        </p>
      </div>
      <span class="editorial-meta experience-period text-brand-blue">{{ experience.period }}</span>
    </header>

    <template v-if="experience.project">
      <div class="experience-project">
        <header class="experience-project-header">
          <span class="editorial-meta block text-brand-cyan">Proyecto</span>
          <div class="experience-project-heading">
            <h4 class="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{{ experience.project }}</h4>
            <span v-if="contributions.length" :id="`${experience.id}-contributions`" class="editorial-meta text-muted">
              Contribuciones técnicas
            </span>
          </div>
        </header>

        <ul
          v-if="contributions.length"
          class="experience-contributions"
          role="list"
          :aria-labelledby="`${experience.id}-contributions`"
        >
          <MotionReveal
            v-for="(contribution, index) in contributions"
            :key="contribution.title"
            as="li"
            :delay="index * 45"
            :y="6"
            :scale="1"
          >
            <p>
              <strong class="font-semibold text-foreground">{{ contribution.title }}.</strong>
              {{ contribution.before }}<em
                v-if="contribution.emphasis"
                class="experience-contribution-emphasis"
              >{{ contribution.emphasis }}</em>{{ contribution.after }}
            </p>
          </MotionReveal>
        </ul>
      </div>

      <MotionReveal v-if="experience.stack?.length" as="footer" class="experience-stack" :delay="90" :y="6" :scale="1">
        <p class="editorial-meta font-semibold text-foreground">Stack</p>
        <dl class="experience-stack-groups">
          <div v-for="group in experience.stack" :key="group.label">
            <dt class="editorial-meta text-brand-blue">{{ group.label }}</dt>
            <dd class="mt-1.5">
              <ul class="flex flex-wrap gap-1.5" role="list">
                <li v-for="item in group.items" :key="item" class="premium-pill rounded-lg px-2 py-1 text-sm">
                  {{ item }}
                </li>
              </ul>
            </dd>
          </div>
        </dl>
      </MotionReveal>
    </template>

    <div v-else class="experience-complement">
      <div class="experience-complement-description text-base leading-relaxed text-muted">
        <p v-for="paragraph in experience.paragraphs" :key="paragraph">{{ paragraph }}</p>
      </div>
      <div
        v-if="experience.gallery?.length"
        class="experience-gallery"
        :data-scroll-pending="galleryPending ? '' : null"
      >
        <ImageCarousel :items="experience.gallery" @vue:mounted="galleryPending = false" />
      </div>
    </div>
  </article>
</template>
