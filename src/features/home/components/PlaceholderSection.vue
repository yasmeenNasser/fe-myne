<!--
  PlaceholderSection: an empty section shell (label + heading + tall dashed box) so we can test
  scrolling, deep links and the active nav link before the real content exists.
  PLACEHOLDER: each section gets replaced by its real component in its own issue.
-->
<script setup lang="ts">
import { BaseSectionLabel } from '@/shared/components'

defineProps<{
  /** The section id the nav links point at, without "#". */
  id: string
  index: string
  label: string
  heading: string
  /** Optional second heading line, shown muted (as in "Developer learning AI."). */
  subheading?: string
}>()
</script>

<template>
  <section :id="id" class="placeholder-section container" :aria-labelledby="`${id}-heading`">
    <BaseSectionLabel :index="index" :label="label" />
    <h2 :id="`${id}-heading`" class="placeholder-section__heading">
      {{ heading }}
      <span v-if="subheading" class="placeholder-section__subheading">{{ subheading }}</span>
    </h2>
    <div class="placeholder-section__box">
      Placeholder: {{ label }} content comes in its own issue.
    </div>
  </section>
</template>

<style scoped>
.placeholder-section {
  display: grid;
  grid-template-rows: auto auto 1fr;
  gap: var(--space-4);
  min-block-size: 80vh; /* tall enough to scroll through and see the active link change */
  padding-block-start: var(--section-padding-top);
}

.placeholder-section__subheading {
  display: block;
  color: var(--color-text-muted);
}

.placeholder-section__box {
  display: grid;
  place-items: center;
  margin-block-start: var(--space-6);
  padding: var(--space-6);
  border: var(--line-thin) dashed var(--color-border);
  border-radius: var(--radius-card);
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-label);
  text-align: center;
}
</style>
