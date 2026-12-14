// useTheme: read and change the dark/light theme from any component.
// First-time visitors get DARK (we deliberately ignore the OS setting). Once someone picks a
// theme, it's saved in localStorage and reused on the next visit.
// public/theme-init.js applies the same rule before Vue starts, to avoid a flash of the wrong theme.

import { computed, ref, watch, type ComputedRef } from 'vue'
import { THEME_STORAGE_KEY } from '@/shared/config/site'

export type Theme = 'dark' | 'light'

const DEFAULT_THEME: Theme = 'dark'

/** Must be at least --duration-theme (200ms) so the fade can finish before the class is removed. */
const THEME_FADE_MS = 250
const THEME_TRANSITION_CLASS = 'theme-transition'

// This lives OUTSIDE the function on purpose: every component that calls useTheme()
// shares the same state (like a tiny Pinia store), so a toggle in the header
// updates every other place that reads the theme.
const theme = ref<Theme>(DEFAULT_THEME)
let isInitialized = false
let fadeTimer: ReturnType<typeof setTimeout> | undefined

function isTheme(value: unknown): value is Theme {
  return value === 'dark' || value === 'light'
}

// localStorage can throw (private mode, blocked storage), so reads and writes are guarded.
function readSavedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY)
    return isTheme(value) ? value : null
  } catch {
    return null
  }
}

function writeSavedTheme(value: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, value)
  } catch {
    // Storage unavailable: the theme still works for this visit, it just isn't remembered.
  }
}

// Turns on the color fade from base.css for a moment, then turns it off again.
function fadeColorsBriefly(): void {
  const root = document.documentElement
  root.classList.add(THEME_TRANSITION_CLASS)
  clearTimeout(fadeTimer)
  fadeTimer = setTimeout(() => root.classList.remove(THEME_TRANSITION_CLASS), THEME_FADE_MS)
}

function initialize(): void {
  if (isInitialized) return
  isInitialized = true

  theme.value = readSavedTheme() ?? DEFAULT_THEME

  // The single place that writes to the DOM: whenever the theme changes, update <html>.
  watch(
    theme,
    (value) => {
      document.documentElement.dataset.theme = value
    },
    { immediate: true, flush: 'sync' },
  )
}

export interface UseThemeReturn {
  /** The theme currently shown. */
  theme: ComputedRef<Theme>
  setTheme: (value: Theme) => void
  toggleTheme: () => void
}

export function useTheme(): UseThemeReturn {
  initialize()

  function setTheme(value: Theme): void {
    if (value === theme.value) return
    fadeColorsBriefly()
    theme.value = value
    writeSavedTheme(value)
  }

  function toggleTheme(): void {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  return {
    // computed() makes it read-only for callers: they must use setTheme/toggleTheme.
    theme: computed(() => theme.value),
    setTheme,
    toggleTheme,
  }
}
