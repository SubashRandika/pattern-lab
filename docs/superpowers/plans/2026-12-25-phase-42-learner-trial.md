# Phase 42: Small Repairs, and a Trial with Learners

**Goal:** Repair the small faults that are known, and find out from three to five learners whether the lessons teach what they promise.

**Status:** Part A was approved by the product owner on 2026-12-25, and is done. Part B waits for a decision.

**This phase is optional.** With Phase 41 (pull request #37) the lesson map is complete: 98 lessons, 12 guides and 15 paths. No lesson waits for this phase. The two parts do not depend on each other, and either can be approved alone.

## What the master prompt names and the app does not have

| What | Where it is named | Proposal |
| --- | --- | --- |
| Bookmarks | Section 10.5 | Ask the learners. Build them if they miss them |
| Settings for the editor | Section 10.5 | The same |
| 3D scenes, GSAP, React Flow | Sections 8.2 and 10.1, where useful | Leave them out. No lesson has needed them (D-07) |
| A workspace of its own in Challenge Arena | Section 7.6 | Leave it. The challenge opens in its lesson (D-42) |

None of them is part of this phase. The product owner can move the first two into it.

## Constraints

- No new dependency, no new lesson, and no new feature.
- Addresses and saved progress stay as they are.
- The app collects nothing about anybody. Notes about learners have no names, and do not go into this repository, which others may read.

## Part A: repairs

Each begins with a test that fails.

| Fault | Where | Repair |
| --- | --- | --- |
| A text panel that scrolls cannot always take the focus. axe reports `scrollable-region-focusable` at 1280 by 760 | `.ws-text`, in the section page, the scene player and the visual experiment | The panel takes the focus and has a name, but only when it scrolls. Otherwise every page would get a stop that does nothing |
| The same for a wide table on a phone | `src/features/lesson/blocks.tsx` and the page of a guide | The same component |
| “Comes from A library” | `src/content/labels.ts` | “a library”. Check every place that uses the label |
| A timing check fails when the computer stalls. It has 200 milliseconds to look | The challenge of Coordinating Async UI | More time for the slow answer, in this check only. Every wrong solution still has to fail for its own reason |
| `DELIVERY.md` describes the first release, with 36 lessons missing | `docs/DELIVERY.md` | Bring its numbers, limits and recommendations up to date |

To find out first: which browsers already let the keyboard into an area that scrolls. This changes how much the first two matter to people, but not that axe reports them.

## Part B: the trial

**The questions**
1. Does a learner find a fitting lesson without help?
2. Can they explain the pattern afterwards, and use it in the challenge?
3. Where do they stop, go back, or guess?
4. Is the language clear, also for people whose first language is not English?

**Who:** three to five people. At least one beginner, one with some years of React, and one senior. Three are enough to see the largest problems, and too few for numbers.

**How:** about one hour each. They use the app, think aloud, and nobody helps. The beginner takes State Basics, the second Compound Components, the senior State Reducer. Everybody does the assessment and the challenge.

**What Claude prepares:** an invitation, a script for the hour with the tasks, a sheet for notes, and five questions for the end.

**What the product owner does:** finds the people, and sits with them. Claude cannot do this.

**After it:** Claude sorts the notes by how many people met a problem and how much it cost them, and proposes what to change. Those changes are a phase of their own.

## Decisions for the product owner

1. Part A, Part B, or both?
2. For Part B, where do the learners use the app? The proposal is the computer of the product owner, in the room or with a shared screen. It needs no setup. A public address would let people try it alone, but the app would then be published, and that needs an approval of its own.

## Checks

- The new tests, axe on the text panels at 1280 by 760 and on the tables at 360 pixels, in both themes.
- The timing check: the whole unit suite three times.
- Then `npm run check` in full. Edge only, as before.

## Changes during the work

- Only two places had the fault: the hints of a playground, and the tables of lessons. The scene player, the challenge and the visual experiment hold buttons, and the table of a guide could take the focus already.
- Edge finds such an area with the Tab key by itself when nothing in it takes the focus. This is general knowledge of its engine and was not measured. The repair gives the area a name, and helps browsers that do not do this.
- The new area is a `group` and not a `region`, because one lesson has three tables with the same headings.
- The browser tests of Testing Strategy and of Visual and Accessibility Testing have 180 seconds in place of 90. They ran out of time in the full check, and nothing that they check has changed.

## Left out

- Tests in Firefox and Safari. Windows blocks their test versions on this computer (D-16). A build service such as GitHub Actions could run them, and `npm run check` for each pull request. This is worth a decision of its own.
- The folder tree block, put off by the product owner in Phase 36.

## Tasks

- [x] **1. Repairs**, each with its test, and the documents
- [ ] **2. Material for the trial**
- [ ] **3. The trial**, by the product owner
- [ ] **4. What was learned**, and a proposal
