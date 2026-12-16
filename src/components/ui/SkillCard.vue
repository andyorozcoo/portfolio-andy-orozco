<script setup>
import { useI18n } from '../../i18n'

const { t } = useI18n()
const logoDirectory = `${import.meta.env.BASE_URL}images/skills/`

defineProps({
  skill: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <li
    class="skill-entry"
    :class="{
      'skill-entry--text': !skill.textStyle && !skill.logo && !skill.icon && !skill.symbol,
      'skill-entry--label': skill.textStyle,
    }"
  >
    <img
      v-if="skill.logo"
      :src="logoDirectory + skill.logo"
      class="skill-symbol"
      :class="{ 'skill-symbol--wide': skill.wideLogo }"
      alt=""
      width="48"
      height="48"
      loading="lazy"
      decoding="async"
    />
    <svg
      v-else-if="skill.icon || skill.symbol"
      class="skill-symbol"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      :class="{ 'skill-symbol--outline': skill.outlineIcon }"
    >
      <path
        v-if="skill.icon"
        :d="skill.icon.path"
        :fill="skill.lightIcon ? '#FFFFFF' : `#${skill.icon.hex}`"
      />
      <path
        v-else
        :d="skill.symbol"
        class="skill-concept"
        fill="none"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
    <span class="skill-name" :class="{ 'skill-name--dotnet': skill.textStyle === 'dotnet' }">{{ t(skill.name) }}</span>
  </li>
</template>
