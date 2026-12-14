<!--
  AppFooter: the one-line footer at the bottom of every page. Rendered by AppLayout.
  Desktop: one row (credits left, tech stack right). Mobile: two centered lines.
-->
<script setup lang="ts">
// Worked out when the page loads, so the © year never needs a manual update.
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="app-footer">
    <div class="app-footer__inner container">
      <p>
        © {{ currentYear }} Myne Official. Designed &amp; built by Yasmeen · Cyberjaya, Malaysia.
      </p>
      <p class="app-footer__stack">Vue · Python · FastAPI · OpenAI</p>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  border-block-start: var(--line-thin) solid var(--color-divider);
  color: var(--color-text-muted);
  font-size: var(--text-micro);
}

.app-footer__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  padding-block: var(--space-10);
  text-align: center;
}

.app-footer__stack {
  font-family: var(--font-mono);
}

/* 768px = MOBILE_BREAKPOINT_PX in shared/config/site.ts */
@media (width >= 768px) {
  .app-footer__inner {
    flex-direction: row;
    justify-content: space-between;
    text-align: start;
  }
}
</style>
