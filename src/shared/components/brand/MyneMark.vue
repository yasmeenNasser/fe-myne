<!--
  MyneMark: the "thinking m" logo mark on its own (no text).
  Inlined as <svg> (not <img>) so the m can follow the text color and CSS can animate the dot.
  Used by MyneLogo, and on its own wherever there is room for an icon only (e.g. the chat avatar).
-->
<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    /** Width and height in pixels. */
    size?: number
    /** Makes the dot fade in and out, e.g. while the AI is writing an answer. */
    thinking?: boolean
    /**
     * What screen readers say. Pass an empty string when visible text next to the mark
     * already says "myne": the mark is then hidden from screen readers (like <img alt="">).
     */
    label?: string
  }>(),
  { size: 32, thinking: false, label: 'myne' },
)

/*
 * Small icons look thin and blurry with the full-size stroke, so the lines get thicker as the
 * mark gets smaller. The numbers are in viewBox units (out of 48), not pixels. The dot grows
 * with the stroke so it keeps the same visual weight next to the thicker m.
 */
const strokeWidth = computed(() => {
  if (props.size >= 32) return 4.2
  if (props.size >= 20) return 5
  if (props.size >= 16) return 5.5
  return 7
})

const dotRadius = computed(() => {
  if (props.size >= 32) return 3.2
  if (props.size >= 20) return 3.8
  if (props.size >= 16) return 4
  return 5
})

const isDecorative = computed(() => props.label === '')
</script>

<template>
  <svg
    class="myne-mark"
    :class="{ 'myne-mark--thinking': thinking }"
    :width="size"
    :height="size"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    :role="isDecorative ? undefined : 'img'"
    :aria-label="isDecorative ? undefined : label"
    :aria-hidden="isDecorative ? 'true' : undefined"
  >
    <path
      d="M9 37V22a6.5 6.5 0 0 1 13 0v15M22 22a6.5 6.5 0 0 1 13 0v6"
      stroke="currentColor"
      :stroke-width="strokeWidth"
      stroke-linecap="round"
    />
    <circle class="myne-mark__dot" cx="35" cy="36.5" :r="dotRadius" />
  </svg>
</template>

<style scoped>
@layer components {
  .myne-mark {
    display: inline-block;
    flex-shrink: 0; /* keeps it square when it sits in a flex row next to text */
    vertical-align: middle;
  }

  .myne-mark__dot {
    /*
     * --brand-dot comes from tokens.css and switches with the theme. The hex fallback keeps the
     * mark correct even if it's rendered somewhere the tokens aren't loaded.
     */
    /* stylelint-disable-next-line color-no-hex -- brand fallback, the one allowed exception */
    fill: var(--brand-dot, #5eead4);
  }

  .myne-mark--thinking .myne-mark__dot {
    animation: myne-mark-think 1.2s ease-in-out infinite;
  }

  @keyframes myne-mark-think {
    0%,
    100% {
      opacity: 1;
    }

    50% {
      opacity: 0.5;
    }
  }

  /* People who ask their OS for less motion get a steady, dimmed dot instead of a pulse. */
  @media (prefers-reduced-motion: reduce) {
    .myne-mark--thinking .myne-mark__dot {
      animation: none;
      opacity: 0.6;
    }
  }

  /* Windows high contrast mode: use the system text color so the dot stays visible. */
  @media (forced-colors: active) {
    .myne-mark__dot {
      fill: CanvasText;
    }
  }
}
</style>
