<!--
  StatsStrip: the band of four quick facts right under the hero. Rendered by HomeView.
  Not a nav section, so it has no id. All text comes from statsContent.ts.
-->
<script setup lang="ts">
import { HOME_STATS } from '../statsContent'
</script>

<template>
  <div class="stats">
    <!--
      A <dl> (description list) keeps each number tied to its meaning for screen readers.
      <dt> is the value and <dd> the label, so it's read "4 yrs, in tech, since 2022":
      the same order you see on screen, with no CSS reordering.
      Each pair is wrapped in a <div> (allowed inside <dl>) so it can have its own left border.
    -->
    <dl class="stats__list container">
      <div v-for="stat in HOME_STATS" :key="stat.value" class="stats__item">
        <dt class="stats__value" :class="{ 'text-aurora': stat.highlight }">{{ stat.value }}</dt>
        <dd class="stats__label">{{ stat.label }}</dd>
      </div>
    </dl>
  </div>
</template>

<style scoped>
/* Full-width band: the divider lines run edge to edge, the content stays in the page column. */
.stats {
  border-block: var(--line-thin) solid var(--color-divider);
  padding-block: var(--space-6);
}

/* Mobile and tablet: 2 × 2. */
.stats__list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-6) var(--space-4);
}

.stats__item {
  display: grid;
  align-content: start;
  gap: var(--space-1);
  padding-inline-start: var(--space-4);
  border-inline-start: var(--line-thin) solid var(--color-border);

  /*
   * Makes each stat a "size container": cqi below means "% of this stat's own width".
   * So the value shrinks to fit its column, whether that's a quarter of a desktop
   * or half of a 375px phone, and "2 companies" stays on one line.
   */
  container-type: inline-size;
}

.stats__value {
  /* 20px at the smallest, 32px on desktop, in between it follows the column width. */
  font-size: clamp(1.25rem, 13cqi, 2rem);
  font-family: var(--font-display);
  font-weight: var(--font-weight-semibold);
  line-height: var(--leading-h3);
  letter-spacing: var(--tracking-tight);

  /*
   * No `color` here on purpose: the text inherits --color-text from <body>. Setting it would
   * beat the .text-aurora utility (component styles win over layered utilities) and hide
   * the Gen AI gradient.
   */
  overflow-wrap: break-word; /* last-resort safety: never push the page sideways */
}

.stats__label {
  color: var(--color-text-muted);
  font-size: var(--text-label);
  line-height: var(--leading-label);
}

/* Desktop: 4 across, with more breathing room, as in the mockup. */
@media (width >= 1024px) {
  .stats {
    padding-block: var(--space-10);
  }

  .stats__list {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: var(--space-6);
  }

  .stats__item {
    padding-inline-start: var(--space-6);
  }
}
</style>
