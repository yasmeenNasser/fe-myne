<!--
  MobileMenu: the panel that drops down under the header when you tap ☰ (phones only).
  Nav links, then a "Theme" row with a Dark / Light switch.
  AppHeader owns the open/close state, focus handling and scroll lock; this file only displays.
-->
<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { NavLink } from '@/shared/config/site'
import { useTheme, type Theme } from '@/shared/composables/useTheme'

defineProps<{
  links: readonly NavLink[]
  /** Id of the section on screen (no "#"), to highlight its link. */
  activeId: string | null
}>()

const emit = defineEmits<{
  /** A link was clicked: the header closes the menu (and scrolls if needed). */
  navigate: [hash: string]
}>()

const { theme, setTheme } = useTheme()

const THEME_OPTIONS: { value: Theme; label: string }[] = [
  { value: 'dark', label: 'Dark' },
  { value: 'light', label: 'Light' },
]
</script>

<template>
  <div class="mobile-menu">
    <nav aria-label="Main">
      <ul role="list" class="mobile-menu__links">
        <li v-for="link in links" :key="link.hash">
          <RouterLink
            :to="{ path: '/', hash: link.hash }"
            class="mobile-menu__link"
            :class="{ 'mobile-menu__link--active': activeId === link.hash.slice(1) }"
            :aria-current="activeId === link.hash.slice(1) ? 'location' : undefined"
            @click="emit('navigate', link.hash)"
          >
            {{ link.label }}
          </RouterLink>
        </li>
      </ul>
    </nav>

    <div class="mobile-menu__theme">
      <span id="mobile-menu-theme-label">Theme</span>
      <!-- Two buttons acting as a switch: aria-pressed tells screen readers which one is on. -->
      <div role="group" aria-labelledby="mobile-menu-theme-label" class="mobile-menu__switch">
        <button
          v-for="option in THEME_OPTIONS"
          :key="option.value"
          type="button"
          class="mobile-menu__switch-option"
          :aria-pressed="theme === option.value"
          @click="setTheme(option.value)"
        >
          {{ option.label }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mobile-menu {
  /* Sits right under the header, full width; scrolls on its own if the screen is short. */
  position: absolute;
  inset-inline: 0;
  inset-block-start: 100%;
  max-block-size: calc(100dvh - var(--header-h));
  overflow-y: auto;
  padding-block: var(--space-2) var(--space-6);
  padding-inline: var(--container-padding);
  border-block-end: var(--line-thin) solid var(--color-divider);
  background-color: var(--color-bg);
}

.mobile-menu__links {
  padding: 0;
  list-style: none;
}

.mobile-menu__link {
  display: flex;
  align-items: center;
  min-block-size: var(--space-12);
  border-block-end: var(--line-thin) solid var(--color-divider);
  color: var(--color-text-muted);
  font-family: var(--font-display);
  font-size: var(--text-h3);
  font-weight: var(--font-weight-medium);
  text-decoration: none;
}

.mobile-menu__link:hover,
.mobile-menu__link--active {
  color: var(--color-text);
}

.mobile-menu__theme {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-block-size: var(--space-12);
  margin-block-start: var(--space-2);
  color: var(--color-text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-label);
}

.mobile-menu__switch {
  display: inline-flex;
  padding: var(--space-1);
  border: var(--line-thin) solid var(--color-border);
  border-radius: var(--radius-full);
}

.mobile-menu__switch-option {
  min-block-size: 36px;
  padding-inline: var(--space-4);
  border-radius: var(--radius-full);
  color: var(--color-text-muted);
  font-family: var(--font-body);
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-semibold);
}

.mobile-menu__switch-option[aria-pressed='true'] {
  background-color: var(--color-surface-chip);
  color: var(--color-text);
}

/* 768px = MOBILE_BREAKPOINT_PX in shared/config/site.ts */
@media (width >= 768px) {
  .mobile-menu {
    display: none;
  }
}
</style>
