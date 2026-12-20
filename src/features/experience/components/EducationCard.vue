<!--
  EducationCard: the bordered card in the Experience section's right column.
  Rendered by ExperienceSection. One entry per qualification, separated by a divider.
-->
<script setup lang="ts">
import type { Education } from '../types'
import { formatRange } from '../utils/dates'

defineProps<{
  /** Newest first. */
  education: Education[]
}>()
</script>

<template>
  <ul role="list" class="education-card">
    <li v-for="entry in education" :key="entry.id" class="education-card__entry">
      <p class="education-card__dates">{{ formatRange(entry.start, entry.end) }}</p>
      <h4 class="education-card__qualification">{{ entry.qualification }}</h4>
      <p v-if="entry.fyp" class="education-card__fyp">FYP: {{ entry.fyp }}</p>
    </li>
  </ul>
</template>

<style scoped>
.education-card {
  padding-inline: var(--card-padding);
  border: var(--line-thin) solid var(--color-border);
  border-radius: var(--radius-card);
  background-color: var(--color-surface-card);
}

.education-card__entry {
  display: grid;
  gap: var(--space-1);
  padding-block: var(--card-padding);
}

/* The divider between entries. */
.education-card__entry + .education-card__entry {
  border-block-start: var(--line-thin) solid var(--color-divider);
}

.education-card__dates {
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-micro);
  line-height: var(--leading-label);
}

.education-card__qualification {
  font-size: var(--text-body-lg);
  line-height: var(--leading-h3);
}

.education-card__fyp {
  margin-block-start: var(--space-1);
  color: var(--color-text-muted);
  font-size: var(--text-body-sm);
}
</style>
