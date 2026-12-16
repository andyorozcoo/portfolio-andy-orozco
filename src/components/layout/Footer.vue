<script setup>
import { useI18n } from '../../i18n'

const { t } = useI18n()
</script>

<template>
  <footer class="site-footer relative z-10">
    <div
      class="section-container text-sm text-muted"
    >
      <p>
        {{ t('footer.credit') }}
        <strong class="font-semibold text-foreground">Andy Orozco Castro</strong>
        · 2026
      </p>
    </div>
  </footer>
</template>
