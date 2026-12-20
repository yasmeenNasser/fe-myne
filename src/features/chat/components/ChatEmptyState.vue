<!--
  ChatEmptyState: what the panel shows before the first question: a greeting and a few example
  questions. Clicking one emits `ask` with its text; ChatPanel sends it.
-->
<script setup lang="ts">
import { BaseButton, MyneMark } from '@/shared/components'
import { CHAT_CONTENT } from '../chatContent'

const emit = defineEmits<{ ask: [question: string] }>()
</script>

<template>
  <div class="chat-empty">
    <span class="chat-empty__icon" aria-hidden="true">
      <MyneMark :size="32" label="" />
    </span>
    <p class="chat-empty__title">{{ CHAT_CONTENT.emptyTitle }}</p>
    <p id="chat-empty-text" class="chat-empty__text">{{ CHAT_CONTENT.emptyText }}</p>

    <!-- Plain buttons (not chips): each one does something, it doesn't toggle on and off. -->
    <ul class="chat-empty__examples" aria-labelledby="chat-empty-text">
      <li v-for="question in CHAT_CONTENT.exampleQuestions" :key="question">
        <BaseButton variant="secondary" class="chat-empty__example" @click="emit('ask', question)">
          {{ question }}
        </BaseButton>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.chat-empty {
  display: grid;
  justify-items: center;
  gap: var(--space-3);
  margin-block: auto; /* centers it in the scroll area while there are no messages */
  text-align: center;
}

.chat-empty__icon {
  display: grid;
  place-items: center;
  inline-size: var(--space-12);
  block-size: var(--space-12);
  border-radius: var(--radius-button);
  background-color: var(--color-ai-soft);
  color: var(--color-ai-strong);
}

.chat-empty__title {
  color: var(--color-text);
  font-weight: var(--font-weight-semibold);
}

.chat-empty__text {
  color: var(--color-text-muted);
  font-size: var(--text-body-sm);
}

.chat-empty__examples {
  display: grid;
  gap: var(--space-2);
  inline-size: 100%;
  margin-block-start: var(--space-2);
  padding: 0;
  list-style: none;
}

.chat-empty__example {
  inline-size: 100%;
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-medium);
  white-space: normal; /* long questions wrap on small phones */
}
</style>
