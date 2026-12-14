<!-- ComponentGallery: every shared base component in every variant and state. -->
<script setup lang="ts">
import { ref } from 'vue'
import {
  BaseButton,
  BaseChip,
  BaseSectionLabel,
  BaseTag,
  MyneLogo,
  MyneMark,
} from '@/shared/components'
import { CHAT_CTA_LABEL } from '@/shared/config/site'

const markSizes = [48, 32, 24, 16, 12]
const selectedChip = ref('What are your skills?')
const suggestions = ['What are your skills?', 'Tell me about QMS', 'Are you available?']
</script>

<template>
  <div class="gallery">
    <div class="gallery__row">
      <MyneLogo size="lg" />
      <MyneLogo size="md" />
      <MyneLogo size="sm" />
    </div>

    <!-- Each size gets its own stroke width; the last one shows the "thinking" pulse. -->
    <div class="gallery__row">
      <MyneMark v-for="size in markSizes" :key="size" :size="size" />
      <MyneMark :size="32" thinking label="myne is thinking" />
    </div>

    <div class="gallery__row">
      <BaseButton variant="primary">See my work</BaseButton>
      <BaseButton variant="secondary">Get in touch</BaseButton>
      <BaseButton variant="ai">{{ CHAT_CTA_LABEL }}</BaseButton>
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
