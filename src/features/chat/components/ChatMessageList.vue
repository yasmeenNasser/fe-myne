<!--
  ChatMessageList: the scrolling middle of the chat panel. Shows the empty state, the messages,
  "Thinking…" while we wait, and the error with a "Try again" button.
  Scrolls to the newest message by itself. Display only: it emits `ask` and `retry` upward.
-->
<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { BaseButton, MyneMark } from '@/shared/components'
import { CHAT_CONTENT } from '../chatContent'
import type { ChatMessage } from '../types'
import ChatEmptyState from './ChatEmptyState.vue'
import ChatMessageBubble from './ChatMessageBubble.vue'

const props = defineProps<{
  messages: ChatMessage[]
  isSending: boolean
  error: string | null
}>()

const emit = defineEmits<{ ask: [question: string]; retry: [] }>()

const scrollAreaRef = ref<HTMLElement | null>(null)

function scrollToNewest(): void {
  const scrollArea = scrollAreaRef.value
  if (scrollArea) scrollArea.scrollTop = scrollArea.scrollHeight
}

// Whenever something is added at the bottom (a message, "Thinking…", an error), wait for Vue
// to draw it (nextTick), then scroll down. `immediate` also scrolls when the panel opens.
watch(
  () => [props.messages.length, props.isSending, props.error],
  async () => {
    await nextTick()
    scrollToNewest()
  },
  { immediate: true },
)
</script>

<template>
  <div ref="scrollAreaRef" class="chat-messages">
    <ChatEmptyState
      v-if="messages.length === 0 && !isSending"
      @ask="(question) => emit('ask', question)"
    />

    <!--
      aria-live="polite": when a new message is added here, screen readers read it out once
      they finish what they're saying. role="log" tells them it's a list that grows at the end.
    -->
    <div role="log" aria-live="polite" :aria-label="CHAT_CONTENT.conversationLabel">
      <ol class="chat-messages__list">
        <li v-for="message in messages" :key="message.id" class="chat-messages__item">
          <ChatMessageBubble :message="message" />
        </li>
      </ol>
    </div>

    <!-- role="status" is a small live region of its own, so "Thinking…" is announced too. -->
    <p v-if="isSending" class="chat-messages__thinking" role="status">
      <MyneMark :size="20" thinking label="" />
      {{ CHAT_CONTENT.thinking }}
    </p>

    <!-- role="alert" is read out immediately: the visitor needs to know the question failed. -->
    <div v-if="error" class="chat-messages__error" role="alert">
      <p>{{ error }}</p>
      <BaseButton variant="secondary" @click="emit('retry')">
        {{ CHAT_CONTENT.retryLabel }}
      </BaseButton>
    </div>
  </div>
</template>

<style scoped>
.chat-messages {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--space-4);
  min-block-size: 0; /* lets this area shrink and scroll inside the panel instead of growing it */
  padding: var(--space-6);
  overflow-y: auto;
}

.chat-messages__list {
  display: grid;
  gap: var(--space-3);
  margin: 0;
  padding: 0;
  list-style: none;
}

/* Each <li> is a grid, so the bubble inside can sit left or right with justify-self. */
.chat-messages__item {
  display: grid;
}

.chat-messages__thinking {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--color-text-muted);
  font-size: var(--text-body-sm);
}

.chat-messages__error {
  display: grid;
  justify-items: start;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border: var(--line-thin) solid var(--color-border);
  border-radius: var(--radius-button);
  color: var(--color-text);
  font-size: var(--text-body-sm);
}
</style>
