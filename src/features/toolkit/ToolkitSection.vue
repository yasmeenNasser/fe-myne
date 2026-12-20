<!--
  ToolkitSection: the "03 · Toolkit" block on the home page (id="toolkit", a nav target).
  Rendered by HomeView (features/home) via this feature's index.ts.
  Cards: 1 per row on phones, 2 on tablets, 4 on desktop. All text comes from data/skills.ts.
-->
<script setup lang="ts">
import { BaseSectionLabel } from '@/shared/components'
import SkillGroup from './components/SkillGroup.vue'
import { TOOLKIT_SECTION, skillGroups } from './data/skills'
</script>

<template>
  <section id="toolkit" class="toolkit container" aria-labelledby="toolkit-heading">
    <BaseSectionLabel :index="TOOLKIT_SECTION.index" :label="TOOLKIT_SECTION.label" />
    <h2 id="toolkit-heading" class="toolkit__heading">{{ TOOLKIT_SECTION.heading }}</h2>

    <ul role="list" class="toolkit__grid">
      <li v-for="group in skillGroups" :key="group.id">
        <SkillGroup :group="group" />
      </li>
    </ul>
  </section>
</template>

<style scoped>
.toolkit {
  padding-block-start: var(--section-padding-top);
}

.toolkit__heading {
  margin-block-start: var(--space-4);
}

/* Phones: one card per row. */
.toolkit__grid {
  display: grid;
  gap: var(--space-4);
  margin-block-start: var(--space-12);
}

/* Tablets: two per row. 768px = MOBILE_BREAKPOINT_PX in shared/config/site.ts */
@media (width >= 768px) {
  .toolkit__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* Desktop: all four in one row, as in the mockup. */
@media (width >= 1024px) {
  .toolkit__grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
</style>
