// useTheme: read and change the dark/light theme from any component.
// The choice is saved in localStorage; with no saved choice we follow the OS setting.
// public/theme-init.js applies the same logic before Vue starts, to avoid a flash of the wrong theme.

import { computed, ref, watch, type ComputedRef } from 'vue'

export type Theme = 'dark' | 'light'

// Keep in sync with public/theme-init.js
export const THEME_STORAGE_KEY = 'myne-theme'

const LIGHT_SCHEME_QUERY = '(prefers-color-scheme: light)'

// These live OUTSIDE the function on purpose: every component that calls useTheme()
// shares the same state (like a tiny Pinia store), so a toggle in the header
// updates every other place that reads the theme.
const savedTheme = ref<Theme | null>(null)
const systemTheme = ref<Theme>('dark')
const theme = computed<Theme>(() => savedTheme.value ?? systemTheme.value)
let isInitialized = false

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

function writeSavedTheme(value: Theme | null): void {
  try {
    if (value === null) {
      localStorage.removeItem(THEME_STORAGE_KEY)
    } else {
      localStorage.setItem(THEME_STORAGE_KEY, value)
    }
  } catch {
    // Storage unavailable: the theme still works for this visit, it just isn't remembered.
  }
}

function initialize(): void {
  if (isInitialized) return
  isInitialized = true

  savedTheme.value = readSavedTheme()

  // matchMedia lets us read (and listen to) the OS dark/light setting.
  const lightSchemeQuery = window.matchMedia?.(LIGHT_SCHEME_QUERY)
  if (lightSchemeQuery) {
    systemTheme.value = lightSchemeQuery.matches ? 'light' : 'dark'
    lightSchemeQuery.addEventListener('change', (event) => {
      systemTheme.value = event.matches ? 'light' : 'dark'
    })
  }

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
  /** True when no choice is saved and we follow the OS setting. */
  isFollowingSystem: ComputedRef<boolean>
  setTheme: (value: Theme) => void
  toggleTheme: () => void
  /** Forget the saved choice and go back to the OS setting. */
  followSystem: () => void
}

export function useTheme(): UseThemeReturn {
  initialize()

  function setTheme(value: Theme): void {
    savedTheme.value = value
    writeSavedTheme(value)
  }

  function toggleTheme(): void {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  function followSystem(): void {
    savedTheme.value = null
    writeSavedTheme(null)
  }

  return {
    theme,
    isFollowingSystem: computed(() => savedTheme.value === null),
    setTheme,
    toggleTheme,
    followSystem,
  }
}
