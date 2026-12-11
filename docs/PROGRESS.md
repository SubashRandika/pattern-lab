# PatternLab: Progress

Last updated: 2026-12-11

**Current phase:** 5, Initial Curriculum. Compound Components is written and **awaiting review**.

## Completed
- **Phase 0, specification.** Approved 2026-12-11.
- **Phase 1, design system.** Approved 2026-12-11. Tokens, both themes, logo, components, app shell, screen layouts.
- **Phase 2, foundation.** Approved 2026-12-11. Folder rules, saved progress, lesson validation, unit and browser tests, page size check.
- **Phase 3, core screens.** Approved 2026-12-11. Lab Overview, Pattern Library, Pattern Explorer, Learning Paths, Mastery Tracker, Settings.
- **Phase 4, visualization engine.** Approved 2026-12-11. Player, diagram and code view, with visualizations for all three lessons checked against real React.

## In progress
- **Phase 5.** Done: lesson display, syntax colours, and all the content for Compound Components. Left: Render Props and State Reducer.

## Remaining
- Phases 5–10, in CLAUDE.md order; see [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md)

## How to check the project
`npm run check` runs everything: types, lint, unit tests, build, page sizes, browser tests.

## Known issues
- Compound Components: the playground, assessment and challenge are written and tested but not on screen until Phases 6 and 7.
- Render Props and State Reducer have only their visualizations so far.
- The links in "Further reading" have not been opened to check them.
- Levels stop at Exploring until sections can be completed (Phase 5) and the mastery rules exist (Phase 8).
- Streaks, achievements, weak areas and completed challenges join Lab Overview in Phases 7–8.
- Panels can be hidden but not resized; resizing comes with the playground in Phase 6.
- Browser tests run in Edge only; see D-16. The sandbox is not yet tested in Firefox or Safari.
- Pages load up to 188 KB of JavaScript against a 200 KB budget. Anything large must load on demand, as the visualizations do.
- Two open tabs each show their own new activity until reloaded. Nothing is lost.
- npm warns that some ESLint plugins do not list ESLint 10 as supported. Linting works.

## Next actions
1. Product owner reviews the Compound Components lesson
2. Then Render Props and State Reducer
