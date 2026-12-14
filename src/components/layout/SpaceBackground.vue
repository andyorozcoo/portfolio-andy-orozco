<template>
  <div
    aria-hidden="true"
    class="obsidian-background pointer-events-none fixed inset-0 -z-10 overflow-hidden"
  ></div>
</template>

<style scoped>
.obsidian-background {
  --metallic-reflection: ellipse 53% 57% at 83% 37%;
  background-color: #090e17;
  background-image:
    radial-gradient(var(--metallic-reflection), #203c59 0%, rgb(32 60 89 / 0.6) 30%, transparent 83%),
    radial-gradient(ellipse 42% 55% at 88% 76%, #141e31 14%, transparent 84%),
    radial-gradient(ellipse 48% 60% at 9% 91%, rgb(20 30 49 / 0.75), transparent 78%);
}

@media (max-width: 1023px) {
  .obsidian-background {
    --metallic-reflection: ellipse 72% 52% at 75% 62%;
  }
}
</style>
