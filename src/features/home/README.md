# home

The one-page portfolio at `/`: hero, stats strip, then the Work, Experience, Toolkit and Contact sections.

The stats strip is real: `components/StatsStrip.vue` shows the facts listed in `statsContent.ts` (edit them there). "Years in tech" is calculated from `TECH_START_DATE` with `yearsSince()` from `@/shared/utils/date`.

The Work, Experience, Toolkit and Contact sections are still **placeholders** (`components/PlaceholderSection.vue`), so the layout, nav links and scrolling can be tested. Each real section (project cards, timeline, toolkit cards, contact card) replaces its placeholder in its own issue.

Section ids (`work`, `experience`, …) must match `NAV_LINKS` in `src/shared/config/site.ts`; `__tests__/HomeView.spec.ts` checks this.
