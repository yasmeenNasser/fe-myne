import { afterEach, describe, expect, it, vi } from 'vitest'
import { START_LOCATION, type RouteLocationNormalized } from 'vue-router'
import { scrollBehavior } from '../scrollBehavior'

// Only the fields scrollBehavior reads.
function location(hash = ''): RouteLocationNormalized {
  return { hash, path: '/' } as RouteLocationNormalized
}

function mockReducedMotion(reduced: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: reduced, media: query }))
}

describe('scrollBehavior', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    document.documentElement.style.removeProperty('--header-h')
  })

  it('restores the saved position on back/forward', () => {
    const result = scrollBehavior(location('#work'), location(), { left: 0, top: 500 })

    expect(result).toEqual({ left: 0, top: 500 })
  })

  it('smooth-scrolls to the hash, offset by the header height', () => {
    mockReducedMotion(false)
    document.documentElement.style.setProperty('--header-h', '72px')

    const result = scrollBehavior(location('#work'), location(), null)

    expect(result).toEqual({ el: '#work', top: 72, behavior: 'smooth' })
  })

  it('jumps without animation when reduced motion is on', () => {
    mockReducedMotion(true)

    const result = scrollBehavior(location('#work'), location(), null)

    expect(result).toMatchObject({ behavior: 'auto' })
  })

  it('jumps without animation on the first page load (deep link)', () => {
    mockReducedMotion(false)

    const result = scrollBehavior(location('#experience'), START_LOCATION, null)

    expect(result).toMatchObject({ el: '#experience', behavior: 'auto' })
  })

  it('goes to the top for a page without a hash', () => {
    expect(scrollBehavior(location(), location('#work'), null)).toEqual({ top: 0 })
  })
})
