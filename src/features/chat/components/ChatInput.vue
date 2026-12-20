<!--
  ChatInput: the text box and Send button at the bottom of the chat panel.
  Enter sends, Shift + Enter adds a new line. Emits `send` with the text; the store does the rest.
  Styled like the hero's Ask card: text box and arrow button in one bordered box.
  The box stays usable while an answer is on its way (you can type the next question); only the
  button is blocked.
-->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { CHAT_CONTENT } from '../chatContent'
import { CHAT_MESSAGE_MAX_LENGTH } from '../types'

const props = defineProps<{ isSending: boolean }>()
const emit = defineEmits<{ send: [text: string] }>()

const text = ref('')
const canSend = computed(() => !props.isSending && text.value.trim() !== '')

function submit(): void {
  if (!canSend.value) return
  emit('send', text.value)
  text.value = ''
}

function handleKeydown(event: KeyboardEvent): void {
  // isComposing: true while someone types with an input method (e.g. Chinese or Japanese),
  // where Enter confirms a word. Sending then would cut their question off.
  if (event.key !== 'Enter' || event.shiftKey || event.isComposing) return
  event.preventDefault() // stop the textarea from adding a new line
  submit()
}
</script>

<template>
  <form class="chat-input" @submit.prevent="submit">
    <!-- The text box and the send button sit inside one bordered box, like the hero's Ask card. -->
    <div class="chat-input__box">
      <label for="chat-input-text" class="visually-hidden">{{ CHAT_CONTENT.inputLabel }}</label>
      <textarea
        id="chat-input-text"
        v-model="text"
        class="chat-input__field"
        rows="1"
        :maxlength="CHAT_MESSAGE_MAX_LENGTH"
        :placeholder="CHAT_CONTENT.inputPlaceholder"
        aria-describedby="chat-input-hint"
        @keydown="handleKeydown"
      />
      <button
        type="submit"
        class="chat-input__send"
        :aria-label="CHAT_CONTENT.sendLabel"
        :disabled="!canSend"
        :aria-busy="isSending || undefined"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 12h14M13 6l6 6-6 6"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </div>
    <span id="chat-input-hint" class="chat-input__hint">
      {{ CHAT_CONTENT.inputHint }} · {{ text.length }}/{{ CHAT_MESSAGE_MAX_LENGTH }}
    </span>
  </form>
</template>

<style scoped>
.chat-input {
  display: grid;
  gap: var(--space-2);
  padding: var(--space-4) var(--space-6) var(--space-6);
  border-block-start: var(--line-thin) solid var(--color-divider);
}

/* Same look as .ask-card__form in the hero's HeroAskCard. */
.chat-input__box {
  display: flex;
  align-items: flex-end; /* when the text grows to several lines, the button stays at the bottom */
  gap: var(--space-2);
  padding: var(--space-1);
  padding-inline-start: var(--space-3);
  border: var(--line-thin) solid var(--color-border);
  border-radius: var(--radius-button);
  background-color: var(--color-bg);
  transition: border-color var(--duration-fast) var(--ease-standard);
}

/* Keyboard focus in the text box draws the focus ring around the whole box instead. */
.chat-input__box:has(.chat-input__field:focus-visible) {
  border-color: var(--color-ai);
  outline: var(--focus-ring-width) solid var(--color-focus-ring);
  outline-offset: var(--focus-ring-offset);
}

.chat-input__field {
  flex: 1;
  align-self: center;
  min-inline-size: 0;
  max-block-size: 8lh; /* after ~8 lines it scrolls instead of growing */
  padding-block: var(--space-2);
  border: 0;
  background: transparent;
  color: var(--color-text);
  font: inherit;
  font-size: var(--text-body-sm);
  line-height: var(--leading-body);
  resize: none;

  /* Grows with the text (newer browsers). Older ones keep one line and scroll inside it. */
  field-sizing: content;
}

.chat-input__field::placeholder {
  color: var(--color-text-muted);
}

/* The box above shows the ring, so the text box itself doesn't draw a second one. */
.chat-input__field:focus-visible {
  outline: none;
}

.chat-input__send {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  inline-size: var(--hit-target-min);
  block-size: var(--hit-target-min);
  border-radius: var(--radius-button);
  background-color: var(--color-ai);
  color: var(--color-on-ai);
  transition: box-shadow var(--duration-fast) var(--ease-standard);
}

.chat-input__send:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.chat-input__send:hover:not(:disabled) {
  box-shadow: var(--shadow-glow-ai);
}

.chat-input__send[aria-busy='true'] {
  cursor: progress;
}

.chat-input__send svg {
  inline-size: 20px;
  block-size: 20px;
}

.chat-input__hint {
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-micro);
}

/* Forced colors removes fills: give the send button a visible border. */
@media (forced-colors: active) {
  .chat-input__send {
    border: var(--line-thin) solid CanvasText;
  }
}
</style>
