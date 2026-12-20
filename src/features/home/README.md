# home

The one-page portfolio at `/`: hero, stats strip, then the Work, Experience, Toolkit and Contact sections.

The stats strip is real: `components/StatsStrip.vue` shows the facts listed in `statsContent.ts` (edit them there). "Years in tech" is calculated from `TECH_START_DATE` with `yearsSince()` from `@/shared/utils/date`.

Experience and Toolkit are real sections that live in their own features (`@/features/experience`, `@/features/toolkit`). Work and Contact are still **placeholders** (`components/PlaceholderSection.vue`), so the layout, nav links and scrolling can be tested. Each one (project cards, contact card) replaces its placeholder in its own issue.

Section ids (`work`, `experience`, …) must match `NAV_LINKS` in `src/shared/config/site.ts`; `__tests__/HomeView.spec.ts` checks this.
