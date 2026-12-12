# PatternLab: Progress

Last updated: 2026-12-12

**Current phase:** 7, Challenge Arena and assessments. Started 2026-12-12.

## Completed
- **Phase 0, specification.** Approved 2026-12-11.
- **Phase 1, design system.** Approved 2026-12-11. Tokens, both themes, logo, components, app shell, screen layouts.
- **Phase 2, foundation.** Approved 2026-12-11. Folder rules, saved progress, lesson validation, unit and browser tests, page size check.
- **Phase 3, core screens.** Approved 2026-12-11. Lab Overview, Pattern Library, Pattern Explorer, Learning Paths, Mastery Tracker, Settings.
- **Phase 4, visualization engine.** Approved 2026-12-11. Player, diagram and code view, with visualizations for all three lessons checked against real React.
- **Phase 5, curriculum.** Approved 2026-12-12. Compound Components, Render Props and State Reducer, with every section's content written and tested.
- **Phase 6, code playground.** Approved 2026-12-12. Editor, compiler, isolated sandbox, console, errors with line numbers, drafts, reset, resizable panels and a watchdog for stuck code.
- **Redesign, Shape Language.** Approved 2026-12-12. New colours, type, logo, navigation and screens; one shape per part in text, diagram and code; code shown as in an editor. See D-32 to D-36.

## In progress
- Phase 7: Challenge Arena and assessments

## Remaining
- Phases 7–10, in CLAUDE.md order; see [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md)

## How to check the project
`npm run check` runs everything: types, lint, unit tests, build, page sizes, browser tests.

## Known issues
- In all three lessons, the assessment and challenge are written and tested but not on screen until Phase 7.
- The links in "Further reading" have not been opened to check them.
- Levels stop at Exploring until the mastery rules exist (Phase 8).
- Streaks, achievements, weak areas and completed challenges join Lab Overview in Phases 7–8.
- Browser tests run in Edge only. Smart App Control blocks Playwright's Firefox and WebKit (D-16, D-31). In those browsers, code that hangs in the playground would freeze the tab.
- The playground downloads 283 KB gzipped when opened, over its 250 KB target.
- Pages load up to 189 KB of JavaScript against a 200 KB budget. Anything large must load on demand, as the visualizations do.
- Two open tabs each show their own new activity until reloaded. Nothing is lost.
- npm warns that some ESLint plugins do not list ESLint 10 as supported. Linting works.

## Next actions
1. Phase 7: Challenge Arena and assessments
