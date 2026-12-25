# PatternLab: Delivery

The first release was on 2026-12-12, with three lessons. This page describes the app after Phase 42, 2026-12-25. To run it, see the [README](../README.md).

## What is finished

| Part | What it does |
| --- | --- |
| **Lessons** | 98, from State Basics to Micro-Frontends, in 15 learning paths. 60 are full, with nine sections from a real problem to a challenge. 38 are short. Each has a recap. |
| **Comparison guides** | 12, each with a scenario, the differences, and questions that lead to an answer |
| **Visual experiments** | One for each full lesson and for some short ones, step by step, with play, pause, replay, speed and a text version. Tests compare every step with what React really runs. |
| **Code Playground** | TypeScript and React with a live preview, console, errors with line numbers, several files, saved drafts and reset. Code runs in isolation. |
| **Assessments** | Six to eight questions for each lesson, in six formats. Every answer is explained. |
| **Challenges** | One for each full lesson. Seven checks use the learner's components as a visitor would. Hints open one at a time, and the solution only after real tries. |
| **Progress** | Six levels with published rules, streaks, eight achievements, weak areas, revision dates, and export and import |
| **Screens** | Lab Overview, Pattern Library, Pattern Explorer, Challenge Arena, Learning Paths, Mastery Tracker and Settings, in a dark and a light theme, from 320 px wide |

## Success criteria

From [PRD section 6](PRD.md#6-success-criteria).

| Criterion | Met | How we know |
| --- | --- | --- |
| The whole learning journey works for every lesson | Yes | `e2e/full-journey.spec.ts` |
| A fourth lesson needs changes in `content/` only | Yes | We added a trial lesson to a fresh copy. It appeared on every screen and all its tests passed. |
| No serious accessibility problems, and everything works by keyboard | Yes | Every screen is checked in both themes at four widths. `e2e/keyboard.spec.ts` masters a lesson without the mouse. |
| Learner code cannot reach the app | Yes, in Edge | `e2e/sandbox.spec.ts` tries 14 ways out, and attacks from another site |
| Progress survives reloads, upgrades and damaged records | Yes | `e2e/persistence.spec.ts` and the tests in `src/engines/progress/` |
| No sideways scrolling at 360, 768, 1024 and 1440 px | Yes | `e2e/screens.spec.ts` |

## Test results

Run on 2026-12-25 with Node 22.23.4, Windows 11 and Microsoft Edge.

| Check | Result |
| --- | --- |
| Types and lint | No errors |
| Unit and component tests | 3,165 passed, and 49 samples that must fail |
| Browser tests | 766 passed, four at a time |
| JavaScript for each page | At most 191 KB, with a limit of 200 KB |
| Known vulnerabilities in packages (`npm audit`) | None |

## Known limits

**Not tested**
- The lessons against react.dev, which could not be opened while they were written. They were checked against the installed React.
- Browsers other than Edge. Windows blocks the test versions of Firefox and Safari on the development computer. There, code that hangs could freeze the tab. On a computer that allows them, run `CROSS_BROWSER=1 npx playwright test sandbox`.
- A real screen reader. Accessibility is checked by tools and by keyboard.
- The links under "Further reading". Nobody has opened them since they were written.

**Works, with a limit**
- The playground downloads 271 KB when it opens. The target was 250 KB (D-53).
- The playground does not check types. It reports syntax errors and errors while running (D-04).
- An export holds progress, but not code drafts, the name or the theme.
- Editing the same code in two tabs keeps the version changed last.
- The app has to be loaded from its server. It has no offline mode.
- Someone who wants to cheat on a challenge can. This affects only their own progress.

**In the master prompt, and not built**
- Bookmarks, and settings for the editor
- 3D scenes, GSAP and React Flow, because no lesson has needed them (D-07)
- A separate workspace in Challenge Arena. It opens the challenge in its lesson (D-42).

## Recommended next

1. **Try it with a few learners** before writing more. This shows whether this way of teaching works. The [plan of Phase 42](superpowers/plans/2026-12-25-phase-42-learner-trial.md) says how.
2. **Test in Firefox and Safari**, on a computer or a build service that allows it.
3. **Run `npm run check` on every pull request**, for example with GitHub Actions.
4. **Add bookmarks** if learners ask for them.

Accounts and syncing can come later without changing the lessons. Progress is a list of records with unique ids, so two devices can be merged. Challenge results would then have to be checked on a server (see [ARCHITECTURE.md](ARCHITECTURE.md#consequences)).
