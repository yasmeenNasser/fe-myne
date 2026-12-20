# toolkit

The "03 · Toolkit" section on the home page (`#toolkit`): four cards of skills (1 per row on phones, 2 on tablets, 4 on desktop).

- **Edit the skills in `data/skills.ts`.** The cards appear in the order they're listed. The components only display them.
- A group with `learning: true` is the "Now learning" card: mint border and mint title. Its chips look the same as the others.
- Chips use the shared `BaseChip` with `variant="tool"` (small rounded rectangles, not pills).

`HomeView` (features/home) renders it via `import { ToolkitSection } from '@/features/toolkit'`.
