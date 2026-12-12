# Phase 7: Challenge Arena and Assessments

**Goal:** Learners prove what they know in an assessment, and prove what they can build in a challenge whose behaviour is really checked.

**Spec:** [IMPLEMENTATION_PLAN.md](../../IMPLEMENTATION_PLAN.md) Phase 7, [PRD.md](../../PRD.md) sections 4 and 5, [ARCHITECTURE.md](../../ARCHITECTURE.md) section 5. The questions, challenges and checks were written and tested in Phase 5.

**Method:** In this session, without subagents.

## Decisions

1. **Answers are final, then explained.** Each question is answered once. A wrong answer explains why that answer is wrong, without showing the right one. At the end the learner can take the whole assessment again, with the options in a new order.
2. **Same checks, same runner.** The code that runs a challenge's checks is shared by the sandbox and our own tests.
3. **Checks get their own frame.** Each check run uses a new hidden sandbox, because checks look at the whole page and must not see the preview. It loads a separate page, so the playground does not have to download Testing Library.
4. **What counts as a try.** Running the checks on changed code that compiles and loads. Code with a syntax error, or the same code again, is not a new try.
5. **The solution** opens after three tries that do not pass and all hints, or once every check passes.
6. **Assisted passes.** After the solution has been shown, a pass is marked as assisted until the learner starts again from the starter code on a later day. A new `challenge-started` record notes the first change to the starter code.
7. **Sections 8 and 9 are complete** at a score of 80%, and when every check passes. This is calculated from the results, not stored.
8. **Challenge Arena lists and links.** It shows every challenge and assessment with the learner's results. The work happens in the lesson's own section, so there is no second address for the same thing.

Levels above Exploring still arrive in Phase 8.

## Review focus

| Input or condition | Expected | Test |
| --- | --- | --- |
| Correct options are always first in the content | Options are shuffled | `grade.test.ts` |
| Reload in the middle of an assessment | Continues at the next question, same order | `assessment.spec.ts` |
| Learner code that hangs, throws while loading, or does not compile | Explained, and not counted as a try | `challenge.spec.ts` |
| The preview shows the same text as the checks look for | Checks are not affected | `challenge.spec.ts` |
| Solution shown, then passed on the same day | Pass is marked as assisted | `summary.test.ts` |

## Tasks

- [x] **1. Checks in the sandbox.** `src/lib/checks.ts` (types), `sandbox/run-checks.ts` (shared runner), `sandbox/checks.ts` and `public/challenge.html`, `src/engines/playground/checker.ts`
- [x] **2. Progress rules.** `rules.ts`, `bestScore`, `challengeStatus`, sections 8 and 9 in `completedSections`, `challenge-started`
- [x] **3. Assessment.** `src/features/assessment/`: `grade.ts`, `attempt.ts`, `line-picker.tsx`, `assessment.tsx`
- [x] **4. Challenge.** `src/features/challenge/`: `challenge-code.tsx`, `challenge-help.tsx`, `check-report.tsx`; `Playground` accepts extra tools and an extra panel
- [x] **5. Challenge Arena.** `/challenges`, with a title, kind and objective for each challenge
- [x] **6. Finish.** The complete learner journey for all three lessons, accessibility of every new state, documents, `npm run check`
