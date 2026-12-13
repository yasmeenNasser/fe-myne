# shared/

Reusable code that is not tied to any single feature. `shared/` never imports from `features/`.

| Folder              | What lives here                                                                                            |
| ------------------- | ---------------------------------------------------------------------------------------------------------- |
| `styles/`           | Design tokens (`tokens.css`), reset, base element styles, utilities, fonts. `main.css` is the entry point. |
| `composables/`      | Generic logic, e.g. `useTheme()` for dark/light.                                                           |
| `components/`       | Base UI: `BaseButton`, `BaseChip`, `BaseTag`, `BaseSectionLabel`. Import them from `@/shared/components`.  |
| `components/brand/` | The logo: `MyneMark` (icon only, `thinking` prop for the AI pulse) and `MyneLogo` (mark + "myne.").        |

## Rules for styles

- **Colors only come from tokens.** Raw hex values are allowed in `tokens.css` only, and Stylelint fails anywhere else.
- Use tokens named by purpose: `var(--color-text-muted)`, not a color name.
- Base components wrap their CSS in `@layer components { … }` so features can override them easily.

```vue
<script setup lang="ts">
import { BaseButton } from '@/shared/components'
import { useTheme } from '@/shared/composables/useTheme'

const { theme, toggleTheme } = useTheme()
</script>

<template>
  <BaseButton variant="ai" to="/chat">Ask my AI</BaseButton>
  <BaseButton variant="secondary" @click="toggleTheme">Theme: {{ theme }}</BaseButton>
</template>
```

Live examples of everything: run `npm run dev` and open `/design-system`.
