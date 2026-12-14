# home

The one-page portfolio at `/`: hero, stats strip, then the Work, Experience, Toolkit and Contact sections.

Right now every section is a **placeholder** (`components/PlaceholderSection.vue`), so the layout, nav links and scrolling can be tested. Each real section (project cards, timeline, toolkit cards, contact card) replaces its placeholder in its own issue.

Section ids (`work`, `experience`, …) must match `NAV_LINKS` in `src/shared/config/site.ts`; `__tests__/HomeView.spec.ts` checks this.
