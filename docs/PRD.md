# PatternLab: Product Requirements

Status: **approved 2026-12-11**

The master prompt in [CLAUDE.md](../CLAUDE.md) is the source of truth for the brand, the screens and the lesson structure. This document does not repeat it. It records what the prompt leaves open, what the first release includes, and how we will know the release works.

## 1. Goal

A React developer picks a pattern and leaves able to **build it without help**. Reading, animation and code editing are the means. The proof is a coding challenge that checks how their component behaves.

The first release has to answer one question: does the full learning loop work for three patterns? Those are Compound Components, Render Props and State Reducer. If it does, adding lessons is content work.

## 2. Learner and journeys

The first user is one person on their own machine, with no account. They know basic React.

| Journey | Steps | Success |
| --- | --- | --- |
| **First visit** | Lab Overview → one suggested lesson → Discover | Reaches a lesson in one click. Empty progress shows what to do next, not a row of zeroes. |
| **Learn a pattern** | Nine lesson sections, in any order | Can leave at any point and resume at the same section. |
| **Prove it** | Assessment → coding challenge → Mastery Tracker | The level changes only when evidence supports it, and the screen says why. |
| **Come back** | Lab Overview → Continue, or a due revision | One obvious next action. |
| **Look something up** | Pattern Library → search or filter → a lesson section | Every section has its own URL. |

## 3. Scope of the first release

**In**

- App shell, design system, dark and light themes
- Lab Overview, Pattern Library, Pattern Explorer, Challenge Arena, Learning Paths, Mastery Tracker, Settings
- Visualization engine with one complete visual experiment per lesson
- Three complete lessons: nine sections each, in TypeScript
- Code Playground running in an isolated sandbox
- Assessments and behaviour-tested coding challenges
- Progress, mastery, streaks, achievements and revision suggestions, stored locally
- Export and import of progress as a file, because browsers can clear local storage

**Out**

- Accounts, sync, a backend, payments (excluded by the master prompt)
- Any lesson beyond the first three
- 3D, GSAP and React Flow: none of the three lessons needs them (D-07)
- Type checking inside the playground (D-04)
- Coding challenges on phones: reading, visual experiments and assessments work there, and the playground is view-and-run

## 4. Rules that keep the product honest

1. **Visualizations match React.** Each claims a specific render order. An automated test runs the real component and fails if the claim is wrong.
2. **Code samples are real files.** They are type-checked with the app, never pasted strings.
3. **Every challenge is proven solvable and proven non-trivial.** The reference solution must pass, and the starter code must fail.
4. **No dead ends.** Nothing is clickable unless it works.
5. **Labels are accurate.** Each lesson states whether it teaches a design pattern, component pattern, React API, state technique, performance practice or architecture approach.

## 5. Mastery model

Levels are calculated from recorded evidence and are never set directly. The thresholds live in one configuration file.

| Level | Requires |
| --- | --- |
| Not Started | Nothing recorded |
| Exploring | Opened any section |
| Learning | 3 or more of the sections before the assessment completed |
| Practicing | Submitted the assessment, or ran the challenge with at least one check passing |
| Proficient | Every section before the assessment completed **and** best assessment score of 80% or more |
| Mastered | Proficient **and** passed every challenge check without having revealed the solution |

- **Short lessons** count only the sections they have. Without a challenge, a lesson ends at Proficient (D-59).
- **Completing a section** takes an action: confirming understanding, reaching the last step of a visual experiment, or running an edited playground. Opening it is not enough.
- **Revealing the solution** unlocks after three failed submissions and all hints. Mastery then needs a pass from fresh starter code on a later day.
- **Levels never go down.** Revision is suggested 7, 21 and 60 days after the last evidence, and sooner for questions answered wrongly.
- **Streaks** count local calendar days with a completed section, submitted assessment or challenge run. Visits do not count.

## 6. Success criteria

| Area | Measure |
| --- | --- |
| Learning loop | The end-to-end journey in master prompt §13.3 passes for all three lessons |
| Extensibility | A fourth lesson can be added without editing any file outside `content/` |
| Accessibility | No serious or critical axe violations on any screen in either theme; whole journey works by keyboard |
| Isolation | The sandbox escape tests in [ARCHITECTURE.md](ARCHITECTURE.md#5-code-playground) pass |
| Durability | Progress survives reloads, schema upgrades and corrupt records |
| Responsive | No horizontal page scroll at 360, 768, 1024 and 1440 px |

## 7. Product owner decisions

- **Phase order:** follow CLAUDE.md exactly.
- **Planned topics in the library, and a git repository:** not requested, so not included.
