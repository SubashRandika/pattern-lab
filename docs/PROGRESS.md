# PatternLab: Progress

Last updated: 2026-12-18

**Current phase:** Phase 24, Thirteenth Batch of Lessons, on the branch `phase-24-thirteenth-batch`. See the [plan](superpowers/plans/2026-12-18-phase-24-thirteenth-batch.md).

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
- **Phase 9, quality.** Approved 2026-12-12. Twelve problems found and fixed, in security, data, accessibility, layout, speed and errors. The list is in the [plan](superpowers/plans/2026-12-12-phase-9-quality.md).
- **Phase 10, final delivery.** Approved 2026-12-12. README, a guide for adding lessons and the [delivery report](DELIVERY.md). Trying the project from a fresh copy found two more faults, both fixed: line endings on Windows (D-55), and records lost when the page closes while saving (D-56).
- **Phase 11, curriculum foundation.** Approved 2026-12-12. Short lessons, a recap for every lesson, comparison guides, 12 categories, and a lesson map of 98 lessons. Trial content: the short lesson Rules of React, and one guide. See D-58 to D-63.
- **Phase 12, first batch.** Approved 2026-12-12. Three full beginner lessons: Children Composition, Controlled and Uncontrolled Components, and Custom Hooks. With them, the path React Design Patterns Foundations is complete. It comes first, so new learners now start with Children Composition. See D-64.
- **Phase 13, second batch.** Approved 2026-12-13. State Basics, How React Renders and Events as full lessons, and Conditional Rendering as a short one. With Rules of React they open the path React Foundations, which now comes first. See D-65 and D-66.
- **Phase 14, third batch.** Approved 2026-12-13. Five full lessons: Where State Lives, Derived State, Refs, Effects, and Building Forms. They complete the path React Foundations. Learner code can now handle forms in the playground and in challenges, and can never send one (D-66).
- **Phase 15, fourth batch.** Approved 2026-12-14. Three full intermediate lessons: Structuring State, Reducers with `useReducer`, and Context Provider, and the guide “`useState` or `useReducer`?”. With them, the path React State Architecture opens with six lessons. See D-67 and D-68, and the [plan](superpowers/plans/2026-12-14-phase-15-fourth-batch.md). Also fixed, at the product owner’s request: the Learning Paths page squeezed each title to one letter wide once a path had ten lessons (since Phase 14). A browser test now checks that every title keeps its room at 1024, 1280 and 1550 pixels.

- **Phase 16, fifth batch.** Approved 2026-12-14, merged as pull request #12. Two full intermediate lessons, Keys and Identity and Code Splitting, and the short lesson Measuring Performance. With How React Renders they open the path Rendering and Performance. See D-69 and D-70, and the [plan](superpowers/plans/2026-12-14-phase-16-fifth-batch.md). Code Splitting differs from many tutorials where React 19 does: a `lazy` made inside a component keeps its state but makes React wait again, and preloading helps only together with a transition (D-70).
- **Phase 17, sixth batch.** Approved 2026-12-14. Bundles and Assets (short, intermediate), Avoiding Unnecessary Re-renders and Memoization (full, advanced). With them, Rendering and Performance has seven lessons. See D-71 and D-72, and the [plan](superpowers/plans/2026-12-14-phase-17-sixth-batch.md). Avoiding Unnecessary Re-renders makes a fast change run only the small component that owns it, without `memo`. Memoization follows, for parts that need the changing value, and teaches `useCallback` with updater functions so that nothing goes stale. Bundles and Assets covers images, fonts, scripts from other sites, `'use client'` and React DOM’s resource hints. A test helper, `logMemo`, was added to count the components that `memo` wraps. Also fixed: a timing test of Measuring Performance (Phase 16) failed about one run in three, because it compared single measurements. It now compares the middle of five, as the lesson teaches, against two thirds.
- **Phase 18, seventh batch.** Approved 2026-12-14, merged as pull request #14. The React Compiler (short, advanced), Efficient Context and List Virtualization (full, advanced), and Web Workers (short, expert). With them, Rendering and Performance is complete with eleven lessons. `babel-plugin-react-compiler` and `@babel/core` were added as dev dependencies, for the tests of The React Compiler only (approved by the product owner). See D-73 and D-74, and the [plan](superpowers/plans/2026-12-14-phase-18-seventh-batch.md). The two questions in D-73 were settled in Phase 19 (D-77).
- **Phase 19, eighth batch.** Approved 2026-12-16, merged as pull request #15. Composition over Configuration, Slot Pattern and Recursive Components (full, intermediate). With Children Composition and Compound Components, they open the path Component Composition Mastery with five of its nine lessons. See D-75 to D-77, and the [plan](superpowers/plans/2026-12-16-phase-19-eighth-batch.md).
- **Phase 20, ninth batch.** Approved 2026-12-18, merged as pull request #16. Polymorphic Components, Headless Components and Dynamic Component Composition (full, advanced), and Component API Design (short, advanced). With them, the path Component Composition Mastery is complete with nine lessons. See D-78 and D-79, and the [plan](superpowers/plans/2026-12-17-phase-20-ninth-batch.md). The full check found one fault before the report: a check of the Dynamic Component Composition challenge read the text of the whole page, which in a real browser includes the scripts of the sandbox, so the right solution could not pass. It is fixed, and the lesson guide warns about it. Also fixed, with the product owner’s approval: code inside bold words showed its backticks, in 11 places of earlier content (D-80).
- **Phase 21, tenth batch.** Approved 2026-12-18, merged as pull request #17. Removing Unnecessary Effects and Composing Hooks (full, intermediate) and Prop Getters (full, advanced). They open the path Reusable Logic and Custom Hooks with seven lessons, and complete Advanced React Patterns. See D-81 and D-82, and the [plan](superpowers/plans/2026-12-18-phase-21-tenth-batch.md). The full check passed (1,648 unit tests, 404 browser tests) after one fault in a test helper was fixed: the helper found a lesson in Mastery Tracker by a part of its name, so “Effects” also matched “Removing Unnecessary Effects”. It now matches the whole name.
- **Phase 22, eleventh batch.** Approved 2026-12-18, merged as pull request #18. Suspense, Error Boundaries and Actions (full, intermediate). They open the path Async UI and Resilience with three of its twelve lessons. See D-83 to D-85, and the [plan](superpowers/plans/2026-12-18-phase-22-eleventh-batch.md). One change to the app, approved by the product owner: an error that a boundary catches is a line in the playground’s console, not an error of the code (D-83). The test helper `logRuns` now logs class components too.
- **Phase 23, twelfth batch.** Approved 2026-12-18, merged as pull request #19. Cancelling Requests (full, intermediate), Transitions and Deferred Values (full, advanced), and the comparison guide “`useTransition` or `useDeferredValue`”. Async UI and Resilience has six of its twelve lessons. See D-86 and D-87, and the [plan](superpowers/plans/2026-12-18-phase-23-twelfth-batch.md). Content only. The full check passed (1,808 unit tests, 441 browser tests).

## In progress
- **Phase 24, thirteenth batch.** Reading Resources with `use` (short, advanced), Optimistic Updates and Recovering from Failure (full, advanced), and the comparison guide “Suspense or conditional loading”. They continue the path Async UI and Resilience.

## Remaining
- **Phase 25 and later:** one batch of lessons for each phase. See [CURRICULUM.md](CURRICULUM.md#7-what-to-write-next).

## How to check the project
`npm run check` runs everything: types, lint, unit tests, build, page sizes, browser tests.

## Known issues
- The lesson map, Rules of React and the lessons of Phases 12 to 23 were not checked against react.dev (D-63, D-64, D-68, D-70, D-72, D-74, D-76, D-79, D-82, D-85, D-87). Their reading links were not opened either.
- In a visualization step, a long caption and a long list of the code that ran can reach under the step buttons on a laptop screen. The Context Provider caption, three captions of Phase 19 and the long steps of Phase 22 were shortened or split to avoid it; the layout itself was not changed, because a batch changes content only.
See [DELIVERY.md](DELIVERY.md#known-limits). For developers, also:
- Adding a lesson to a learning path can take the "Learning path completed" achievement away, because the path is then unfinished again.
- On Windows, start the unit tests from a path with a capital drive letter (`C:`). From `c:`, every test file fails with “Vitest failed to find the current suite”.
- npm warns that some ESLint plugins do not list ESLint 10 as supported. Linting works.
- With eight browser tests at once, the code editor once needed more than 15 seconds to load, and that test failed. It passed in every run since. If it happens again, run the tests again before looking for a fault.
- If the computer goes to sleep during the browser tests, the tests running at that moment fail. Run them again.
- The tests of Transitions and Deferred Values measure time without `act` (D-86). On a heavily loaded computer, or one that slept, one of them can fail; run it again before looking for a fault.
- On a playground page at 1280 by 760, axe reports `scrollable-region-focusable` for the text panel (`.ws-text`): it scrolls, but cannot take the focus. It happens on published lessons too: Code Splitting also at 900 pixels high. The browser tests check one playground page only, at 900 pixels high, where it passes. Found in Phase 22; it needs a change to the app.
- Run as a background job of the Claude Code shell, `npm run check` fails at the build: Turbopack cannot start Node for PostCSS (exit code 0xc0000142). The same build passes in the foreground. Start the check in a console of its own instead, for example with PowerShell `Start-Process cmd -WindowStyle Hidden`, and write its output to a log.

## Next actions
1. The product owner reviews the plan of Phase 24. After approval, write the three lessons and the guide, one commit each, then the path, the full check and the report.
2. Left for later, from Phase 17: a `useMemo` mistake (a dependency that is new at every render) and a question for Memoization.

[DELIVERY.md](DELIVERY.md#recommended-next) has other recommendations, such as trying the app with a few learners first.
