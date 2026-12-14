# shared/

Reusable code that is not tied to any single feature. `shared/` never imports from `features/`.

| Folder              | What lives here                                                                                            |
| ------------------- | ---------------------------------------------------------------------------------------------------------- |
| `styles/`           | Design tokens (`tokens.css`), reset, base element styles, utilities, fonts. `main.css` is the entry point. |
| `composables/`      | Generic logic: `useTheme()`, `useActiveSection()`, `useFocusTrap()`, `useScrollLock()`.                    |
| `components/`       | Base UI: `BaseButton`, `BaseChip`, `BaseTag`, `BaseSectionLabel`. Import them from `@/shared/components`.  |
| `components/brand/` | The logo: `MyneMark` (icon only, `thinking` prop for the AI pulse) and `MyneLogo` (mark + "myne.").        |
| `layout/`           | The app shell: `AppLayout` (header, footer, AskBar, chat panel) and `useChatPanelStore`. See its README.   |
| `config/`           | `site.ts`: nav links, button labels, storage keys, breakpoint. Copy lives here, not in components.         |
| `utils/`            | Small helpers, e.g. `scroll.ts` (header height, reduced motion, scroll to a section).                      |

## Rules for styles

- **Colors only come from tokens.** Raw hex values are allowed in `tokens.css` only, and Stylelint fails anywhere else.
- Use tokens named by purpose: `var(--color-text-muted)`, not a color name.
- Base components wrap their CSS in `@layer components { … }` so features can override them easily.

```vue
<script setup lang="ts">
import { BaseButton } from '@/shared/components'
import { useTheme } from '@/shared/composables/useTheme'
import { CHAT_CTA_LABEL } from '@/shared/config/site'
import { useChatPanelStore } from '@/shared/layout'

const { theme, toggleTheme } = useTheme()
const { openChat } = useChatPanelStore()
</script>

<template>
  <BaseButton variant="ai" @click="openChat">{{ CHAT_CTA_LABEL }}</BaseButton>
  <BaseButton variant="secondary" @click="toggleTheme">Theme: {{ theme }}</BaseButton>
</template>
```

Live examples of everything: run `npm run dev` and open `/design-system`.
