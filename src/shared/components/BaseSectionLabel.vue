<!--
  BaseSectionLabel: the small mono label above a section title.
  Looks like:  ─── 01 · Selected work ○
  The line and circle are decoration only, so screen readers skip them.
-->
<script setup lang="ts">
defineProps<{
  /** Section number, e.g. "01". Optional. */
  index?: string
  label: string
}>()
</script>

<template>
  <p class="base-section-label">
    <span class="base-section-label__line" aria-hidden="true" />
    <span>{{ index ? `${index} · ${label}` : label }}</span>
    <span class="base-section-label__circle" aria-hidden="true" />
  </p>
</template>

<style scoped>
@layer components {
  .base-section-label {
    display: inline-flex;
    align-items: center;
    gap: var(--space-3);
    color: var(--color-accent);
    font-family: var(--font-mono);
    font-size: var(--text-label);
    font-weight: var(--font-weight-regular);
    line-height: var(--leading-label);
  }

  .base-section-label__line {
    inline-size: var(--space-10);
    border-block-start: var(--line-thin) solid currentcolor;
  }

  .base-section-label__circle {
    inline-size: var(--space-2);
    block-size: var(--space-2);
    border: var(--line-thin) solid currentcolor;
    border-radius: var(--radius-full);
  }
}
</style>
