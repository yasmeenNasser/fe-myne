# Design tokens and theming

## What is a design token?

A **design token** is a named design decision, such as a color, a font size or a corner radius, stored in one place and reused everywhere. In this repo tokens are CSS custom properties (CSS variables) in `src/shared/styles/tokens.css`:

```css
--color-accent: #5eead4;
```

Components never write `#5eead4`. They write `var(--color-accent)`. To change the brand color, you change one line.

## Name by purpose, not by look

`--color-text-muted` says **what it's for**. `--grey-400` only says what it looks like. With purpose names, the light theme can give `--color-text-muted` a completely different value and no component has to change. It's like a TypeScript interface: components depend on the *contract* (the name), not the implementation (the hex value).

## How dark and light themes work

- `:root` holds the dark palette (the default).
- `[data-theme='light']` overrides the same token names with light values.
- `useTheme()` (in `src/shared/composables/`) sets `data-theme` on `<html>` and saves your choice in localStorage. First-time visitors get dark; the OS setting is deliberately ignored.
- `public/theme-init.js` runs before the page draws, so you never see a flash of the wrong theme. It repeats the storage key from `src/shared/config/site.ts`; a test fails if they differ.

Because the selector is an attribute, it works on **any** element. The `/design-system` page uses that to show both themes at once.

**Gotcha:** a variable built from other variables (like `--color-accent-soft`) is calculated *where it is declared*. That's why the derived tokens are declared on `:root, [data-theme]`, and not only on `:root`.

## Cascade layers (`@layer`)

CSS layers decide which styles win, whatever order the files load in:

```
reset < tokens < base < components < utilities < unlayered (feature styles)
```

So a feature can restyle a `BaseButton` without `!important`. Think of it as a fixed priority order, like the order in which Vue merges props, attrs and defaults.

## Safety nets

| Check | What it catches | Where |
| --- | --- | --- |
| Contrast test | A palette change that makes text unreadable (below WCAG AA 4.5:1) | `src/shared/styles/__tests__/contrast.spec.ts` |
| Stylelint `color-no-hex` | Raw hex colors outside `tokens.css` | `.stylelintrc.json`, `npm run lint` |

## Try it

Change `--color-accent` in the light palette to `#5eead4` and run `npm run test:unit`. The contrast test fails, because light mint on a near-white background is unreadable.
