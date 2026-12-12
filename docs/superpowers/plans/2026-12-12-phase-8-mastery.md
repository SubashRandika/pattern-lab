# Phase 8: Mastery and Gamification

**Goal:** Learners see what they have shown they can do, what the next level needs, and what to revise. They can keep a copy of their progress.

**Spec:** [IMPLEMENTATION_PLAN.md](../../IMPLEMENTATION_PLAN.md) Phase 8, [PRD.md](../../PRD.md) section 5, CLAUDE.md sections 7.1, 7.8 and 11.

**Method:** In this session, without subagents. Rules first, each with tests on both sides of its threshold.

## Decisions

1. **The level is the highest one whose requirement is met.** Someone who already knows a pattern can go straight to the assessment and be Practicing. Proficient still needs the seven sections.
2. **Study days.** One list of days feeds both streaks and revision: days with a completed section, a submitted assessment or a challenge run.
3. **A streak lasts until the end of the next day,** so it is not shown as lost in the morning.
4. **Revision starts once a lesson is at Practicing.** Before that the learner is still learning it. Coming back when revision is due moves on to the next interval: 7, then 21, then 60 days. Studying earlier only restarts the current one.
5. **Missed questions** come from the latest assessment, and are due 2 days after it. They become weak areas by objective, not by question, so the questions are not given away.
6. **Achievements** are calculated, with the day they were earned. They use fixed numbers of lessons and not "every lesson in a category", so adding lessons never takes one away.
7. **Export holds progress only.** Code drafts, name and theme are not included, and the screen says so. Import merges by record id, so importing twice changes nothing.

## Review focus

| Input or condition | Expected | Test |
| --- | --- | --- |
| Days around a clock change, month end or leap day | Counted as one day each | `day.test.ts` |
| Studied yesterday, not yet today | Streak is kept | `study.test.ts` |
| Passed with the solution's help | Not Mastered, and the tracker says what to do | `level.test.ts`, `mastery.spec.ts` |
| Import: wrong file, newer file, damaged records, same file twice | Explained; nothing lost or doubled | `transfer.test.ts`, `mastery.spec.ts` |
| Saving an import fails | Nothing changes, and the learner is told | `store.test.ts` |
| Imported progress with no saved place | Lab Overview still offers Continue | `mastery.spec.ts` |

## Tasks

- [x] **1. Levels.** `rules.ts`, `levelOf`, `nextLevel`
- [x] **2. Study.** `src/engines/progress/study.ts`: study days, streak, missed questions, revision, first day
- [x] **3. Export and import.** `transfer.ts`, `store.merge`, the repository saves several records at once
- [x] **4. Screens.** Mastery Tracker, Lab Overview, the assessment result, the challenge report, learning paths, Settings
- [x] **5. Finish.** Browser tests, both themes, phone width, documents, `npm run check`
