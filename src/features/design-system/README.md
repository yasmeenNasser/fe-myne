# design-system (dev only)

A catalog page at **`/design-system`** that renders every design token and shared base component, in the dark and light themes side by side. Use it to check the code against the style guide mockup by eye, and to try a component's variants before using it in a feature.

- The route only exists when `import.meta.env.DEV` is true, so it is never shipped to production.
- Colors are read live from `src/shared/styles/tokens.css`. `tokens-catalog.ts` lists token *names* only.
- Added a new token or base component? Add it here too.
