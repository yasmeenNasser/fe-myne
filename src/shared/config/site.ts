// Site-wide settings and copy shared by the layout and features: nav links, button labels,
// storage keys, breakpoints. Change a value here and every place that uses it follows.

export interface NavLink {
  /** Text shown in the header and mobile menu. */
  label: string
  /** The id of the section on the home page, with the leading "#". */
  hash: `#${string}`
}

/** Header and mobile-menu links, in display order. Each hash must match a section id on HomeView. */
export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Work', hash: '#work' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Toolkit', hash: '#toolkit' },
  { label: 'Contact', hash: '#contact' },
]

/** Text on every button that opens the chat. Never type this text directly in a component. */
export const CHAT_CTA_LABEL = 'Ask Myne AI'

/** Mobile AskBar copy (see the mobile home mockup). */
export const CHAT_ASKBAR_TITLE = 'Ask about Yasmeen'
export const CHAT_EXAMPLE_QUESTION = 'Where does she work now?'
/** The short "Ask" pill at the end of the AskBar: the full CHAT_CTA_LABEL doesn't fit there. */
export const CHAT_ASKBAR_BUTTON_LABEL = 'Ask'

/**
 * localStorage key for the saved theme.
 * public/theme-init.js can't import TypeScript, so it repeats this string.
 * A test (shared/config/__tests__/site.spec.ts) fails if the two ever differ.
 */
export const THEME_STORAGE_KEY = 'myne-theme'

/**
 * Width (px) where the layout switches from mobile to desktop.
 * CSS media queries can't read variables, so `@media (width >= 768px)` repeats this number
 * in the layout components. Search for "768px" if you change it.
 */
export const MOBILE_BREAKPOINT_PX = 768
