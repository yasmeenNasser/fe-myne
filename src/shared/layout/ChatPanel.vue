<!--
  ChatPanel: the space where the AI chat will live. Rendered by AppLayout.
  Desktop: a panel on the right (--chat-panel-w); the page stays visible on the left, dimmed.
  Mobile:  a bottom sheet that slides up and covers almost the whole screen.
  PLACEHOLDER for now: only the header and a close button. Messages, input, suggestions and
  sources come with the chat feature.
-->
<script setup lang="ts">
import { ref, toRef } from 'vue'
import { MyneMark } from '@/shared/components'
import { useFocusTrap } from '@/shared/composables/useFocusTrap'
import { useScrollLock } from '@/shared/composables/useScrollLock'
import { CHAT_ASKBAR_TITLE } from '@/shared/config/site'
import { useChatPanelStore } from './chatPanelStore'

const chat = useChatPanelStore()
const isOpen = toRef(chat, 'isChatOpen')

const panelRef = ref<HTMLElement | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)

// A dialog: focus goes to the close button, Tab stays inside, Escape closes,
// and focus returns to the button that opened it.
useFocusTrap(panelRef, isOpen, {
  initialFocus: () => closeButtonRef.value,
  onEscape: chat.closeChat,
})
useScrollLock(isOpen)
</script>

<template>
  <!-- The dimmed layer over the page. Clicking it closes the chat (mouse/touch only). -->
  <Transition name="chat-scrim">
    <div v-if="isOpen" class="chat-scrim" aria-hidden="true" @click="chat.closeChat()" />
  </Transition>

  <Transition name="chat-panel">
    <section
      v-if="isOpen"
      ref="panelRef"
      class="chat-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="chat-panel-title"
    >
      <!-- Decorative drag handle, as in the mobile sheet mockup -->
      <span class="chat-panel__handle" aria-hidden="true" />

      <header class="chat-panel__header">
        <span class="chat-panel__avatar" aria-hidden="true">
          <MyneMark :size="22" label="" />
        </span>
        <h2 id="chat-panel-title" class="chat-panel__title">{{ CHAT_ASKBAR_TITLE }}</h2>

        <button
          ref="closeButtonRef"
          type="button"
          class="chat-panel__close"
          @click="chat.closeChat()"
        >
          <!-- Desktop: ✕ icon. Mobile: the word "Portfolio", as in the mockup. -->
          <svg class="chat-panel__close-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
            />
          </svg>
          <span class="chat-panel__close-text">
            <span class="visually-hidden">Back to </span>Portfolio
          </span>
          <span class="chat-panel__close-desktop-label visually-hidden">Close chat</span>
        </button>
      </header>

      <div class="chat-panel__placeholder">
        <!-- Shows the handed-over question, so we can see the hero → chat handoff working. -->
        <p v-if="chat.pendingQuestion" class="chat-panel__pending">
          You asked: “{{ chat.pendingQuestion }}”
        </p>
        <p>Placeholder: the chat UI is built in a separate issue.</p>
      </div>
    </section>
  </Transition>
</template>

<style scoped>
.chat-scrim {
  position: fixed;
  inset: 0;
  z-index: var(--z-scrim);
  background-color: var(--color-scrim);
}

/* ─── Mobile: bottom sheet ─── */
.chat-panel {
  position: fixed;
  inset-inline: 0;
  inset-block: var(--space-12) 0; /* leaves a strip of the page visible on top */
  z-index: var(--z-chat);
  display: flex;
  flex-direction: column;
  border: var(--line-thin) solid var(--color-border);
  border-block-end: 0;
  border-start-start-radius: var(--radius-panel);
  border-start-end-radius: var(--radius-panel);
  background-color: var(--color-surface-card);
}

.chat-panel__handle {
  align-self: center;
  inline-size: var(--space-10);
  block-size: var(--space-1);
  margin-block-start: var(--space-3);
  border-radius: var(--radius-full);
  background-color: var(--color-border);
}

.chat-panel__header {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-6);
  border-block-end: var(--line-thin) solid var(--color-divider);
}

.chat-panel__avatar {
  display: grid;
  place-items: center;
  inline-size: var(--space-10);
  block-size: var(--space-10);
  border-radius: var(--radius-button);
  background-color: var(--color-surface-chip);
  color: var(--color-text);
}

.chat-panel__title {
  flex: 1;
  font-size: var(--text-body);
  line-height: var(--leading-label);
}

.chat-panel__close {
  display: grid;
  place-items: center;
  min-inline-size: var(--hit-target-min);
  min-block-size: var(--hit-target-min);
  padding-inline: var(--space-4);
  border: var(--line-thin) solid var(--color-border);
  border-radius: var(--radius-button);
  color: var(--color-text);
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-semibold);
}

.chat-panel__close-icon {
  display: none;
  inline-size: 20px;
  block-size: 20px;
}

/* Only one accessible name at a time: the desktop label is removed on mobile. */
.chat-panel__close-desktop-label {
  display: none;
}

.chat-panel__placeholder {
  display: grid;
  flex: 1;
  place-items: center;
  margin: var(--space-6);
  padding: var(--space-6);
  border: var(--line-thin) dashed var(--color-border);
  border-radius: var(--radius-card);
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-label);
  text-align: center;
}

.chat-panel__pending {
  margin-block-end: var(--space-3);
  color: var(--color-text);
}

/* ─── Desktop: right-hand panel. 768px = MOBILE_BREAKPOINT_PX in shared/config/site.ts ─── */
@media (width >= 768px) {
  .chat-panel {
    inset-block: 0;
    inset-inline: auto 0;
    inline-size: var(--chat-panel-w);
    border: 0;
    border-inline-start: var(--line-thin) solid var(--color-border);
    border-radius: 0;
  }

  .chat-panel__handle {
    display: none;
  }

  .chat-panel__header {
    min-block-size: var(--header-h);
  }

  .chat-panel__close {
    padding-inline: 0;
  }

  .chat-panel__close-icon {
    display: block;
  }

  .chat-panel__close-text {
    display: none;
  }

  .chat-panel__close-desktop-label {
    display: block;
  }
}

/* ─── Enter/leave animations (Vue <Transition>). --duration-base is 0 with reduced motion. ─── */
.chat-scrim-enter-active,
.chat-scrim-leave-active {
  transition: opacity var(--duration-base) var(--ease-standard);
}

.chat-scrim-enter-from,
.chat-scrim-leave-to {
  opacity: 0;
}

.chat-panel-enter-active,
.chat-panel-leave-active {
  transition: transform var(--duration-base) var(--ease-standard);
}

.chat-panel-enter-from,
.chat-panel-leave-to {
  transform: translateY(100%); /* mobile: slides up from the bottom */
}

@media (width >= 768px) {
  .chat-panel-enter-from,
  .chat-panel-leave-to {
    transform: translateX(100%); /* desktop: slides in from the right */
  }
}
</style>
