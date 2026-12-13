<!--
  DesignSystemView: dev-only page at /design-system. Shows every token and base component
  in both themes, so the code can be checked against the style guide mockup by eye.
-->
<script setup lang="ts">
import { BaseButton, BaseSectionLabel } from '@/shared/components'
import { useTheme, type Theme } from '@/shared/composables/useTheme'
import ColorSwatches from './components/ColorSwatches.vue'
import ComponentGallery from './components/ComponentGallery.vue'
import ShapeAndSpace from './components/ShapeAndSpace.vue'
import ThemePanel from './components/ThemePanel.vue'
import TypeScale from './components/TypeScale.vue'

const { theme, toggleTheme, isFollowingSystem, followSystem } = useTheme()
const themes: Theme[] = ['dark', 'light']
</script>

<template>
  <main class="design-system container">
    <header class="design-system__header">
      <BaseSectionLabel label="myne. · Aurora Mint" />
      <h1>Design <span class="text-aurora">system</span></h1>
      <p class="design-system__intro">
        Every token and base component, rendered from the real CSS. The page follows your theme;
        the panels below force one theme each.
      </p>
      <div class="design-system__controls">
        <BaseButton variant="secondary" @click="toggleTheme">
          Switch page to {{ theme === 'dark' ? 'light' : 'dark' }}
        </BaseButton>
        <BaseButton v-if="!isFollowingSystem" variant="secondary" @click="followSystem">
          Follow system
        </BaseButton>
      </div>
    </header>

    <section id="tokens" class="design-system__section">
      <BaseSectionLabel index="01" label="Colors" />
      <div class="design-system__columns">
        <ThemePanel v-for="panelTheme in themes" :key="panelTheme" :theme="panelTheme">
          <ColorSwatches />
        </ThemePanel>
      </div>
    </section>

    <section class="design-system__section">
      <BaseSectionLabel index="02" label="Components" />
      <div class="design-system__columns">
        <ThemePanel v-for="panelTheme in themes" :key="panelTheme" :theme="panelTheme">
          <ComponentGallery />
        </ThemePanel>
      </div>
    </section>

    <section class="design-system__section">
      <BaseSectionLabel index="03" label="Shape, space & lines" />
      <div class="design-system__columns">
        <ThemePanel v-for="panelTheme in themes" :key="panelTheme" :theme="panelTheme">
          <ShapeAndSpace />
        </ThemePanel>
      </div>
    </section>

    <!-- Type is theme-independent apart from color, so it's shown full width per theme. -->
    <section class="design-system__section">
      <BaseSectionLabel index="04" label="Type scale" />
      <ThemePanel v-for="panelTheme in themes" :key="panelTheme" :theme="panelTheme">
        <TypeScale />
      </ThemePanel>
    </section>
  </main>
</template>

<style scoped>
.design-system {
  display: grid;
  gap: var(--section-padding-top);
  padding-block: var(--space-12) var(--section-padding-top);
}

.design-system__header {
  display: grid;
  gap: var(--space-6);
  justify-items: start;
}

.design-system__intro {
  max-inline-size: 60ch;
  color: var(--color-text-secondary);
  font-size: var(--text-body-lg);
}

.design-system__controls {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.design-system__section {
  display: grid;
  gap: var(--space-6);
}

.design-system__columns {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 480px), 1fr));
  gap: var(--space-6);
}
</style>
