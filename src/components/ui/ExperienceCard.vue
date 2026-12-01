<script setup>
import { defineAsyncComponent, ref } from 'vue'

const galleryPending = ref(true)
const ImageCarousel = defineAsyncComponent({
  loader: () => import('./ImageCarousel.vue'),
  onError(_error, _retry, fail) {
    galleryPending.value = false
    fail()
  },
})

defineProps({
  experience: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article
    class="experience-entry"
  >
    <div class="experience-summary">
      <div class="flex flex-col gap-4">
        <div class="flex min-w-0 items-start gap-4">
          <div
            class="experience-symbol" aria-hidden="true"
          >
            <svg
              v-if="experience.type === 'education'"
              viewBox="0 0 24 24"
              class="size-5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.5 9.2 12 4.5l8.5 4.7L12 14 3.5 9.2Z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M7 11.3v4.3c2.8 2.2 7.2 2.2 10 0v-4.3M20.5 9.2v5.5" />
            </svg>
            <svg
              v-else-if="experience.type === 'development'"
              viewBox="0 0 24 24"
              class="size-5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="m8 9-4 3 4 3m8-6 4 3-4 3m-2.5-9-3 12" />
            </svg>
            <svg
              v-else
              viewBox="0 0 24 24"
              class="size-5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M8 6V4m8 2V4M5 10h14M6.5 5h11A1.5 1.5 0 0 1 19 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 17.5v-11A1.5 1.5 0 0 1 6.5 5Z" />
              <path stroke-linecap="round" d="M9 14h6" />
            </svg>
          </div>

          <div class="min-w-0">
            <h3 class="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {{ experience.role }}
            </h3>
            <p class="mt-1 text-sm font-medium text-brand-cyan sm:text-base">{{ experience.organization }}</p>
            <p class="mt-1 text-sm text-muted">{{ experience.area }}</p>
          </div>
        </div>

        <span
          class="editorial-meta shrink-0 text-brand-blue"
        >
          {{ experience.period }}
        </span>
      </div>

      <p class="mt-6 text-base leading-relaxed text-muted">{{ experience.description }}</p>

      <div class="mt-4 flex flex-wrap gap-2">
        <span
          v-for="technology in experience.technologies"
          :key="technology"
          class="premium-pill rounded-lg px-2.5 py-1.5 text-sm"
        >
          {{ technology }}
        </span>
      </div>
    </div>

    <div v-if="experience.gallery?.length" class="experience-gallery" :data-scroll-pending="galleryPending ? '' : null">
      <div class="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="editorial-meta text-brand-cyan">Vida universitaria</p>
          <h4 class="mt-2 text-base font-medium text-foreground sm:text-lg">Momentos y actividades</h4>
        </div>
        <p class="text-sm text-muted">Galería de participación y trabajo en equipo</p>
      </div>

      <ImageCarousel :items="experience.gallery" @vue:mounted="galleryPending = false" />
    </div>
  </article>
</template>
