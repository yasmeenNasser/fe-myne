<!-- ComponentGallery: every shared base component in every variant and state. -->
<script setup lang="ts">
import { ref } from 'vue'
import { BaseButton, BaseChip, BaseSectionLabel, BaseTag } from '@/shared/components'

const selectedChip = ref('What are your skills?')
const suggestions = ['What are your skills?', 'Tell me about QMS', 'Are you available?']
</script>

<template>
  <div class="gallery">
    <div class="gallery__row">
      <BaseButton variant="primary">See my work</BaseButton>
      <BaseButton variant="secondary">Get in touch</BaseButton>
      <BaseButton variant="ai">Ask myne AI</BaseButton>
    </div>

    <div class="gallery__row">
      <BaseButton variant="primary" disabled>Disabled</BaseButton>
      <BaseButton variant="secondary" loading>Loading</BaseButton>
      <BaseButton variant="ai" loading>Thinking</BaseButton>
      <BaseButton variant="secondary" href="https://github.com">As a link</BaseButton>
    </div>

    <div class="gallery__row">
      <BaseChip
        v-for="question in suggestions"
        :key="question"
        :selected="selectedChip === question"
        @click="selectedChip = question"
      >
        {{ question }}
      </BaseChip>
    </div>

    <div class="gallery__row">
      <BaseTag>Vue</BaseTag>
      <BaseTag>2026</BaseTag>
      <BaseChip variant="tool">Figma</BaseChip>
      <BaseChip variant="tool">TypeScript</BaseChip>
    </div>

    <BaseSectionLabel index="01" label="Section label" />
    <BaseSectionLabel label="Without a number" />

    <p>Body text with <a href="#tokens">a link</a>. Tab through this page to see the focus ring.</p>
  </div>
</template>

<style scoped>
.gallery {
  display: grid;
  gap: var(--space-6);
  justify-items: start;
}

.gallery__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  align-items: center;
}
</style>
