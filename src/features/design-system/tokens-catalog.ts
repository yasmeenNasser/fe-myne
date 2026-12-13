// Lists of token NAMES shown on the design-system page, grouped like the style guide.
// Only names live here: the values come from src/shared/styles/tokens.css at runtime,
// so this page can never show a different color than the app actually uses.

export interface TokenEntry {
  /** CSS custom property, e.g. '--color-accent' */
  token: string
  /** Human label from the style guide, e.g. 'Accent' */
  label: string
}

export const colorTokens: TokenEntry[] = [
  { token: '--color-accent', label: 'Accent' },
  { token: '--color-ai', label: 'AI accent' },
  { token: '--color-bg', label: 'Background' },
  { token: '--color-surface-card', label: 'Card' },
  { token: '--color-surface-chip', label: 'Chip' },
  { token: '--color-border', label: 'Border' },
  { token: '--color-divider', label: 'Divider' },
  { token: '--color-text', label: 'Text' },
  { token: '--color-text-secondary', label: 'Secondary' },
  { token: '--color-text-muted', label: 'Muted' },
  { token: '--color-surface-qms', label: 'QMS card' },
  { token: '--color-surface-aeon', label: 'AEON card' },
  { token: '--color-status', label: 'Status' },
  { token: '--color-ai-strong', label: 'AI on soft fill' },
  { token: '--color-on-primary', label: 'On primary' },
  { token: '--color-on-ai', label: 'On AI' },
]

export interface TypeScaleEntry {
  name: string
  /** Class from TypeScale.vue that applies the tokens */
  className: string
  spec: string
  example: string
}

export const typeScale: TypeScaleEntry[] = [
  { name: 'Display', className: 'type-display', spec: 'Space Grotesk 600 · 68 / 1.02', example: 'Hi, I’m Yasmeen.' },
  { name: 'H2', className: 'type-h2', spec: 'Space Grotesk 600 · 48 / 1.1', example: 'Selected work' },
  { name: 'H3', className: 'type-h3', spec: 'Space Grotesk 600 · 22 / 1.3', example: 'QMS — Smart Queue System' },
  { name: 'Body L', className: 'type-body-lg', spec: 'Inter 400 · 18 / 1.6', example: 'UI/UX designer and frontend developer.' },
  { name: 'Body', className: 'type-body', spec: 'Inter 400 · 15 / 1.6', example: 'A queue management system for a public clinic.' },
  { name: 'Body S', className: 'type-body-sm', spec: 'Inter 400 · 14 / 1.6', example: 'A queue management system for a public clinic.' },
  { name: 'Label', className: 'type-label', spec: 'JetBrains Mono 400 · 13 / 1.4', example: '01 · Selected work' },
  { name: 'Micro', className: 'type-micro', spec: 'JetBrains Mono 400 · 12 / 1.4', example: 'May 2026 — now' },
]

export const radiusTokens: TokenEntry[] = [
  { token: '--radius-pill', label: '8 · pill' },
  { token: '--radius-button', label: '12 · button' },
  { token: '--radius-card', label: '20 · card' },
  { token: '--radius-panel', label: '24 · panel' },
  { token: '--radius-cta', label: '32 · CTA' },
  { token: '--radius-full', label: 'full · chip' },
]

export const spaceTokens: TokenEntry[] = [
  { token: '--space-1', label: '4' },
  { token: '--space-2', label: '8' },
  { token: '--space-3', label: '12' },
  { token: '--space-4', label: '16' },
  { token: '--space-6', label: '24' },
  { token: '--space-10', label: '40' },
  { token: '--space-12', label: '48' },
]
