<!--
  MyneLogo: the full lockup, the mark followed by the wordmark "myne." with a mint period.
  Use it in the navbar/header. For an icon-only spot, use MyneMark instead.
-->
<script setup lang="ts">
import { computed } from 'vue'
// import MyneMark from './MyneMark.vue'

export type LogoSize = 'sm' | 'md' | 'lg'

const props = withDefaults(defineProps<{ size?: LogoSize }>(), { size: 'md' })

// Mark size (px) and text size go together so the m and the word "myne." stay the same height.
const SIZES: Record<LogoSize, { mark: number; text: string }> = {
  sm: { mark: 20, text: '1.125rem' }, // 18px text
  md: { mark: 28, text: '1.5rem' }, // 24px text
  lg: { mark: 40, text: '2.25rem' }, // 36px text
}

const current = computed(() => SIZES[props.size])
</script>

<template>
  <span class="myne-logo" :style="{ fontSize: current.text }">
    <!-- label="" hides the mark from screen readers: the visible word already says "myne". -->
    <!-- <MyneMark :size="current.mark" label="" /> -->
    <span class="myne-logo__word">myne<span class="myne-logo__period">.</span></span>
  </span>
</template>

<style scoped>
@layer components {
  .myne-logo {
    display: inline-flex;
    gap: 0.3em;
    align-items: center;
    color: var(--color-text);
  }

  .myne-logo__word {
    font-family: var(--font-display);
    font-weight: var(--font-weight-bold);
    line-height: 1;
    letter-spacing: var(--tracking-tight);
  }

  .myne-logo__period {
    color: var(--brand-dot);
  }
}
</style>
