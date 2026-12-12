# Handoff

> Generated: 2026-12-12 11:30 (+0530)
> Project: PatternLab, `c:\My Workspace\Personal Projects\pattern-lab`
> Session summary: Replaced the "AI-looking" UI with the Shape Language design, built Phase 7 (assessments and Challenge Arena), and pushed both to GitHub `main`.

## Goal

Build PatternLab, a local-first Next.js app that teaches React patterns through nine-section lessons, following the ten phases in `CLAUDE.md`. The user is the product owner: they review and approve each phase, and Claude does all the implementation. Phases 0–7 and a UI redesign are built. Phases 8 (mastery and gamification), 9 (quality) and 10 (delivery) remain.

## Current State

**Working:**
- Local `main` equals `origin/main` at `382e917` (Phase 7), on top of `0ec05ff` (redesign, which the user merged on GitHub as squashed PR #1). Working tree was clean before this file.
- Last full `npm run check` passed: types, lint, 393 unit tests, build, page sizes, 144 browser tests. One more browser test (code that hangs during a check) was added after that and passed on its own, with types and lint rerun clean. Total 145.
- The user's own dev server is on port 3000. It was running before the session; it is not ours to stop.

**Waiting on the user:**
- The last two questions were not answered: whether Phase 7 is approved, and whether to start Phase 8 on a new branch `phase-8-mastery`. They asked to commit and push Phase 7, but did not say "approved". `docs/PROGRESS.md` therefore still says "waiting for approval".

**Broken:** nothing known. Known limits are listed in `docs/PROGRESS.md`.

**Not set up:** `gh` is not installed (`gh: command not found`), so PRs cannot be opened from here. The user was told to run `winget install GitHub.cli` and `gh auth login`. `git push` works.

## Files in Play

| File | Why It Matters |
|------|---------------|
| `CLAUDE.md` | Master prompt. Section 4 (palette, glow, fonts, logo) is overridden by D-27 and D-32 |
| `docs/PROGRESS.md`, `docs/DECISIONS.md` | Current state; decisions D-32 to D-42 are from this session |
| `docs/PRD.md` §5 | Approved level thresholds, streak, revision and solution rules. Source of truth for Phase 8 |
| `docs/IMPLEMENTATION_PLAN.md` | Phase 8 scope and "done when" list |
| `docs/DESIGN_SYSTEM.md` | Shape Language rules. Read before writing any UI |
| `docs/superpowers/plans/` | Plans for the redesign and Phase 7; the style to follow for a Phase 8 plan |
| `src/engines/progress/rules.ts` | All thresholds go here: `passScore: 80`, `triesBeforeSolution: 3` so far |
| `src/engines/progress/summary.ts` | `levelOf` (stops at Exploring; Phase 8 completes it), `completedSections`, `bestScore`, `challengeStatus` (`passed`, `passedAlone`, `best`, `failedTries`, `solutionShown`, `assisted`) |
| `src/engines/progress/evidence.ts`, `store.ts`, `repository.ts` | Evidence records, validation and upgrades, once-a-day rule, IndexedDB |
| `src/features/mastery/mastery.tsx` | Mastery Tracker. Has a "Coming soon" note about levels to remove in Phase 8 |
| `src/features/overview/overview.tsx` | Lab Overview. Streak, achievements, weak areas and due revision belong here |
| `src/features/settings/` | Where export and import would go |
| `src/features/paths/path-progress.tsx` | Already counts lessons at Proficient through `levelOf` |
| `src/features/assessment/`, `src/features/challenge/` | Phase 7 screens |
| `sandbox/run-checks.ts`, `sandbox/checks.ts`, `src/engines/playground/checker.ts`, `sandbox-host.ts` | How challenge code is checked |
| `e2e/prove-helpers.ts`, `lesson-helpers.ts`, `playground-helpers.ts` | Browser test helpers, reusable for Phase 8 |

## What Has Been Tried (and Why It Failed)

### Attempt 1: hidden check frame marked `inert`
- **What:** `checker.ts` ran challenge checks in an iframe inside an `inert` container.
- **Why it failed:** The correct Render Props solution failed "Keeps what the user typed". Removing `inert` did not fix it, so it was not the cause, or not the only one. The traced cause: `Permissions policy violation: focus-without-user-activation is not allowed in this document.` The input never got focus, so typing went to `<body>`. Fixed with `allow="focus-without-user-activation"` on the hidden frame, and focus is given back afterwards (D-38). Do not add `inert` back.

### Attempt 2: trusting jsdom for challenge checks
- **What:** Phase 5 tested checks only in Vitest.
- **Why it failed:** jsdom has no focus policy, so the bug above was invisible. `e2e/challenge.spec.ts` now runs every starter, solution and known wrong solution in Edge.

### Attempt 3: disabling "Check my code" while it runs
- **What:** Used the Button's `loading` prop, which sets `disabled`.
- **Why it failed:** A disabled button drops keyboard focus to `<body>`. It uses `aria-disabled` instead.

### Attempt 4: the playground's 1 s loop limit during checks
- **What:** Checks used the same loop guard limit as the preview.
- **Why it failed:** React retries a broken render, so several 1 s loops in a row silenced the heartbeat for over 5 s and the app reported the code as stuck. Checks use 300 ms and yield between checks.

### Attempt 5: passing a `Section` object from server to client
- **What:** `LessonHead` received the section object and used `sections.indexOf(current)`.
- **Why it failed:** Serialization makes a new object, so the index was -1 and the menu said "0. Visualize". Pass ids.

### Attempt 6: Tailwind utilities on `.code-line`
- **What:** Highlighted the chosen line with utility classes.
- **Why it failed:** `.code-line` in `globals.css` is outside any layer, so it beats Tailwind's layered utilities. Style such states in `globals.css`.

### Attempt 7: very long Bash heredocs
- **What:** Wrote many files in one Bash command.
- **Why it failed:** "it is too long to hand to the shell on Windows in one piece". Use the Write tool for files.

### Attempt 8: pushing the branch's history to `main`
- **What:** Planned to fast-forward `main` to `redesign-shape-language`.
- **Why it failed:** The user had already squash-merged the redesign as PR #1. Both copies had identical contents, so Phase 7 was cherry-picked onto `origin/main`. Always `git fetch` first, because the user also works on GitHub.

## Current Best Theory

Phase 8 is mostly pure functions over the evidence list, plus screens. Nothing needs a data migration.

Levels, from PRD §5:

| Level | Requires |
|------|---------------|
| Exploring | Opened any section |
| Learning | 3 or more of sections 1–7 completed |
| Practicing | Submitted the assessment, or ran the challenge with at least one check passing |
| Proficient | Sections 1–7 completed and best score of 80% or more |
| Mastered | Proficient, and `challengeStatus().passedAlone` |

- Levels never go down. Revision is suggested 7, 21 and 60 days after the last evidence, and sooner for questions answered wrongly (`assessment-submitted.wrong` holds question ids).
- Streaks count local calendar days with a completed section, a submitted assessment or a challenge run. Visits do not count, and neither should `challenge-started`.
- Sections 8 and 9 in `completedSections` are calculated, so count only 1–7 for Learning and Proficient.
- PRD §5 does not say whether the starter-code check run counts as "ran the challenge". It is not recorded as evidence today (D-39).
- Page size is the main risk: the largest page is 193 KB of a 200 KB budget (`npm run check:size`). Load new heavy parts on demand.

## Next Steps

1. Get the user's answer on Phase 7 approval and on starting Phase 8, if their message has not already given it. On approval, move Phase 7 to Completed in `docs/PROGRESS.md`.
2. `git fetch`, update `main`, and create `phase-8-mastery` from it.
3. Read `docs/PRD.md` §5, the Phase 8 part of `docs/IMPLEMENTATION_PLAN.md`, `CLAUDE.md` sections 7.8 and 11, and `docs/DESIGN_SYSTEM.md`. Write a short plan in `docs/superpowers/plans/`.
4. Extend `rules.ts` and `levelOf`, with a test on both sides of every threshold. Add pure functions for streaks, achievements, weak areas and revision dates.
5. Update the Mastery Tracker (including what the next level needs), Lab Overview, and the lists that show levels.
6. Add export and import of progress in Settings. Validate with `parseEvidence` and merge by id. Test importing into a clean browser.
7. Run `npm run check`, look at the screens in both themes and on a phone width, and update PROGRESS, DECISIONS (next is D-43) and ARCHITECTURE.
8. Report with the eight points in `CLAUDE.md` section 15.1, then ask as described below.

## Key Constraints

- **Branches and PRs.** The user's words: "going forward each phase should go in different barnch and will be push and raise PR by you. But before that ask." So: a new branch for each phase, Claude pushes and raises the PR, and asks first. This is also saved in the project's auto-memory.
- One phase at a time, with the user's approval before the next (`CLAUDE.md` section 15.1).
- Agents were not used this session: the harness says to start them only when the user asks.
- Dark is the default theme. Nunito for text (user's choice), Gabarito for headings, JetBrains Mono for code only.
- Code panels must look like an IDE, with the app's existing syntax colours (user's request).
- The user rejected the old look as "AI ish". No cards, glow, background grids, pill badges or small labels above headings. Colour belongs to shapes.
- ESLint enforces import order: `lib`, `components`, `engines`, `content`, `features`, `app`. Engines cannot import content or each other.
- Next.js 16 differs from older versions: `AGENTS.md` says to read `node_modules/next/dist/docs/` before writing Next.js code.
- Browser tests run the production build on port 3210 in Edge only (`npm run build` first). Smart App Control blocks Playwright's Firefox and WebKit.
- `public/sandbox.html` and `public/challenge.html` are generated and ignored by git.
- The IDE may reformat files after a write, so read a file again before editing it.
- `docs/mockups/shape-language.html` is a throwaway mockup the user may want deleted. The `redesign-shape-language` branch is no longer needed, locally or on GitHub. The user has not asked for either to be deleted.

## Memory Pointers

- Observations:
  - #5042: Phase 8 scope and project state
  - #5039: branch and PR workflow decision
  - #5035: what Phase 7 contains
  - #5002: Phase 7 plan and its decisions
  - #5032, #5033: the focus bug in the check sandbox, and its fix
  - #5040: says GitHub's `main` had Phase 7 under another commit. That is wrong: the extra commit was the squashed redesign (PR #1)
- Searches worth re-running: `mastery levels evidence rules`, `challenge checks sandbox focus`
