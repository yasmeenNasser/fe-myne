<!--
  BaseTag: a small, static mono-font label with an outline, e.g. "Vue" or "2026" on a project card.
  Not clickable. For clickable labels use BaseChip.
-->
<script setup lang="ts"></script>

<template>
  <span class="base-tag"><slot /></span>
</template>

<style scoped>
@layer components {
  .base-tag {
    display: inline-flex;
    align-items: center;
    padding-block: var(--space-1);
    padding-inline: var(--space-3);
    border: var(--line-thin) solid var(--color-border);
    border-radius: var(--radius-full);
    color: var(--color-accent);
    font-family: var(--font-mono);
    font-size: var(--text-micro);
    font-weight: var(--font-weight-regular);
    line-height: var(--leading-label);
    white-space: nowrap;
  }
}
</style>
