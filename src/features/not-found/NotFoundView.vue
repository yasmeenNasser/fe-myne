<!--
  NotFoundView: friendly 404 page, shown by the router's catch-all route for unknown URLs.
-->
<script setup lang="ts">
import { BaseButton, BaseSectionLabel } from '@/shared/components'
</script>

<template>
  <section class="not-found container" aria-labelledby="not-found-heading">
    <BaseSectionLabel label="404" />
    <h1 id="not-found-heading" class="not-found__heading">This page wandered off.</h1>
    <p class="not-found__text">
      The link might be old or mistyped. Everything lives on the home page.
    </p>
    <BaseButton :to="{ path: '/', hash: '#top' }">Back home</BaseButton>
  </section>
</template>

<style scoped>
.not-found {
  display: grid;
  justify-items: start;
  align-content: center;
  gap: var(--space-6);
  min-block-size: 60vh;
  padding-block: var(--section-padding-top);
}

.not-found__heading {
  font-size: var(--text-h2);
  line-height: var(--leading-h2);
}

.not-found__text {
  max-inline-size: 48ch;
  color: var(--color-text-muted);
  font-size: var(--text-body-lg);
}
</style>
