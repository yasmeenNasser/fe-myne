<!--
  AskBar: the floating bar pinned to the bottom of the screen on phones (see the mobile mockup).
  The whole bar is one button, a big easy tap target, that opens the chat sheet.
  Hidden on desktop (the header has the chat button there) and while the chat is open.
-->
<script setup lang="ts">
import { MyneMark } from '@/shared/components'
import {
  CHAT_ASKBAR_BUTTON_LABEL,
  CHAT_ASKBAR_TITLE,
  CHAT_EXAMPLE_QUESTION,
} from '@/shared/config/site'
import { useChatPanelStore } from './chatPanelStore'

const chat = useChatPanelStore()
</script>

<template>
  <!-- v-show (not v-if) keeps the button in the page, so focus can return to it on close. -->
  <button v-show="!chat.isChatOpen" type="button" class="ask-bar" @click="chat.openChat()">
    <span class="ask-bar__avatar" aria-hidden="true">
      <MyneMark :size="22" label="" />
    </span>
    <span class="ask-bar__text">
      <span class="ask-bar__title">{{ CHAT_ASKBAR_TITLE }}</span>
      <span class="ask-bar__question">“{{ CHAT_EXAMPLE_QUESTION }}”</span>
    </span>
    <!-- Looks like a button but is just part of the one big button. -->
    <span class="ask-bar__pill">{{ CHAT_ASKBAR_BUTTON_LABEL }}</span>
  </button>
</template>

<style scoped>
.ask-bar {
  position: fixed;
  inset-inline: var(--space-3);
  inset-block-end: var(--space-3);
  z-index: var(--z-askbar);
  display: flex;
  align-items: center;
  gap: var(--space-3);
  block-size: var(--askbar-h);
  padding-inline: var(--space-3);
  border: var(--line-thin) solid var(--color-border);
  border-radius: var(--radius-card);
  background-color: var(--color-surface-card);
  box-shadow: var(--shadow-glow-accent);
  text-align: start;
}

.ask-bar__avatar {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  inline-size: var(--space-10);
  block-size: var(--space-10);
  border-radius: var(--radius-button);
  background-color: var(--color-surface-chip);
  color: var(--color-text);
}

.ask-bar__text {
  display: grid;
  flex: 1;
  min-inline-size: 0; /* lets long text shrink and truncate instead of pushing the pill out */
}

.ask-bar__title {
  color: var(--color-text);
  font-size: var(--text-body);
  font-weight: var(--font-weight-semibold);
}

.ask-bar__question {
  overflow: hidden;
  color: var(--color-text-muted);
  font-size: var(--text-body-sm);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ask-bar__pill {
  display: grid;
  place-items: center;
  min-block-size: var(--hit-target-min);
  padding-inline: var(--space-4);
  border-radius: var(--radius-button);
  background-color: var(--color-ai);
  color: var(--color-on-ai);
  font-weight: var(--font-weight-semibold);
}

/* 768px = MOBILE_BREAKPOINT_PX in shared/config/site.ts */
@media (width >= 768px) {
  .ask-bar {
    display: none;
  }
}
</style>
