<!--
  ColorSwatches: one square per color token, with its name and its live value.
  The value is read from the browser after mount, so it reflects the theme of the panel it sits in.
-->
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { colorTokens } from '../tokens-catalog'

const root = ref<HTMLElement | null>(null)
const values = ref<Record<string, string>>({})

onMounted(() => {
  if (!root.value) return
  const styles = getComputedStyle(root.value)
  for (const { token } of colorTokens) {
    values.value[token] = styles.getPropertyValue(token).trim().toUpperCase()
  }
})
</script>

<template>
  <ul ref="root" role="list" class="swatches">
    <li v-for="{ token, label } in colorTokens" :key="token" class="swatch">
      <span class="swatch__color" :style="{ backgroundColor: `var(${token})` }" />
      <span class="swatch__label">{{ label }}</span>
      <code class="swatch__meta">{{ values[token] }}</code>
      <code class="swatch__meta">{{ token }}</code>
    </li>
  </ul>
</template>

<style scoped>
.swatches {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
  gap: var(--space-3);
}

.swatch {
  display: grid;
  gap: var(--space-1);
}

.swatch__color {
  block-size: 64px;
  border: var(--line-thin) solid var(--color-border);
  border-radius: var(--radius-button);
}

.swatch__label {
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-medium);
}

.swatch__meta {
  color: var(--color-text-muted);
  font-size: var(--text-micro);
  overflow-wrap: anywhere;
}
</style>
