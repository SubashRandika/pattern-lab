# Phase 11: Curriculum Foundation

**Goal:** Prepare the app for the full curriculum: short lessons, recaps, comparison guides and the new categories, each proven with real content.

**Spec:** CLAUDE.md sections 5.2, 5.3, 6, 10.3 and 14 (Phase 11), and decisions D-58 to D-60.

**Method:** In this session, without subagents, because every task depends on the content model in task 1. Tests first. One commit for each task.

## Constraints

- The three published lessons, their addresses and saved progress keep working. No stored record changes form.
- Adding a short lesson or a guide changes `src/content/` only.
- Pages stay within 200 KB of JavaScript. No new dependencies.
- UI follows DESIGN_SYSTEM.md: no cards, badges or labels above headings.

## Decisions

| Question | Choice |
| --- | --- |
| How does the app know which sections a lesson has? | `topic.sections`, a list of section ids. The build compares it with the lesson's content. The format is worked out from it: full when all nine are there. |
| How do progress rules learn about it? | They take `{ id, sections }` instead of an id. A topic already has that form. |
| What is the highest level of a lesson? | `topLevel(lesson)`: Mastered with a challenge, otherwise Proficient. |
| Where is the recap? | `/patterns/<slug>/recap`. It is not a section, so it records nothing. |
| Where are guides? | `/guides/<slug>`, listed in their own group in the Pattern Library. |
| How does a guide lead to an answer? | A small decision tree in its data. The build checks that every question can be reached, that it ends, and that each approach can be the answer. |

## Review focus

1. A section address that a short lesson does not have gives the 404 page, also when it is the saved place.
2. A path or the overview does not wait for Mastered in a lesson that cannot reach it.
3. Progress saved before this phase gives the same levels as before.
4. A guide or recap works by keyboard, at 320 px, and in both themes.
5. A library filter that hides all lessons does not leave unrelated guides behind.

## Tasks

- [ ] **1. Content model.** `schema.ts`, `labels.ts`, `topics.ts`, `validate.ts`: 12 categories, 9 classifications plus `secondary` (at most 2), `standing`, `source`, `reviewed`, `sections`; optional `scene`, `playground`, `applications` and `challenge`; `recap` required. Tests in `validate.test.ts` for each new rule.
- [ ] **2. Progress rules.** `level.ts` and its callers: needs counted from the lesson's own sections, `topLevel`, next step, achievements, level guide. Tests in `level.test.ts`, `next-step.test.ts`, `achievements.test.ts` for a short lesson with and without a challenge.
- [ ] **3. Short lessons in the app.** Routes, section menu, links, start link, Challenge Arena, Mastery Tracker, library cells. Standing, source and review date on the lesson page. What comes next after the last section.
- [ ] **4. Recaps.** The page, a recap for each of the three lessons with a tested sample, and revision reminders that open it.
- [ ] **5. Comparison guides.** Schema, validation, page, decision questions, library group, links from lessons.
- [ ] **6. Trial content.** The short lesson Rules of React, and the guide "Compound Components or configuration props", with tests of every sample.
- [ ] **7. Curriculum check.** The map against the React and Next.js installed here and their bundled documentation. Correct CURRICULUM.md.
- [ ] **8. Finish.** Browser tests, every screen looked at, `npm run check`, documents.
