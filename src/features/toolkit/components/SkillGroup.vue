<!--
  SkillGroup: one toolkit card: a title and its skills as small chips that wrap.
  Rendered by ToolkitSection. The "Now learning" card (learning: true) gets a mint border
  and mint title; its chips look the same as the other cards'.
-->
<script setup lang="ts">
import { BaseChip } from '@/shared/components'
import type { SkillGroup } from '../types'

defineProps<{ group: SkillGroup }>()
</script>

<template>
  <article class="skill-group" :class="{ 'is-learning': group.learning }">
    <h3 class="skill-group__title">{{ group.title }}</h3>
    <!-- A real list, so screen readers announce "list, 9 items" before reading the skills. -->
    <ul role="list" class="skill-group__chips">
      <li v-for="skill in group.skills" :key="skill">
        <!-- variant="tool": the static, small rounded-rectangle chip from the design system. -->
        <BaseChip variant="tool">{{ skill }}</BaseChip>
      </li>
    </ul>
  </article>
</template>

<style scoped>
.skill-group {
  display: grid;
  align-content: start;
  gap: var(--space-4);
  block-size: 100%; /* every card in a row is as tall as the tallest one */
  padding: var(--card-padding);
  border: var(--line-thin) solid var(--color-border);
  border-radius: var(--radius-card);
  background-color: var(--color-surface-card);
}

.is-learning {
  border-color: var(--color-accent);
}

.skill-group__title {
  font-size: var(--text-body-lg);
  line-height: var(--leading-h3);
}

.is-learning .skill-group__title {
  color: var(--color-accent);
}

.skill-group__chips {
  display: flex;
  flex-wrap: wrap; /* chips flow onto new lines when the card is narrow */
  gap: var(--space-2);
}
</style>
