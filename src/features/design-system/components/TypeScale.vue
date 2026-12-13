<!-- TypeScale: every step of the type scale, with its spec next to a real example. -->
<script setup lang="ts">
import { typeScale } from '../tokens-catalog'
</script>

<template>
  <dl class="type-scale">
    <div v-for="row in typeScale" :key="row.name" class="type-scale__row">
      <dt class="type-scale__name">{{ row.name }}</dt>
      <dd class="type-scale__spec">{{ row.spec }}</dd>
      <dd :class="row.className">{{ row.example }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.type-scale__row {
  display: grid;
  grid-template-columns: 80px minmax(0, 220px) 1fr;
  gap: var(--space-6);
  align-items: baseline;
  padding-block: var(--space-4);
  border-block-end: var(--line-thin) solid var(--color-divider);
}

.type-scale__name {
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: var(--text-label);
}

.type-scale__spec {
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-micro);
}

.type-display,
.type-h2,
.type-h3 {
  font-family: var(--font-display);
  font-weight: var(--font-weight-semibold);
}

.type-display {
  font-size: var(--text-display);
  line-height: var(--leading-display);
  letter-spacing: var(--tracking-tight);
}

.type-h2 {
  font-size: var(--text-h2);
  line-height: var(--leading-h2);
  letter-spacing: var(--tracking-tight);
}

.type-h3 {
  font-size: var(--text-h3);
  line-height: var(--leading-h3);
}

.type-body-lg {
  color: var(--color-text-secondary);
  font-size: var(--text-body-lg);
}

.type-body {
  color: var(--color-text-secondary);
  font-size: var(--text-body);
}

.type-body-sm {
  color: var(--color-text-secondary);
  font-size: var(--text-body-sm);
}

.type-label,
.type-micro {
  font-family: var(--font-mono);
  line-height: var(--leading-label);
}

.type-label {
  color: var(--color-accent);
  font-size: var(--text-label);
}

.type-micro {
  color: var(--color-text-muted);
  font-size: var(--text-micro);
  letter-spacing: var(--tracking-micro);
  text-transform: uppercase;
}

@media (width < 720px) {
  .type-scale__row {
    grid-template-columns: 1fr;
    gap: var(--space-1);
  }
}
</style>
