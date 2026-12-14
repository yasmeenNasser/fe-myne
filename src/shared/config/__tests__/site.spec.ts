import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { NAV_LINKS, THEME_STORAGE_KEY } from '../site'

describe('site config', () => {
  // public/theme-init.js can't import TypeScript, so it repeats the key by hand.
  // If they drift apart, the saved theme would flash wrong on every page load.
  it('theme-init.js uses the same storage key as useTheme', () => {
    // Vitest runs from the project root (see vitest.config.ts), so this path is relative to it.
    const scriptPath = resolve(process.cwd(), 'public/theme-init.js')
    const script = readFileSync(scriptPath, 'utf8')

    expect(script).toContain(`localStorage.getItem('${THEME_STORAGE_KEY}')`)
  })

  it('every nav link points at a unique #hash', () => {
    const hashes = NAV_LINKS.map((link) => link.hash)

    expect(new Set(hashes).size).toBe(hashes.length)
    hashes.forEach((hash) => expect(hash).toMatch(/^#[a-z-]+$/))
  })
})
