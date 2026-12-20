<!--
  AppLayout: the frame around every normal page: skip link, header, main content, footer.
  App.vue wraps the router's page in it, and fills the #chat slot with the chat feature
  (AskBar + ChatPanel). The chat is passed in, not imported, because shared/ never imports
  from features/.
-->
<script setup lang="ts">
import { ref } from 'vue'
import AppFooter from './AppFooter.vue'
import AppHeader from './AppHeader.vue'

defineProps<{
  /** Passed on to the header, which hides its chat button while the chat is open. */
  isChatOpen: boolean
}>()

const emit = defineEmits<{
  /** The header's "Ask Myne AI" button was clicked. */
  openChat: []
}>()

const mainRef = ref<HTMLElement | null>(null)

// "Skip to content" lets keyboard users jump past the header. We move focus ourselves instead
// of letting the browser follow href="#main", because that would also change the URL and
// trigger a router navigation.
function skipToContent(): void {
  mainRef.value?.focus()
}
</script>

<template>
  <div class="app-layout">
    <a href="#main" class="app-layout__skip-link" @click.prevent="skipToContent">
      Skip to content
    </a>

    <AppHeader :is-chat-open="isChatOpen" @open-chat="emit('openChat')" />

    <!-- tabindex="-1": can receive focus from the skip link, but isn't a Tab stop. -->
    <main id="main" ref="mainRef" tabindex="-1" class="app-layout__main">
      <slot />
    </main>

    <AppFooter />
    <!-- The chat UI (mobile AskBar + panel), provided by App.vue. -->
    <slot name="chat" />
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  flex-direction: column;
  min-block-size: 100dvh;

  /* Mobile: room at the bottom so the floating AskBar never covers the footer text. */
  padding-block-end: calc(var(--askbar-h) + var(--space-6));
}

.app-layout__main {
  flex: 1; /* pushes the footer to the bottom on short pages, like the 404 */
}

/* The focus outline is for things you can click. main only receives focus from the skip link. */
.app-layout__main:focus {
  outline: none;
}

/* Hidden off-screen until it gets keyboard focus, then it appears top-left. */
.app-layout__skip-link {
  position: fixed;
  inset-block-start: var(--space-3);
  inset-inline-start: var(--space-3);
  z-index: var(--z-chat);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-button);
  background-color: var(--color-text);
  color: var(--color-on-primary);
  font-weight: var(--font-weight-semibold);
  text-decoration: none;
  transform: translateY(-200%);
}

.app-layout__skip-link:focus-visible {
  transform: none;
}

/* 768px = MOBILE_BREAKPOINT_PX in shared/config/site.ts */
@media (width >= 768px) {
  .app-layout {
    padding-block-end: 0;
  }
}
</style>
