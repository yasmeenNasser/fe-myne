<!--
  BaseChip: small rounded labels.
    suggestion: clickable (e.g. a suggested question for the AI). `selected` gives the
                "active chip" look (cyan) and tells screen readers it's pressed.
    tool:       static, not clickable (e.g. a skill or tool name like "Figma").
-->
<script setup lang="ts">
export type ChipVariant = 'suggestion' | 'tool'

withDefaults(
  defineProps<{
    variant?: ChipVariant
    /** Only for `suggestion`: shows the active/selected style. */
    selected?: boolean
  }>(),
  { variant: 'suggestion', selected: false },
)
</script>

<template>
  <button
    v-if="variant === 'suggestion'"
    type="button"
    class="base-chip base-chip--suggestion"
    :aria-pressed="selected"
  >
    <slot />
  </button>
  <span v-else class="base-chip base-chip--tool">
    <slot />
  </span>
</template>

<style scoped>
@layer components {
  .base-chip {
    position: relative;
    display: inline-flex;
    align-items: center;
    padding-block: var(--space-1);
    padding-inline: var(--space-3);
    font-family: var(--font-body);
    font-size: var(--text-body-sm);
    font-weight: var(--font-weight-medium);
    line-height: var(--leading-body);
    white-space: nowrap;
  }

  .base-chip--suggestion {
    border: var(--line-thin) solid var(--color-border);
    border-radius: var(--radius-full);
    background-color: var(--color-surface-chip);
    color: var(--color-text);
    transition:
      border-color var(--duration-fast) var(--ease-standard),
      background-color var(--duration-fast) var(--ease-standard);
  }

  /*
   * The chip looks ~32px tall, but this invisible layer grows the clickable
   * area to 44px so it's easy to tap on a phone.
   */
  .base-chip--suggestion::before {
    content: '';
    position: absolute;
    inset-inline: 0;
    inset-block: 50%;
    min-block-size: var(--hit-target-min);
    translate: 0 -50%;
  }

  .base-chip--suggestion:hover {
    border-color: var(--color-text-muted);
  }

  .base-chip--suggestion[aria-pressed='true'] {
    border-color: var(--color-ai);
    background-color: var(--color-ai-soft);
    color: var(--color-ai-strong);
  }

  .base-chip--tool {
    border-radius: var(--radius-pill);
    background-color: var(--color-surface-chip);
    color: var(--color-text-secondary);
  }

  @media (forced-colors: active) {
    .base-chip {
      border: var(--line-thin) solid CanvasText;
    }

    .base-chip--suggestion[aria-pressed='true'] {
      border-color: Highlight;
      border-width: var(--line-thick);
    }
  }
}
</style>
