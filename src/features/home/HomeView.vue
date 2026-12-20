<!--
  HomeView: the one-page portfolio at "/". Sections in mockup order:
  hero (#top) → stats strip → #work → #experience → #toolkit → #contact.
  The hero is real (features/hero). PLACEHOLDER: the other blocks are empty shells for now;
  their real content comes in later issues.
  The section ids must match NAV_LINKS in shared/config/site.ts (a test checks this).
-->
<script setup lang="ts">
import { HeroSection } from '@/features/hero'
import PlaceholderSection from './components/PlaceholderSection.vue'

interface HomeSection {
  id: string
  index: string
  label: string
  heading: string
  subheading?: string
}

const SECTIONS: HomeSection[] = [
  { id: 'work', index: '01', label: 'Selected work', heading: 'Things I’ve designed & shipped' },
  {
    id: 'experience',
    index: '02',
    label: 'Experience',
    heading: 'Designer who learned to code.',
    subheading: 'Developer learning AI.',
  },
  { id: 'toolkit', index: '03', label: 'Toolkit', heading: 'What I work with' },
  { id: 'contact', index: '04', label: 'Contact', heading: 'I’m just a message away.' },
]
</script>

<template>
  <div class="home">
    <!-- Hero: <section id="top">, where the logo link goes. Holds the page's only <h1>. -->
    <HeroSection />

    <!-- Stats strip (placeholder). No id: it's not a nav target. -->
    <div class="home__stats container">
      <div class="home__placeholder">Placeholder: stats strip</div>
    </div>

    <PlaceholderSection v-for="section in SECTIONS" :key="section.id" v-bind="section" />
  </div>
</template>

<style scoped>
.home__stats {
  padding-block: var(--space-6);
}

.home__placeholder {
  display: grid;
  place-items: center;
  min-block-size: var(--space-12);
  padding: var(--space-6);
  border: var(--line-thin) dashed var(--color-border);
  border-radius: var(--radius-card);
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-label);
}
</style>
