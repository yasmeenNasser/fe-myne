# experience

The "02 · Experience" section on the home page (`#experience`): the work timeline on the left and the education card on the right (stacked on phones).

- **Edit the content in `data/`**: `data/experience.ts` (jobs, grouped by company, newest first) and `data/education.ts`. The components only display it.
- The data is grouped by company, but `components/ExperienceTimeline.vue` shows **one entry per role**, with the company under each title. A role with no `end` is the current job: shown as "now", with a mint dot.
- `utils/dates.ts` turns `"2024-01"` into `"Jan 2024"` and builds ranges like `"Jan 2024 — Apr 2026"`. `formatDuration()` ("3 yrs 9 mos") isn't shown yet; it's kept for a future stats strip.

`HomeView` (features/home) renders it via `import { ExperienceSection } from '@/features/experience'`.
