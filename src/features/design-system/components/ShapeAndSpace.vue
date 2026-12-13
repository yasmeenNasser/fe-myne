<!-- ShapeAndSpace: gradients, soft fills and glow, radius, spacing and the background grid. -->
<script setup lang="ts">
import { radiusTokens, spaceTokens } from '../tokens-catalog'
</script>

<template>
  <div class="shape">
    <div class="shape__row">
      <figure class="sample">
        <div class="gradient-bar" />
        <figcaption><code>--gradient-aurora</code></figcaption>
      </figure>
      <p class="aurora-word text-aurora">moodboard</p>
    </div>

    <div class="shape__row">
      <figure class="sample">
        <div class="soft-box soft-box--accent" />
        <figcaption><code>--color-accent-soft</code> + glow</figcaption>
      </figure>
      <figure class="sample">
        <div class="soft-box soft-box--ai" />
        <figcaption><code>--color-ai-soft</code> + glow</figcaption>
      </figure>
      <figure class="sample">
        <div class="status-dot" />
        <figcaption><code>--color-status</code></figcaption>
      </figure>
    </div>

    <div class="shape__row shape__row--end">
      <figure v-for="{ token, label } in radiusTokens" :key="token" class="sample">
        <div class="radius-box" :style="{ borderRadius: `var(${token})` }" />
        <figcaption>{{ label }}</figcaption>
      </figure>
    </div>

    <div class="shape__row shape__row--end">
      <figure v-for="{ token, label } in spaceTokens" :key="token" class="sample">
        <div class="space-bar" :style="{ inlineSize: `var(${token})` }" />
        <figcaption>{{ label }}</figcaption>
      </figure>
    </div>

    <div class="grid-sample bg-grid">
      <code>.bg-grid · 48px cells · border at 35%</code>
    </div>
  </div>
</template>

<style scoped>
.shape {
  display: grid;
  gap: var(--space-12);
}

.shape__row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-6);
  align-items: center;
}

.shape__row--end {
  align-items: end;
}

.sample {
  display: grid;
  gap: var(--space-2);
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-micro);
}

.gradient-bar {
  inline-size: 280px;
  block-size: 56px;
  border-radius: var(--radius-button);
  background-image: var(--gradient-aurora);
}

.aurora-word {
  font-family: var(--font-display);
  font-size: var(--text-h2);
  font-weight: var(--font-weight-semibold);
  letter-spacing: var(--tracking-tight);
}

.soft-box {
  inline-size: 64px;
  block-size: 64px;
  border-radius: var(--radius-button);
}

.soft-box--accent {
  background-color: var(--color-accent-soft);
  box-shadow: var(--shadow-glow-accent);
}

.soft-box--ai {
  background-color: var(--color-ai-soft);
  box-shadow: var(--shadow-glow-ai);
}

.status-dot {
  inline-size: var(--space-3);
  block-size: var(--space-3);
  border-radius: var(--radius-full);
  background-color: var(--color-status);
}

.radius-box {
  inline-size: 72px;
  block-size: 72px;
  border: var(--line-thin) solid var(--color-accent);
  background-color: var(--color-surface-qms);
}

.space-bar {
  block-size: var(--space-6);
  background-color: var(--color-accent);
}

.grid-sample {
  display: grid;
  place-items: center;
  block-size: 192px;
  border: var(--line-thin) solid var(--color-border);
  border-radius: var(--radius-card);
  color: var(--color-text-muted);
  font-size: var(--text-micro);
}
</style>
