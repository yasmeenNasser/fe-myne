<!--
  BaseButton: the app's one button. Three variants from the style guide:
    primary   (near-white fill)    "See my work"
    secondary (outline)            "Get in touch"
    ai        (cyan fill)          "Ask myne AI": cyan is reserved for AI actions
  Renders a <button>, an <a> (href) or a <RouterLink> (to), so it also works for navigation.
-->
<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, type RouteLocationRaw } from 'vue-router'

export type ButtonVariant = 'primary' | 'secondary' | 'ai'

const props = withDefaults(
  defineProps<{
    variant?: ButtonVariant
    /** Internal app link: renders a RouterLink. */
    to?: RouteLocationRaw
    /** External link: renders an <a>. */
    href?: string
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    /** Shows a spinner, blocks clicks and tells screen readers the button is busy. */
    loading?: boolean
  }>(),
  { variant: 'primary', type: 'button', disabled: false, loading: false },
)

const isInactive = computed(() => props.disabled || props.loading)

// Which element to render. Links can't be truly "disabled" in HTML,
// so an inactive link falls back to a disabled <button>.
const tag = computed(() => {
  if (isInactive.value) return 'button'
  if (props.to) return RouterLink
  if (props.href) return 'a'
  return 'button'
})

// Only pass the attributes that make sense for the chosen element.
const elementAttrs = computed(() => {
  if (tag.value === RouterLink) return { to: props.to }
  if (tag.value === 'a') return { href: props.href }
  return { type: props.type, disabled: isInactive.value }
})
</script>

<template>
  <component
    :is="tag"
    v-bind="elementAttrs"
    class="base-button"
    :class="`base-button--${variant}`"
    :aria-busy="loading || undefined"
  >
    <span v-if="loading" class="base-button__spinner" aria-hidden="true" />
    <slot />
  </component>
</template>

<style scoped>
@layer components {
  .base-button {
    /* Local names for the colors each variant swaps out */
    --button-bg: transparent;
    --button-text: var(--color-text);
    --button-border: transparent;

    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-2);
    min-block-size: var(--hit-target-min);
    padding-block: var(--space-3);
    padding-inline: var(--space-6);
    border: var(--line-thin) solid var(--button-border);
    border-radius: var(--radius-button);
    background-color: var(--button-bg);
    color: var(--button-text);
    font-family: var(--font-body);
    font-size: var(--text-body);
    font-weight: var(--font-weight-semibold);
    line-height: 1;
    text-decoration: none;
    white-space: nowrap;
    transition:
      background-color var(--duration-fast) var(--ease-standard),
      border-color var(--duration-fast) var(--ease-standard),
      box-shadow var(--duration-fast) var(--ease-standard);
  }

  .base-button--primary {
    --button-bg: var(--color-text);
    --button-text: var(--color-on-primary);
  }

  .base-button--primary:hover:not(:disabled) {
    --button-bg: color-mix(in srgb, var(--color-text) 88%, var(--color-bg));
  }

  .base-button--secondary {
    --button-border: var(--color-border);
  }

  .base-button--secondary:hover:not(:disabled) {
    --button-border: var(--color-text-muted);
    --button-bg: var(--color-surface-chip);
  }

  .base-button--ai {
    --button-bg: var(--color-ai);
    --button-text: var(--color-on-ai);
  }

  .base-button--ai:hover:not(:disabled) {
    box-shadow: var(--shadow-glow-ai);
  }

  .base-button:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .base-button[aria-busy='true'] {
    cursor: progress;
  }

  .base-button__spinner {
    inline-size: 1em;
    block-size: 1em;
    border: var(--line-thick) solid currentcolor;
    border-inline-end-color: transparent;
    border-radius: var(--radius-full);
    animation: base-button-spin 0.7s linear infinite;
  }

  /* With reduced motion the spinner pulses slowly instead of spinning. */
  @media (prefers-reduced-motion: reduce) {
    .base-button__spinner {
      animation: base-button-pulse 1.5s ease-in-out infinite;
    }
  }

  /* Forced colors removes fills, so give every variant a visible border. */
  @media (forced-colors: active) {
    .base-button {
      border-color: ButtonText;
    }
  }

  @keyframes base-button-spin {
    to {
      transform: rotate(1turn);
    }
  }

  @keyframes base-button-pulse {
    50% {
      opacity: 0.4;
    }
  }
}
</style>
