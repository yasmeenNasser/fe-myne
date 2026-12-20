<!--
  ExperienceTimeline: the "Work" column. Rendered by ExperienceSection.
  The data is grouped by company, but the design shows one entry per role,
  so this component flattens it and passes each role its company.
-->
<script setup lang="ts">
import { computed } from 'vue'
import type { Experience, Role, WorkMode } from '../types'
import ExperienceItem from './ExperienceItem.vue'

const props = defineProps<{
  /** Newest company first, newest role first inside each company. */
  experiences: Experience[]
}>()

/** One row of the timeline: a role plus the company details it needs to show. */
interface TimelineEntry {
  /** Unique key for v-for: company id + role start, e.g. "cibc-technology-2024-01". */
  key: string
  role: Role
  company: string
  workMode?: WorkMode
}

// Flattening keeps the order: Experian's roles, then CIBC's roles, each newest first.
const entries = computed<TimelineEntry[]>(() => {
  const result: TimelineEntry[] = []
  for (const experience of props.experiences) {
    for (const role of experience.roles) {
      result.push({
        key: `${experience.id}-${role.start}`,
        role,
        company: experience.company,
        workMode: experience.workMode,
      })
    }
  }
  return result
})
</script>

<template>
  <ol role="list" class="experience-timeline">
    <li v-for="entry in entries" :key="entry.key" class="experience-timeline__entry">
      <ExperienceItem :role="entry.role" :company="entry.company" :work-mode="entry.workMode" />
    </li>
  </ol>
</template>

<style scoped>
.experience-timeline {
  border-block-start: var(--line-thin) solid var(--color-divider);
}

/* A hairline under each entry, as in the mockup. */
.experience-timeline__entry {
  padding-block: var(--space-4);
  border-block-end: var(--line-thin) solid var(--color-divider);
}
</style>
