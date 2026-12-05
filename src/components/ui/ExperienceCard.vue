<script setup>
import { useI18n } from '../../i18n'
import { computed, defineAsyncComponent, ref } from 'vue'
import MotionReveal from './MotionReveal.vue'

const { t } = useI18n()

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

const contributions = computed(() => (props.experience.contributions ?? []).map(({ title, description: descriptionKey, emphasis: emphasisKey }) => {
  const description = t(descriptionKey)
  const emphasis = emphasisKey ? t(emphasisKey) : undefined
  const start = emphasis ? description.indexOf(emphasis) : -1
  if (start < 0) return { id: title, title: t(title), before: description }

  return {
    id: title,
    title: t(title),
    before: description.slice(0, start),
    emphasis,
    after: description.slice(start + emphasis.length),
  }
}))
</script>

<template>
  <article class="experience-entry">
    <MotionReveal as="header" class="experience-summary" :x="-24" :y="0">
      <div>
        <h3 class="experience-organization font-semibold tracking-tight text-foreground">
          {{ experience.organization }}
        </h3>
        <p class="experience-role text-base leading-relaxed text-muted">
          {{ t(experience.role) }} — {{ t(experience.area) }}
        </p>
      </div>
      <span class="editorial-meta experience-period text-brand-blue">{{ t(experience.period) }}</span>
    </MotionReveal>

    <template v-if="experience.project">
      <div class="experience-project">
        <MotionReveal as="header" class="experience-project-header" :delay-ms="90">
          <span class="editorial-meta block text-brand-cyan">{{ t('experience.project') }}</span>
          <div class="experience-project-heading">
            <h4 class="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{{ experience.project }}</h4>
            <span v-if="contributions.length" :id="`${experience.id}-contributions`" class="editorial-meta text-muted">
              {{ t('experience.contributionsHeading') }}
            </span>
          </div>
        </MotionReveal>

        <ul
          v-if="contributions.length"
          class="experience-contributions"
          role="list"
          :aria-labelledby="`${experience.id}-contributions`"
        >
          <MotionReveal
            v-for="(contribution, index) in contributions"
            :key="contribution.id"
            as="li"
            :delay-ms="index * 90"
            :y="18"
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

      <MotionReveal v-if="experience.stack?.length" as="footer" class="experience-stack" :delay-ms="100" :y="18">
        <p class="editorial-meta font-semibold text-foreground">Stack</p>
        <dl class="experience-stack-groups">
          <div v-for="group in experience.stack" :key="group.label">
            <dt class="editorial-meta text-brand-blue">{{ t(group.label) }}</dt>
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
        <MotionReveal v-for="(paragraph, index) in experience.paragraphs" :key="paragraph" as="p" :delay-ms="index * 95" :y="18">
          {{ t(paragraph) }}
        </MotionReveal>
      </div>
      <MotionReveal
        :x="28" :y="0" :delay-ms="100"
        v-if="experience.gallery?.length"
        class="experience-gallery"
        :data-scroll-pending="galleryPending ? '' : null"
      >
        <ImageCarousel :items="experience.gallery" @vue:mounted="galleryPending = false" />
      </MotionReveal>
    </div>
  </article>
</template>
