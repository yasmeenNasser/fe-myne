<!--
  ChatMessageBubble: one message. The visitor's questions sit on the right in the AI color;
  the assistant's answers sit on the left on a card surface. Display only.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { CHAT_CONTENT } from '../chatContent'
import type { ChatMessage } from '../types'

const props = defineProps<{ message: ChatMessage }>()

const isUser = computed(() => props.message.role === 'user')
</script>

<template>
  <div class="chat-bubble" :class="isUser ? 'chat-bubble--user' : 'chat-bubble--assistant'">
    <!-- Screen readers can't "see" left vs right, so they hear who wrote it instead. -->
    <span class="visually-hidden">
      {{ isUser ? CHAT_CONTENT.userPrefix : CHAT_CONTENT.assistantPrefix }}
    </span>
    <span>{{ message.text }}</span>
  </div>
</template>

<style scoped>
.chat-bubble {
  max-inline-size: 85%;
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-button);
  font-size: var(--text-body-sm);
  line-height: var(--leading-body);
  overflow-wrap: anywhere; /* long URLs or words wrap instead of widening the panel */
  white-space: pre-wrap; /* keeps the line breaks typed with Shift + Enter */
}

.chat-bubble--user {
  justify-self: end;
  background-color: var(--color-ai);
  color: var(--color-on-ai);
  font-weight: var(--font-weight-medium);
}

.chat-bubble--assistant {
  justify-self: start;
  border: var(--line-thin) solid var(--color-border);
  background-color: var(--color-surface-chip);
  color: var(--color-text-secondary);
}

/* Forced colors removes fills: give both bubbles a visible border. */
@media (forced-colors: active) {
  .chat-bubble {
    border: var(--line-thin) solid CanvasText;
  }
}
</style>
