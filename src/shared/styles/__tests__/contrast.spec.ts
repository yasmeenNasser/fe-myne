// Accessibility guard: checks that every text/background pair we actually use meets
// WCAG AA contrast, in both themes. It reads the real colors from tokens.css, so
// changing the palette to something unreadable makes this test (and CI) fail.

import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

// Read the file from disk (Vitest replaces CSS imports with an empty string, even with ?raw).
// Tests run from the project root (see vitest.config.ts), so the path starts there.
const tokensCss = readFileSync(resolve(process.cwd(), 'src/shared/styles/tokens.css'), 'utf8')

type Theme = 'dark' | 'light'
type Rgb = [number, number, number]

// WCAG minimums: 4.5 for normal text, 3 for large text and UI parts like icons or rings.
const AA_TEXT = 4.5
const AA_NON_TEXT = 3

/** Pull every `--color-x: #hex` out of the [data-theme='dark'|'light'] block in tokens.css. */
function readPalette(theme: Theme): Record<string, string> {
  const blockPattern = new RegExp(`\\[data-theme='${theme}'\\]\\s*\\{([^}]*)\\}`)
  const block = tokensCss.match(blockPattern)?.[1]
  if (!block) throw new Error(`No [data-theme='${theme}'] block found in tokens.css`)

  const palette: Record<string, string> = {}
  for (const match of block.matchAll(/--(color-[\w-]+):\s*(#[0-9a-f]{3,6})\b/gi)) {
    const [, name, hex] = match
    if (name && hex) palette[name] = hex
  }
  return palette
}

function hexToRgb(hex: string): Rgb {
  let digits = hex.replace('#', '')
  if (digits.length === 3) {
    digits = digits
      .split('')
      .map((digit) => digit + digit)
      .join('')
  }
  const value = Number.parseInt(digits, 16)
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255]
}

/** Same as CSS color-mix(in srgb, top X%, bottom), used for the 18% "soft" fills. */
function mix(top: Rgb, bottom: Rgb, topShare: number): Rgb {
  return [0, 1, 2].map(
    (i) => top[i]! * topShare + bottom[i]! * (1 - topShare),
  ) as Rgb
}

/** WCAG relative luminance: how bright a color looks to the eye, from 0 (black) to 1 (white). */
function luminance([r, g, b]: Rgb): number {
  const toLinear = (channel: number) => {
    const c = channel / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b)
}

function contrastRatio(a: Rgb, b: Rgb): number {
  const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number]
  return (lighter + 0.05) / (darker + 0.05)
}

describe.each<Theme>(['dark', 'light'])('%s theme contrast (WCAG AA)', (theme) => {
  const palette = readPalette(theme)
  const color = (name: string): Rgb => {
    const hex = palette[`color-${name}`]
    if (!hex) throw new Error(`--color-${name} is missing from the ${theme} palette`)
    return hexToRgb(hex)
  }

  // [foreground, background, minimum ratio]
  const pairs: Array<[string, string, number]> = [
    // Body text on every surface
    ...['text', 'text-secondary', 'text-muted'].flatMap((fg) =>
      ['bg', 'surface-card', 'surface-chip', 'surface-qms', 'surface-aeon'].map(
        (bg): [string, string, number] => [fg, bg, AA_TEXT],
      ),
    ),
    // Accent and AI colored text (section labels, tags, links)
    ['accent', 'bg', AA_TEXT],
    ['accent', 'surface-card', AA_TEXT],
    ['ai', 'bg', AA_TEXT],
    ['ai', 'surface-card', AA_TEXT],
    // Buttons
    ['on-primary', 'text', AA_TEXT],
    ['on-ai', 'ai', AA_TEXT],
    // Non-text: status dot and focus ring (accent)
    ['status', 'bg', AA_NON_TEXT],
    ['accent', 'bg', AA_NON_TEXT],
  ]

  it.each(pairs)('--color-%s on --color-%s', (foreground, background, minimum) => {
    expect(contrastRatio(color(foreground), color(background))).toBeGreaterThanOrEqual(minimum)
  })

  it('active chip: --color-ai-strong on an 18% AI fill over a card', () => {
    const chipFill = mix(color('ai'), color('surface-card'), 0.18)
    expect(contrastRatio(color('ai-strong'), chipFill)).toBeGreaterThanOrEqual(AA_TEXT)
  })
})
