<!--
  ThemePanel: forces one theme on everything inside it by setting data-theme on its own element.
  This is how the page shows dark and light side by side, whatever the page theme is.
-->
<script setup lang="ts">
import type { Theme } from '@/shared/composables/useTheme'

defineProps<{ theme: Theme }>()
</script>

<template>
  <section :data-theme="theme" class="theme-panel" :aria-label="`${theme} theme`">
    <p class="theme-panel__title">{{ theme }} theme</p>
    <slot />
  </section>
</template>

<style scoped>
.theme-panel {
  display: grid;
  gap: var(--space-12);
  padding: var(--space-10);
  border: var(--line-thin) solid var(--color-border);
  border-radius: var(--radius-panel);

  /* Re-apply page colors here, because the panel's theme can differ from <body>'s. */
  background-color: var(--color-bg);
  color: var(--color-text);
}

.theme-panel__title {
  font-family: var(--font-display);
  font-size: var(--text-h3);
  font-weight: var(--font-weight-semibold);
  text-transform: capitalize;
}
</style>
