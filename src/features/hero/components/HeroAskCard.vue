<!--
  HeroAskCard: the "Ask about Yasmeen" preview card on the right of the hero (desktop only).
  Chips swap the sample question and answer. Typing a question and sending it opens the real
  chat panel with that question (via the shared chat store). No API calls happen here.
-->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { BaseChip, BaseTag, MyneMark } from '@/shared/components'
import { useChatPanelStore } from '@/shared/layout'
import { HERO_CONTENT } from '../heroContent'

const content = HERO_CONTENT.askCard
const chat = useChatPanelStore()

// Which sample is shown. We store the index (not the object) so the chip and the bubbles
// can never disagree about which one is selected.
const selectedIndex = ref(0)
const selectedSample = computed(() => content.samples[selectedIndex.value])

const question = ref('')

function sendQuestion(): void {
  const trimmed = question.value.trim()
  if (trimmed === '') return // empty or only spaces: do nothing

  chat.openChat(trimmed)
  question.value = ''
}
</script>

<template>
  <article class="ask-card" aria-labelledby="ask-card-title">
    <header class="ask-card__header">
      <span class="ask-card__icon" aria-hidden="true">
        <MyneMark :size="22" label="" />
      </span>
      <div class="ask-card__heading">
        <h2 id="ask-card-title" class="ask-card__title">{{ content.title }}</h2>
        <p class="ask-card__subtitle">{{ content.subtitle }}</p>
      </div>
      <BaseTag class="ask-card__tag">{{ content.tag }}</BaseTag>
    </header>

    <!--
      aria-live="polite": when a chip swaps the text in here, screen readers read the new
      question and answer out loud once they finish what they're currently saying.
    -->
    <div v-if="selectedSample" class="ask-card__conversation" aria-live="polite">
      <p class="ask-card__bubble ask-card__bubble--question">{{ selectedSample.question }}</p>
      <p class="ask-card__bubble ask-card__bubble--answer">{{ selectedSample.answer }}</p>
    </div>

    <div class="ask-card__suggestions">
      <p id="ask-card-try" class="ask-card__try">{{ content.tryAskingLabel }}</p>
      <div class="ask-card__chips" role="group" aria-labelledby="ask-card-try">
        <BaseChip
          v-for="(sample, index) in content.samples"
          :key="sample.question"
          :selected="index === selectedIndex"
          @click="selectedIndex = index"
        >
          {{ sample.question }}
        </BaseChip>
      </div>
    </div>

    <!-- A real <form>: Enter in the input and clicking the button both "submit" it. -->
    <form class="ask-card__form" @submit.prevent="sendQuestion">
      <label for="ask-card-input" class="visually-hidden">{{ content.inputLabel }}</label>
      <input
        id="ask-card-input"
        v-model="question"
        class="ask-card__input"
        type="text"
        autocomplete="off"
        :placeholder="content.inputPlaceholder"
      />
      <button type="submit" class="ask-card__send" :aria-label="content.sendLabel">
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
    </form>
  </article>
</template>

<style scoped>
.ask-card {
  display: grid;
  gap: var(--space-6);
  padding: var(--card-padding);
  border: var(--line-thin) solid var(--color-border);
  border-radius: var(--radius-panel);
  background-color: var(--color-surface-card);
  box-shadow: var(--shadow-glow-ai);
}

.ask-card__header {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.ask-card__icon {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  inline-size: var(--space-10);
  block-size: var(--space-10);
  border-radius: var(--radius-button);
  background-color: var(--color-ai-soft);
  color: var(--color-ai-strong);
}

.ask-card__heading {
  flex: 1;
  min-inline-size: 0;
}

.ask-card__title {
  font-family: var(--font-body);
  font-size: var(--text-body);
  line-height: var(--leading-label);
  letter-spacing: normal;
}

.ask-card__subtitle {
  color: var(--color-text-muted);
  font-size: var(--text-micro);
  line-height: var(--leading-label);
}

.ask-card__tag {
  align-self: start;
  color: var(--color-text-muted);
}

.ask-card__conversation {
  display: grid;
  gap: var(--space-3);
}

.ask-card__bubble {
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-button);
  font-size: var(--text-body-sm);
  line-height: var(--leading-body);
}

/* The visitor's question: right side, AI color, like a sent message. */
.ask-card__bubble--question {
  justify-self: end;
  max-inline-size: 85%;
  background-color: var(--color-ai);
  color: var(--color-on-ai);
  font-weight: var(--font-weight-medium);
}

/* The assistant's answer: left side, on a surface. */
.ask-card__bubble--answer {
  justify-self: start;
  border: var(--line-thin) solid var(--color-border);
  background-color: var(--color-surface-chip);
  color: var(--color-text-secondary);
}

.ask-card__suggestions {
  display: grid;
  gap: var(--space-3);
}

.ask-card__try {
  color: var(--color-text-muted);
  font-size: var(--text-micro);
}

.ask-card__chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-2);
}

/* The input and the send button sit inside one bordered box, as in the mockup. */
.ask-card__form {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-1);
  padding-inline-start: var(--space-3);
  border: var(--line-thin) solid var(--color-border);
  border-radius: var(--radius-button);
  background-color: var(--color-bg);
  transition: border-color var(--duration-fast) var(--ease-standard);
}

/* Keyboard focus in the input draws the focus ring around the whole box instead. */
.ask-card__form:has(.ask-card__input:focus-visible) {
  border-color: var(--color-ai);
  outline: var(--focus-ring-width) solid var(--color-focus-ring);
  outline-offset: var(--focus-ring-offset);
}

.ask-card__input {
  flex: 1;
  min-inline-size: 0;
  min-block-size: var(--hit-target-min);
  border: 0;
  background: transparent;
  color: var(--color-text);
  font: inherit;
  font-size: var(--text-body-sm);
}

.ask-card__input::placeholder {
  color: var(--color-text-muted);
}

/* The box above shows the ring, so the input itself doesn't draw a second one. */
.ask-card__input:focus-visible {
  outline: none;
}

.ask-card__send {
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

.ask-card__send:hover {
  box-shadow: var(--shadow-glow-ai);
}

.ask-card__send svg {
  inline-size: 20px;
  block-size: 20px;
}

/* Forced colors removes fills: give the bubbles and the send button visible borders. */
@media (forced-colors: active) {
  .ask-card__bubble,
  .ask-card__send {
    border: var(--line-thin) solid CanvasText;
  }
}
</style>
