# PatternLab: Progress

Last updated: 2026-12-12

**Current phase:** 9, quality. Done and tested 2026-12-12 on the branch `phase-9-quality`; waiting for approval. Next: Phase 10, final delivery.

## Completed
- **Phase 0, specification.** Approved 2026-12-11.
- **Phase 1, design system.** Approved 2026-12-11. Tokens, both themes, logo, components, app shell, screen layouts.
- **Phase 2, foundation.** Approved 2026-12-11. Folder rules, saved progress, lesson validation, unit and browser tests, page size check.
- **Phase 3, core screens.** Approved 2026-12-11. Lab Overview, Pattern Library, Pattern Explorer, Learning Paths, Mastery Tracker, Settings.
- **Phase 4, visualization engine.** Approved 2026-12-11. Player, diagram and code view, with visualizations for all three lessons checked against real React.
- **Phase 5, curriculum.** Approved 2026-12-12. Compound Components, Render Props and State Reducer, with every section's content written and tested.
- **Phase 6, code playground.** Approved 2026-12-12. Editor, compiler, isolated sandbox, console, errors with line numbers, drafts, reset, resizable panels and a watchdog for stuck code.
- **Redesign, Shape Language.** Approved 2026-12-12. New colours, type, logo, navigation and screens; one shape per part in text, diagram and code; code shown as in an editor. See D-32 to D-36.
- **Phase 7, Challenge Arena and assessments.** Approved 2026-12-12. Assessments with six kinds of question, challenges checked by what the code does, hints, a solution that opens after real tries, and Challenge Arena.
- **Phase 8, Mastery Tracker and gamification.** Approved 2026-12-12. All six levels and what the next one needs, streaks, eight achievements, weak areas, revision dates, and export and import of progress.

## In progress
- **Phase 9, quality.** Twelve problems found and fixed, in security, data, accessibility, layout, speed and errors. The list is in the [plan](superpowers/plans/2026-12-12-phase-9-quality.md). Waiting for approval.

## Remaining
- Phase 10, final delivery; see [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md)

## How to check the project
`npm run check` runs everything: types, lint, unit tests, build, page sizes, browser tests.

## Known issues
- The links in "Further reading" have not been opened to check them.
- An export holds progress only. Code drafts, the name and the theme are not in it, and Settings says so about the code.
- Adding a lesson to a learning path can take the "Learning path completed" achievement away, because the path is then unfinished again.
- Browser tests run in Edge only. Smart App Control blocks Playwright's Firefox and WebKit (D-16, D-31). In those browsers, code that hangs in the playground would freeze the tab.
- The playground downloads 271 KB gzipped when opened, over its 250 KB target. The rest is the editor and the compiler, which it needs (D-53).
- Lesson pages load 190 KB of JavaScript against a 200 KB budget; the other screens load 157 to 189 KB. Anything large must load on demand, as the visualizations do.
- Editing the same playground in two tabs keeps the version changed last. Progress is shared between tabs.
- npm warns that some ESLint plugins do not list ESLint 10 as supported. Linting works.

## Next actions
1. Review Phase 9, then push its branch and open a pull request
2. Phase 10: final delivery
