import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// useTheme keeps module-level state, so each test loads a fresh copy of the module.
async function loadUseTheme() {
  vi.resetModules()
  const module = await import('../useTheme')
  return module
}

// jsdom has no matchMedia, so we fake the OS color-scheme setting.
function mockSystemPrefersLight(prefersLight: boolean) {
  const listeners: Array<(event: { matches: boolean }) => void> = []
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('light') ? prefersLight : !prefersLight,
    media: query,
    addEventListener: (_type: string, listener: (event: { matches: boolean }) => void) => {
      listeners.push(listener)
    },
    removeEventListener: () => {},
  }))
  return {
    changeSystemTo(light: boolean) {
      listeners.forEach((listener) => listener({ matches: light }))
    },
  }
}

describe('useTheme', () => {
  beforeEach(() => {
    localStorage.clear()
    delete document.documentElement.dataset.theme
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('defaults to dark when nothing is saved and the system has no light preference', async () => {
    mockSystemPrefersLight(false)
    const { useTheme } = await loadUseTheme()

    const { theme, isFollowingSystem } = useTheme()

    expect(theme.value).toBe('dark')
    expect(isFollowingSystem.value).toBe(true)
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('follows the system preference when nothing is saved', async () => {
    mockSystemPrefersLight(true)
    const { useTheme } = await loadUseTheme()

    expect(useTheme().theme.value).toBe('light')
  })

  it('reacts when the system preference changes', async () => {
    const system = mockSystemPrefersLight(false)
    const { useTheme } = await loadUseTheme()
    const { theme } = useTheme()

    system.changeSystemTo(true)

    expect(theme.value).toBe('light')
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('a saved choice wins over the system preference', async () => {
    mockSystemPrefersLight(true)
    const { useTheme, THEME_STORAGE_KEY } = await loadUseTheme()
    localStorage.setItem(THEME_STORAGE_KEY, 'dark')

    expect(useTheme().theme.value).toBe('dark')
  })

  it('toggleTheme switches the theme, updates <html> and remembers it', async () => {
    mockSystemPrefersLight(false)
    const { useTheme, THEME_STORAGE_KEY } = await loadUseTheme()
    const { theme, toggleTheme, isFollowingSystem } = useTheme()

    toggleTheme()

    expect(theme.value).toBe('light')
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
    expect(isFollowingSystem.value).toBe(false)
  })

  it('shares one state between every caller', async () => {
    mockSystemPrefersLight(false)
    const { useTheme } = await loadUseTheme()
    const header = useTheme()
    const footer = useTheme()

    header.setTheme('light')

    expect(footer.theme.value).toBe('light')
  })

  it('followSystem forgets the saved choice', async () => {
    mockSystemPrefersLight(false)
    const { useTheme, THEME_STORAGE_KEY } = await loadUseTheme()
    const { theme, setTheme, followSystem } = useTheme()
    setTheme('light')

    followSystem()

    expect(theme.value).toBe('dark')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull()
  })

  it('ignores an invalid saved value', async () => {
    mockSystemPrefersLight(false)
    const { useTheme, THEME_STORAGE_KEY } = await loadUseTheme()
    localStorage.setItem(THEME_STORAGE_KEY, 'purple')

    expect(useTheme().theme.value).toBe('dark')
  })
})
