<!--
  ExperienceSection: the "02 · Experience" block on the home page (id="experience", a nav target).
  Rendered by HomeView (features/home) via this feature's index.ts.
  Desktop: work timeline on the left, education card on the right. Mobile: stacked.
  All text comes from data/; this file only lays it out.
-->
<script setup lang="ts">
import { BaseSectionLabel } from '@/shared/components'
import EducationCard from './components/EducationCard.vue'
import ExperienceTimeline from './components/ExperienceTimeline.vue'
import { EDUCATION_LABEL, education } from './data/education'
import { EXPERIENCE_SECTION, experiences } from './data/experience'
</script>

<template>
  <section id="experience" class="experience container" aria-labelledby="experience-heading">
    <BaseSectionLabel :index="EXPERIENCE_SECTION.index" :label="EXPERIENCE_SECTION.label" />
    <h2 id="experience-heading" class="experience__heading">
      {{ EXPERIENCE_SECTION.heading }}
      <span class="experience__subheading">{{ EXPERIENCE_SECTION.subheading }}</span>
    </h2>

    <div class="experience__columns">
      <div class="experience__column">
        <h3 class="experience__column-label">{{ EXPERIENCE_SECTION.workLabel }}</h3>
        <ExperienceTimeline :experiences="experiences" />
      </div>

      <div class="experience__column">
        <h3 class="experience__column-label">{{ EDUCATION_LABEL }}</h3>
        <EducationCard :education="education" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.experience {
  padding-block-start: var(--section-padding-top);
}

.experience__heading {
  margin-block-start: var(--space-4);
}

/* The second heading line sits on its own line, muted, as in the mockup. */
.experience__subheading {
  display: block;
  color: var(--color-text-muted);
}

/* Mobile and tablet: one column, education under the timeline. */
.experience__columns {
  display: grid;
  gap: var(--space-12);
  margin-block-start: var(--space-12);
}

/*
 * The small "Work" / "Education · …" labels. They are real headings (h3) so screen reader users
 * can jump between the two columns, but they look like small muted captions.
 */
.experience__column-label {
  margin-block-end: var(--space-3);
  color: var(--color-text-muted);
  font-family: var(--font-body);
  font-size: var(--text-label);
  font-weight: var(--font-weight-regular);
  line-height: var(--leading-label);
}

/* Desktop: timeline wider than the education card, as in the mockup. */
@media (width >= 1024px) {
  .experience__columns {
    grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  }
}
</style>
