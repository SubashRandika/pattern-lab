# PatternLab: Progress

Last updated: 2026-12-11

**Current phase:** 4, Visualization Engine. Started.

## Completed
- **Phase 0, specification.** Approved 2026-12-11.
- **Phase 1, design system.** Approved 2026-12-11. Tokens, both themes, logo, components, app shell, screen layouts.
- **Phase 2, foundation.** Approved 2026-12-11. Folder rules, saved progress, lesson validation, unit and browser tests, page size check.
- **Phase 3, core screens.** Approved 2026-12-11. Lab Overview, Pattern Library, Pattern Explorer, Learning Paths, Mastery Tracker, Settings.

## In progress
- Nothing

## Remaining
- Phases 4–10, in CLAUDE.md order; see [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md)

## How to check the project
`npm run check` runs everything: types, lint, unit tests, build, page sizes, browser tests.

## Known issues
- Lesson sections say "Coming soon" until Phase 5. One shows an example: Compound Components, Visualize.
- Levels stop at Exploring until sections can be completed (Phase 5) and the mastery rules exist (Phase 8).
- Streaks, achievements, weak areas and completed challenges join Lab Overview in Phases 7–8.
- Panels can be hidden but not resized; resizing comes with the playground in Phase 6.
- Browser tests run in Edge only; see D-16. The sandbox is not yet tested in Firefox or Safari.
- Pages load up to 186 KB of JavaScript against a 200 KB budget, so Motion (Phase 4) must load on demand.
- Two open tabs each show their own new activity until reloaded. Nothing is lost.
- npm warns that some ESLint plugins do not list ESLint 10 as supported. Linting works.

## Next actions
1. Phase 4: the visualization engine
