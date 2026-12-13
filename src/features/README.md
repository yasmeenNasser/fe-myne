# features/

One folder per feature (chat, documents, design-system, …). Everything the feature needs lives together inside it: `components/`, `composables/`, `api.ts`, `store.ts`, `types.ts`, the page view, and a short `README.md`.

**Rules**

- A feature may import from `@/shared/...`.
- A feature never imports another feature's internals, only what that feature exports from its `index.ts`.
- Feature styles are written **without** `@layer`, so they always win over shared base components (see `docs/learning/design-tokens.md`).

```ts
// ✅ the router imports the feature's front door
import { DesignSystemView } from '@/features/design-system'
// ❌ never reach inside another feature
import ColorSwatches from '@/features/design-system/components/ColorSwatches.vue'
```
