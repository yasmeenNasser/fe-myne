// Self-hosted web fonts (from the @fontsource packages), with only the weights the style guide uses.
// Bundling them ourselves means no request to Google, which is better for privacy (GDPR)
// and for a strict Content Security Policy. Imported once in src/app/main.ts.

// Space Grotesk: headings, hero, card titles, numbers
import '@fontsource/space-grotesk/500.css'
import '@fontsource/space-grotesk/600.css'
import '@fontsource/space-grotesk/700.css'

// Inter: paragraphs, buttons, chat messages, nav
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'

// JetBrains Mono: section labels, dates, tags, badges
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
