<!--
  ExperienceItem: one role in the work timeline (a dot + line on the left, the role on the right).
  Rendered by ExperienceTimeline, which passes one role plus the company it belongs to.
  The current role (no end date) gets a mint dot with a soft ring and a mint company line.
-->
<script setup lang="ts">
import { computed } from 'vue'
import type { Role, WorkMode } from '../types'
import { formatRange } from '../utils/dates'

const props = defineProps<{
  role: Role
  company: string
  workMode?: WorkMode
}>()

/** How each work mode reads on the page, e.g. "hybrid" → "Hybrid". */
const WORK_MODE_LABELS: Record<WorkMode, string> = {
  onsite: 'On-site',
  hybrid: 'Hybrid',
  remote: 'Remote',
}

// No end date = you still hold this role.
const isCurrent = computed(() => props.role.end === undefined)

/** "Experian · Hybrid", or just the company when there's no work mode. */
const companyLine = computed(() => {
  if (props.workMode === undefined) {
    return props.company
  }
  return `${props.company} · ${WORK_MODE_LABELS[props.workMode]}`
})

// The data keeps each highlight as its own sentence; the design shows them as one paragraph.
const summary = computed(() => props.role.highlights.join(' '))
</script>

<template>
  <article class="experience-item" :class="{ 'is-current': isCurrent }">
    <!-- The dot and line are decoration: screen readers get the same info from the text. -->
    <div class="experience-item__marker" aria-hidden="true">
      <span class="experience-item__dot" />
      <span class="experience-item__line" />
    </div>

    <div class="experience-item__body">
      <div class="experience-item__top">
        <h4 class="experience-item__title">{{ role.title }}</h4>
        <p class="experience-item__dates">{{ formatRange(role.start, role.end) }}</p>
      </div>
      <p class="experience-item__company">{{ companyLine }}</p>
      <p v-if="summary" class="experience-item__summary">{{ summary }}</p>
    </div>
  </article>
</template>

<style scoped>
/* Two columns: a narrow one for the dot + line, the rest for the text. */
.experience-item {
  display: grid;
  grid-template-columns: var(--space-4) minmax(0, 1fr);
  gap: var(--space-4);
}

/* The dot sits on top, the line fills the rest of the entry's height under it. */
.experience-item__marker {
  display: grid;
  grid-template-rows: auto 1fr;
  justify-items: center;
  gap: var(--space-2);

  /* Lines the dot up with the middle of the title's first line. */
  padding-block-start: var(--space-2);
}

.experience-item__dot {
  inline-size: var(--space-2);
  block-size: var(--space-2);
  border-radius: var(--radius-full);
  background-color: var(--color-text-muted);
}

.is-current .experience-item__dot {
  background-color: var(--color-accent);

  /* The soft ring: a mint halo drawn with a shadow, so it doesn't change the dot's size. */
  box-shadow: 0 0 0 var(--space-1) var(--color-accent-soft);
}

.experience-item__line {
  inline-size: var(--line-thin);
  background-color: var(--color-border);
}

.experience-item__top {
  display: flex;
  flex-wrap: wrap; /* on narrow phones the dates drop under the title instead of squashing it */
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-1) var(--space-4);
}

.experience-item__title {
  font-size: var(--text-body-lg);
  line-height: var(--leading-h3);
}

.experience-item__dates {
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-micro);
  line-height: var(--leading-label);
  white-space: nowrap;
}

.experience-item__company {
  margin-block-start: var(--space-1);
  color: var(--color-text-secondary);
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-medium);
}

.is-current .experience-item__company {
  color: var(--color-accent);
}

.experience-item__summary {
  margin-block-start: var(--space-2);
  color: var(--color-text-muted);
  font-size: var(--text-body-sm);
  line-height: var(--leading-body);
}

/* Windows High Contrast drops box-shadows and background colors, so give the dots an outline. */
@media (forced-colors: active) {
  .experience-item__dot {
    border: var(--line-thin) solid CanvasText;
  }

  .is-current .experience-item__dot {
    background-color: Highlight;
  }
}
</style>
