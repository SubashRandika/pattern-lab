# PatternLab: Implementation Plan

Status: **approved 2026-12-11**, using the phase order in CLAUDE.md

Each phase ends with a report and waits for approval. The objectives and acceptance criteria in master prompt §14 still apply; this plan adds detail.

## Phase 1: Design system

**Scope:** tokens for both themes; fonts; logo and favicon; UI components from master prompt §9.2; responsive shell and navigation; a `/design-system` page showing every component state; `DESIGN_SYSTEM.md`.

**Done when**
- The app starts, builds, type-checks and lints cleanly
- Every component appears on the showcase page in both themes, with focus, disabled, loading and error states
- The shell works by keyboard at 360, 768, 1024 and 1440 px
- Automated accessibility checks find no serious issues

## Phase 2: Application foundation

**Scope:** complete the Next.js, TypeScript and styling configuration; folder boundaries and lint rules; theme with no flash on load; evidence store, repository, validation and migration; content schema; Vitest and Playwright configuration; bundle-size check.

**Done when**
- Theme and saved data survive a reload
- Tests cover corrupt records, schema upgrade and unavailable storage
- A broken lesson definition fails the build

## Phase 3: Core screens

**Scope:** all seven screens, section navigation, search and filters, learning path pages, empty, loading and error states. Features from later phases do not appear yet, so nothing looks broken.

**Done when**
- Every route works, including direct links and refresh
- Search finds lessons by alias, and filters are kept in the URL
- "Continue" returns to the last section opened

## Phase 4: Visualization engine

**Scope:** scene model, player, SVG primitives, text outline, reduced motion, three scenes.

**Done when**
- All controls work by mouse and keyboard
- Render-order tests pass for all three scenes
- A new scene needs no engine changes

## Phase 5: Lesson content

**Scope:** three lessons to the definition of done in [CURRICULUM.md](CURRICULUM.md#5-definition-of-done-for-a-lesson). Content for sections 5, 8 and 9 is written and tested here; their interactive parts arrive in Phases 6 and 7.

**Done when**
- All samples compile and all content validates
- Every reference solution passes and every starter fails
- You have reviewed the first lesson (Compound Components) before the other two are written

## Phase 6: Code Playground

**Scope:** editor, compiler, loop guards, sandbox page, console, errors, reset, drafts, resizable panels, watchdog.

**Done when**
- Every row of the isolation table in ARCHITECTURE §5 is an automated test, in Chromium, Firefox and WebKit
- Errors show the correct line, and reset restores the original
- Unsaved edits survive navigation

## Redesign: Shape Language

Done between Phases 6 and 7, so the new screens of Phase 7 are designed once. See the [design](superpowers/specs/2026-12-12-shape-language-design.md) and the [plan](superpowers/plans/2026-12-12-shape-language.md).

## Phase 7: Challenge Arena and assessments

**Scope:** question types, scoring, feedback, hints, challenge workspace, submission, solution reveal rules.

**Done when**
- A wrong answer gets an explanation without the solution being revealed
- Results are saved as evidence and survive a reload
- The complete learner journey passes end to end

## Phase 8: Mastery and gamification

**Scope:** mastery rules, streaks, achievements, revision, weak areas, Mastery Tracker and Lab Overview with real data, export and import.

**Done when**
- Every threshold in PRD §5 has a test on both sides
- The tracker explains what is needed for the next level
- An export can be imported into a clean browser

## Phase 9: Quality

Full regression, accessibility in both themes, responsive checks, performance profiling, security review of the sandbox, data durability, visual consistency.

## Phase 10: Delivery

Documentation, test results, limitations, run instructions, recommended next lessons.

## Phase 11: Curriculum foundation

Short lessons, recaps, comparison guides and the new categories, each proven with real content. See the [plan](superpowers/plans/2026-12-12-phase-11-curriculum-foundation.md).

## Phase 12 and later: curriculum batches

One batch of lessons for each phase, in the order of [CURRICULUM.md](CURRICULUM.md#7-what-to-write-next).
