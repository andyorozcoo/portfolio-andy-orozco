<script setup>
defineProps({
  skill: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <div class="skill-entry group">
    <div
      class="skill-symbol" aria-hidden="true"
    >
      <svg
        v-if="skill.icon"
        viewBox="0 0 24 24"
        class="size-6 transition-transform duration-200 motion-safe:group-hover:scale-110"
        :class="skill.colorClass"
        fill="currentColor"
      >
        <path :d="skill.icon.path" />
      </svg>
      <span v-else class="text-base font-bold" :class="skill.colorClass">
        {{ skill.mark }}
      </span>
    </div>
    <span class="min-w-0 break-words text-sm font-medium text-foreground">
      {{ skill.name }}
    </span>
  </div>
</template>
