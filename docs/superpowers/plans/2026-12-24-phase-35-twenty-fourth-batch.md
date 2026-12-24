# Phase 35: Twenty-Fourth Batch of Lessons

**Goal:** Complete the path Testing React with its last two lessons, Visual and Accessibility Testing and Testing Strategy, and publish the guide “Manual memoization or the React Compiler”. PatternLab then has 80 of its 98 lessons and 8 of its 12 guides.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. This batch was proposed in the Phase 34 report and in CURRICULUM.md section 7. Phase 34 was merged as pull request #30.

**Method:** As in Phases 12 to 34. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Every new screen is looked at in both themes and at every width before the full check.

**Status:** approved by the product owner on 2026-12-24, with `storybook` and `@storybook/react` as development packages for the tests of the samples.

## Decision for the product owner

**Storybook as a dev dependency.** The first lesson covers Storybook Interaction Testing. A sample has to compile and run in our tests, so it needs `storybook` and `@storybook/react` 11.1.0, about 19 MB and what they need themselves. They would be used for tests of samples only, as MSW was in Phase 30, and never reach the learner's browser.

- **With them (recommended):** the lesson has a real story, which our tests run.
- **Without them:** the lesson explains stories in words, with no Storybook code.

Either way, **Storybook's own pages cannot be opened on this computer.** Windows Application Control blocks a part of it (`oxc-parser`). This plan does not try to get around that. A story runs as an ordinary test all the same.

## Constraints

- Content only: no change to the app. Two changes outside content: the dependency above, if approved, and one line in `src/test/react-compiler.mjs`, so that the compiler also compiles the samples of the guide in our tests.
- Existing lessons, addresses and saved progress stay as they are. New addresses: `visual-and-accessibility-testing`, `testing-strategy`, and the guide `memoization-or-compiler`.
- Both lessons are short, with the five sections of the other testing lessons. The playground cannot run test tools, so they have no playground and no challenge, end at Proficient, and say so.
- Nothing is taught twice. Already taught:
  - finding by role and label, user-event, and that jsdom has no layout (Testing Components)
  - testing a rule at the smallest part that holds it, and one test for the page (Testing Hooks, Context and Reducers)
  - MSW, waiting, and a fetch that says yes to everything (Testing Async UI)
  - what focus and keys should do (Keyboard and Focus)
  - `memo`, `useMemo`, `useCallback`, and what each costs (Memoization)
  - turning the compiler on, the rules it needs, and what it cannot do (The React Compiler)
- **Visual and Accessibility Testing** owns what only a real browser can show: how a page looks, what covers what, and which accessibility faults a tool finds or misses.
- **Testing Strategy** owns the choice: which risk is caught by which kind of test, how two parts keep to one agreement, test data, and what not to test.
- **The guide** owns the choice between the two ways, also in an app that has both.
- No text names a planned lesson. The limits for recaps, tables, code lines and drawings are as in Phase 34.
- Example worlds not used before: a theatre's box office, a bowling alley's bookings, and a florist for the guide.

## Checked before planning

Tried on 2026-12-24 with React 19.3.1, Vitest 5.1.2, Playwright 1.66, axe and Edge, in temporary files that are removed again.

**What a tool sees**

| Fault | axe in jsdom | axe in Edge |
| --- | --- | --- |
| Pale text | “Cannot tell” | Found |
| A picture without `alt` | Found | not tried |
| A picture with `alt="IMG_0042.png"` | Missed | Missed |
| A `<div>` that is used as a button | Missed | Missed |
| A button with `outline: none` | Missed | Missed |
| A field with only a placeholder | Missed | not tried |

- axe reports “cannot tell” separately, under `incomplete`. A test that looks only at `violations` never sees it.
- A button under another element passes `toBeVisible()`. `click()` refuses it, because the other element is in the way.
- At 320 pixels, a part 500 pixels wide made the page scroll sideways by 200 pixels. One line of a browser test finds that.

**Screenshots**

- The first run has nothing to compare with. It writes the picture, and the test fails.
- A red button instead of a blue one, and a button 2 pixels wider, were found. **One step of blue (`#1f5fd6` to `#1f5fd7`) was not.**
- An endless animation did not disturb the comparison. A clock was hidden with `mask`.
- The file is called `a-win32.png`: each operating system has pictures of its own.

**Agreements between parts**

- A test with a made-up answer `{ price: 1250 }` shows €12.50. When the server renames the field to `priceCents`, that test still passes, and the page shows €NaN. A Zod schema that checks the real answer refuses it.

**Storybook**

- A story with a `play` function ran in Vitest with jsdom, through `composeStories`. One with a wrong expectation failed. It needed `within(canvasElement)`; the shorter `canvas.getByRole` did not work there.

**The compiler, with 100 rows**

| Version | Rows that run while typing | Rows that run when one is selected |
| --- | --- | --- |
| Plain, or `memo` with a function that is new each time | 100 | 100 |
| Compiled, plain | 0 | 100 |
| Compiled, `memo`, and a new function inside `map` | 0 | 100 |
| Compiled, `memo`, and one function for all rows | 0 | **2** |

So the compiler does not replace `memo` for the rows of a long list. That is the centre of the guide.

**Not checked:** Storybook's own pages and its test addon, pictures on another operating system, a screen reader, services that compare pictures in the cloud, and tests in browsers other than Edge. The lessons say nothing about these as if it were seen. React's own pages cannot be opened from the development session.

## The lessons and the guide

| | The problem | What it shows |
| --- | --- | --- |
| Visual and Accessibility Testing (short, advanced, recommended) | The box office of a theatre changes one line of CSS. Every test passes, and a notice now covers the button Pay | A browser test that clicks, a screenshot of one part, axe and its limits, a check with the keyboard, and a story for each state |
| Testing Strategy (short, advanced, recommended) | A bowling alley has 400 tests, all green. The server renames a field, and nobody can book | A list of risks, each with the cheapest test that catches it. One schema for the page, the test data and the check of the server. A function that makes test data. One journey through the whole app |
| Manual memoization or the React Compiler (guide) | A florist's list of orders is slow while somebody types a note, and when they select an order | The same list by hand, compiled, and compiled with one `memo`. The questions: is it measured, does the code follow the rules, is it a long list, is it an existing app |

## What could go wrong for a learner

- “axe found nothing, so the page is accessible” (Visual, a mistake).
- A picture of the whole page, which fails with every change until nobody looks (Visual, a mistake).
- New pictures accepted without looking (Visual, a mistake).
- A browser test for each rule, so the tests take an hour (Strategy, a mistake).
- Test data copied into every test (Strategy, a mistake).
- A number for coverage as the goal (Strategy, a mistake).
- Test data that no longer looks like the server's answer (Strategy, discover).
- Taking out every `memo` because the compiler is on (guide).
- Adding `useMemo` everywhere “to be safe” although the compiler is on (guide).

## Paths

- **Testing React** is complete with five lessons, and gets two more objectives. Learners who completed it can lose its achievement until the new lessons are done, which is a known issue.
- Related lessons: Visual and Accessibility Testing with Testing Components and Keyboard and Focus; Testing Strategy with the other four testing lessons. The guide links to Memoization and The React Compiler.

## Tasks

- [x] **1. Visual and Accessibility Testing**
- [x] **2. Testing Strategy**
- [x] **3. The guide “Manual memoization or the React Compiler”**
- [x] **4. Finish.** The path, related lessons, every new screen looked at in both themes and at every width, the full check, documents (PROGRESS, DECISIONS, CURRICULUM, README, ADDING_A_LESSON when a new trap is found).

## Changes during the work

- **Visual and Accessibility Testing.** Its Playwright samples run as they are written, in a Playwright run of their own (`src/test/playwright-samples.config.ts`), against the box office of the lesson and against broken ones. The stories run in jsdom with `composeStories`. Storybook itself was not started: Windows blocks one of its parts on this computer.
- **Testing Strategy.** Its agreement check runs in our tests against a small server that really runs, once as agreed and once with the renamed field. Its journey runs in Edge against a small app. Both lessons now share `e2e/sample-helpers.ts`. Measured on this computer: about 400 ms for each price in the browser, and under 5 ms for all four as a test of the function.
- **The guide reached another conclusion than this plan.** The plan counted rows that run, and concluded that the compiler does not replace `memo` in a long list. Measured in Edge with production builds, those rows cost almost nothing: each is called, but its date and its JSX are kept. The guide therefore recommends the compiler with plain rows. Median time of the script after one letter / one selection:

  | Version | 300 rows | 10,000 rows |
  | --- | --- | --- |
  | Plain | 22 / 19 ms | 650 / 630 ms |
  | By hand | 0.4 / 0.5 to 0.8 ms | 3 / 3 ms |
  | Compiled, plain | 0.3 / 0.4 to 0.6 ms | 0.5 / 4 to 5 ms |
  | Compiled, by hand as well | 0.3 / 0.4 ms | 0.5 / 2.5 to 3 ms |

- **A missing dependency in old memoization** makes the compiler leave the component as written (“Existing memoization could not be preserved”). The guide shows this as the harm of memoization “to be safe”.
- **`src/test/react-compiler.mjs` did not need its change.** The guide's tests load each sample twice, as written and compiled. The lint rule for dependencies is off for the one sample that is wrong on purpose (`eslint.config.mjs`).
