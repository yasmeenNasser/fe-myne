import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { THEME_STORAGE_KEY } from '@/shared/config/site'

// useTheme keeps module-level state, so each test loads a fresh copy of the module.
async function loadUseTheme() {
  vi.resetModules()
  const module = await import('../useTheme')
  return module.useTheme
}

// Pretends the OS asks for light mode, to prove we ignore it.
function mockSystemPrefersLight() {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('light'),
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
}

describe('useTheme', () => {
  beforeEach(() => {
    localStorage.clear()
    delete document.documentElement.dataset.theme
    document.documentElement.className = ''
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  it('defaults to dark for first-time visitors', async () => {
    const useTheme = await loadUseTheme()

    expect(useTheme().theme.value).toBe('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('ignores the OS light preference', async () => {
    mockSystemPrefersLight()
    const useTheme = await loadUseTheme()

    expect(useTheme().theme.value).toBe('dark')
  })

  it('reuses the saved choice on the next visit', async () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'light')
    const useTheme = await loadUseTheme()

    expect(useTheme().theme.value).toBe('light')
  })

  it('toggleTheme switches the theme, updates <html> and remembers it', async () => {
    const useTheme = await loadUseTheme()
    const { theme, toggleTheme } = useTheme()

    toggleTheme()

    expect(theme.value).toBe('light')
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
  })

  it('fades colors only for a moment while switching', async () => {
    vi.useFakeTimers()
    const useTheme = await loadUseTheme()

    useTheme().toggleTheme()
    expect(document.documentElement.classList.contains('theme-transition')).toBe(true)

    vi.runAllTimers()
    expect(document.documentElement.classList.contains('theme-transition')).toBe(false)
  })

  it('shares one state between every caller', async () => {
    const useTheme = await loadUseTheme()
    const header = useTheme()
    const footer = useTheme()

    header.setTheme('light')

    expect(footer.theme.value).toBe('light')
  })

  it('ignores an invalid saved value', async () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'purple')
    const useTheme = await loadUseTheme()

    expect(useTheme().theme.value).toBe('dark')
  })

  it('still works when localStorage throws (private mode)', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    const useTheme = await loadUseTheme()
    const { theme, toggleTheme } = useTheme()

    expect(theme.value).toBe('dark')
    expect(() => toggleTheme()).not.toThrow()
    expect(theme.value).toBe('light')

    vi.restoreAllMocks()
  })
})
