<!--
  HomeView: the one-page portfolio at "/". Sections in mockup order:
  hero (#top) → stats strip → #work → #experience → #toolkit → #contact.
  Hero, stats strip, Experience and Toolkit are real. PLACEHOLDER: Work and Contact are empty
  shells for now; their real content comes in later issues.
  The section ids must match NAV_LINKS in shared/config/site.ts (a test checks this).
-->
<script setup lang="ts">
import { ExperienceSection } from '@/features/experience'
import { HeroSection } from '@/features/hero'
import { ToolkitSection } from '@/features/toolkit'
import PlaceholderSection from './components/PlaceholderSection.vue'
import StatsStrip from './components/StatsStrip.vue'

interface PlaceholderContent {
  id: string
  index: string
  label: string
  heading: string
}

const WORK_PLACEHOLDER: PlaceholderContent = {
  id: 'work',
  index: '01',
  label: 'Selected work',
  heading: 'Things I’ve designed & shipped',
}

const CONTACT_PLACEHOLDER: PlaceholderContent = {
  id: 'contact',
  index: '04',
  label: 'Contact',
  heading: 'I’m just a message away.',
}
</script>

<template>
  <div class="home">
    <!-- Hero: <section id="top">, where the logo link goes. Holds the page's only <h1>. -->
    <HeroSection />

    <!-- Stats strip: four quick facts. No id: it's not a nav target. -->
    <StatsStrip />

    <PlaceholderSection v-bind="WORK_PLACEHOLDER" />
    <!-- <section id="experience"> -->
    <ExperienceSection />
    <!-- <section id="toolkit"> -->
    <ToolkitSection />
    <PlaceholderSection v-bind="CONTACT_PLACEHOLDER" />
  </div>
</template>
