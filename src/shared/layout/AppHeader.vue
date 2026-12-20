<!--
  AppHeader: the sticky bar at the top of every page. Rendered by AppLayout.
  Desktop: logo · nav links · theme toggle · "Ask Myne AI" pill.
  Mobile (under 768px): logo · ☰ button, which opens MobileMenu.
  The chat lives in features/chat, which shared/ may not import. So the header only gets told
  whether the chat is open (prop) and asks to open it (event); App.vue does the actual opening.
-->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { BaseButton, MyneLogo, MyneMark } from '@/shared/components'
import { useActiveSection } from '@/shared/composables/useActiveSection'
import { useFocusTrap } from '@/shared/composables/useFocusTrap'
import { useScrollLock } from '@/shared/composables/useScrollLock'
import { CHAT_CTA_LABEL, MOBILE_BREAKPOINT_PX, NAV_LINKS, type NavLink } from '@/shared/config/site'
import { scrollToSection } from '@/shared/utils/scroll'
import MobileMenu from './MobileMenu.vue'
import ThemeToggle from './ThemeToggle.vue'

const props = defineProps<{
  /** Hides the "Ask Myne AI" pill while the chat panel is open. */
  isChatOpen: boolean
}>()

const emit = defineEmits<{
  /** The "Ask Myne AI" pill was clicked. */
  openChat: []
}>()

const route = useRoute()

// ─── Active link: which section is on screen ───
const sectionIds = NAV_LINKS.map((link) => link.hash.slice(1))
const { activeId } = useActiveSection(sectionIds, () => route.path)

function isActive(link: NavLink): boolean {
  return activeId.value === link.hash.slice(1)
}

// The router ignores a link to the URL you're already on, so clicking "Work" while the URL
// is already /#work would do nothing. In that case we scroll ourselves.
function handleNavClick(hash: string): void {
  if (route.path === '/' && route.hash === hash) scrollToSection(hash)
}

// ─── Mobile menu ───
const headerRef = ref<HTMLElement | null>(null)
const menuButtonRef = ref<HTMLButtonElement | null>(null)
const isMenuOpen = ref(false)

function closeMenu(): void {
  isMenuOpen.value = false
}

function handleMobileNavigate(hash: string): void {
  closeMenu()
  handleNavClick(hash)
}

// The trap covers the whole header so the ☰ button (to close) stays reachable with Tab.
useFocusTrap(headerRef, isMenuOpen, {
  initialFocus: () => headerRef.value?.querySelector<HTMLElement>('#mobile-menu a'),
  onEscape: closeMenu,
  returnFocus: () => menuButtonRef.value,
})
useScrollLock(isMenuOpen)

// Close the menu whenever the page changes (back button, logo click, …).
watch(() => route.fullPath, closeMenu)

// ─── Scroll and screen-size listeners ───
const isScrolled = ref(false)

function updateScrolled(): void {
  isScrolled.value = window.scrollY > 0
}

// If the window grows to desktop size while the menu is open, close it: otherwise the
// (now hidden) menu would keep the page scroll-locked.
const desktopQuery = window.matchMedia?.(`(width >= ${MOBILE_BREAKPOINT_PX}px)`)

function closeMenuOnDesktop(event: MediaQueryListEvent): void {
  if (event.matches) closeMenu()
}

onMounted(() => {
  updateScrolled()
  // passive: tells the browser we never block scrolling, so scrolling stays smooth.
  window.addEventListener('scroll', updateScrolled, { passive: true })
  desktopQuery?.addEventListener('change', closeMenuOnDesktop)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateScrolled)
  desktopQuery?.removeEventListener('change', closeMenuOnDesktop)
})
</script>

<template>
  <header
    ref="headerRef"
    class="app-header"
    :class="{ 'app-header--scrolled': isScrolled, 'app-header--menu-open': isMenuOpen }"
  >
    <div class="app-header__inner container">
      <RouterLink
        :to="{ path: '/', hash: '#top' }"
        class="app-header__logo"
        @click="handleNavClick('#top')"
      >
        <MyneLogo size="sm" />
        <span class="visually-hidden">, home</span>
      </RouterLink>

      <!-- Desktop only -->
      <nav class="app-header__nav" aria-label="Main">
        <ul role="list" class="app-header__links">
          <li v-for="link in NAV_LINKS" :key="link.hash">
            <RouterLink
              :to="{ path: '/', hash: link.hash }"
              class="app-header__link"
              :class="{ 'app-header__link--active': isActive(link) }"
              :aria-current="isActive(link) ? 'location' : undefined"
              @click="handleNavClick(link.hash)"
            >
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <!-- Desktop only -->
      <div class="app-header__actions">
        <ThemeToggle />
        <!-- v-show (not v-if) keeps the button in the page, so focus can return to it on close. -->
        <BaseButton
          v-show="!props.isChatOpen"
          variant="ai"
          class="app-header__chat"
          @click="emit('openChat')"
        >
          <MyneMark :size="16" label="" />
          {{ CHAT_CTA_LABEL }}
        </BaseButton>
      </div>

      <!-- Mobile only -->
      <button
        ref="menuButtonRef"
        type="button"
        class="app-header__menu-button"
        aria-label="Menu"
        :aria-expanded="isMenuOpen"
        aria-controls="mobile-menu"
        @click="isMenuOpen = !isMenuOpen"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            v-if="isMenuOpen"
            d="M6 6l12 12M18 6L6 18"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
          />
          <path
            v-else
            d="M6 9h12M6 15h12"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
          />
        </svg>
      </button>
    </div>

    <MobileMenu
      v-show="isMenuOpen"
      id="mobile-menu"
      :links="NAV_LINKS"
      :active-id="activeId"
      @navigate="handleMobileNavigate"
    />
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  inset-block-start: 0;
  z-index: var(--z-header);
  border-block-end: var(--line-thin) solid var(--color-divider);
  transition: background-color var(--duration-base) var(--ease-standard);
}

/* Once the page scrolls, content slides under the header: blur it so the links stay readable. */
.app-header--scrolled {
  background-color: var(--color-header-scrolled);
  backdrop-filter: blur(12px);
}

.app-header--menu-open {
  background-color: var(--color-bg);
}

.app-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-6);
  block-size: var(--header-h);
}

.app-header__logo {
  display: inline-flex;
  align-items: center;
  min-block-size: var(--hit-target-min);
  text-decoration: none;
}

.app-header__nav,
.app-header__actions {
  display: none;
}

.app-header__links {
  display: flex;
  gap: var(--space-6);
  padding: 0;
  list-style: none;
}

.app-header__link {
  color: var(--color-text-muted);
  font-size: var(--text-body-sm);
  font-weight: var(--font-weight-medium);
  text-decoration: none;
  transition: color var(--duration-fast) var(--ease-standard);
}

.app-header__link:hover,
.app-header__link--active {
  color: var(--color-text);
}

.app-header__chat {
  min-block-size: var(--space-10);
  padding-inline: var(--space-4);
  border-radius: var(--radius-full);
  font-size: var(--text-body-sm);
}

.app-header__menu-button {
  display: grid;
  place-items: center;
  inline-size: var(--hit-target-min);
  block-size: var(--hit-target-min);
  border: var(--line-thin) solid var(--color-border);
  border-radius: var(--radius-button);
  color: var(--color-text);
}

.app-header__menu-button svg {
  inline-size: 22px;
  block-size: 22px;
}

/* 768px = MOBILE_BREAKPOINT_PX in shared/config/site.ts */
@media (width >= 768px) {
  .app-header__nav {
    display: block;
    margin-inline-start: auto;
  }

  .app-header__actions {
    display: flex;
    align-items: center;
    gap: var(--space-3);
  }

  .app-header__menu-button {
    display: none;
  }
}
</style>
