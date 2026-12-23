# Phase 30: Nineteenth Batch of Lessons

**Goal:** Open the path Testing React with its first three lessons, all short: Testing Components (beginner), Testing Hooks, Context and Reducers (intermediate) and Testing Async UI (advanced). Testing Components is also the last planned lesson for beginners.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. This batch was proposed in the Phase 29 report and in CURRICULUM.md section 7. Phase 29 was merged as pull request #25.

**Method:** As in Phases 12 to 29. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Every new screen is looked at in both themes and at every width before the full check. Types, lint and unit tests do not depend on each other and run at the same time. The browser tests run alone, after the build, with the computer kept awake, because some of them measure time.

**Status:** approved by the product owner on 2026-12-23, with MSW 3.0.13 as a dev dependency.

## Decided: MSW

**May MSW be added as a dev dependency?** Testing Async UI has to answer requests in a test. CLAUDE.md section 6.4 names MSW for this. It would be `msw` 3.0.13 (MIT), an exact version, for the tests of samples only, as TanStack Query, Zustand and XState are (D-94, D-96). The app does not import it, and learners download nothing more. It brings about 49 packages and 17 MB to `node_modules`. It is installed without its install scripts, which our tests do not need.

Without it, the lesson would replace `fetch` by hand and only name MSW. That teaches the weaker way: a replaced `fetch` answers any address and any method.

## Constraints

- Content only. No change to the app, and no new dependency except MSW, if approved. The path Testing React is new data in `paths.ts`. The category for testing exists already.
- Existing lessons, addresses and saved progress stay as they are. New addresses: `testing-components`, `testing-hooks` and `testing-async-ui`.
- **No playground, visualization or challenge.** The sandbox runs components, not Vitest, and a test file there would have nothing to run it. Each lesson has the five sections of a short lesson, ends at Proficient, and says so.
- **The samples are real tests.** A sample named `*.test.tsx` runs with our own tests. For each main one, our tests also swap in a broken component and require the sample to fail, because a test that cannot fail proves nothing. Samples that show a mistake either pass when they should not, or fail with a message that the lesson quotes, and our tests prove which.
- No example or mistake is taught twice. Already taught: that a reducer's rules can be tested without rendering (named in Reducers, not shown); how each async feature works (Suspense, Error Boundaries, Actions, Cancelling Requests, Recovering from Failure). These lessons test such features and point back for how they work.
- **Testing Components** owns what a test is for, the queries by role, label and text, `getBy`, `queryBy` and `findBy` in one line each, user-event, tests that do not depend on each other, components that are easy to test, and what `act` is.
- **Testing Hooks, Context and Reducers** owns when to test through a component and when alone, `renderHook` with `act`, `rerender`, `unmount` and `wrapper`, a provider in a test, a hook that throws without one, and reducers tested as functions, one change at a time and as a series of events.
- **Testing Async UI** owns waiting (`findBy`, `waitFor`), answers that the test holds back, requests answered by MSW, failures and retries, Suspense and error boundaries in a test, and fake timers.
- Planned lessons are not named in any text. The nearest are Visual and Accessibility Testing and Testing Strategy, so these lessons do not teach screenshots, axe, Storybook, Playwright, test data factories, or how many tests of each kind to write.
- A recap fits on one screen at 1280 by 760, with at most 24 lines of code. No table wider than three columns. A sample is shown once on a page. Objectives and summaries are plain text.
- Example worlds not used before: a swimming pool's course sign-up, a board-game café's score sheet, and a blood-donation centre's appointments.

## Checked before planning

Tested on 2026-12-23 with React 19.3.1, Vitest 5.1.2, Testing Library (React 16.3.3, user-event 14.6.15) and jsdom 31.2.0. MSW 3.0.13 was tried outside the project. Each becomes a test in the lesson that owns it:

- **Queries.** `getByRole('button')` does not find a `<div>` with `onClick`: “Unable to find an accessible element with the role "button" and name "Save"”. Two matches make `getBy` throw. `queryBy` gives `null` for none.
- **User-event and fireEvent.** `user.type` sends the keys and respects `maxLength`. `fireEvent.change` sends one change, no key and no focus, and puts six characters in a field with `maxLength={3}`. user-event refuses to click an element with `pointer-events: none`; `fireEvent.click` clicks it.
- **A forgotten `await`.** Right after `user.click(…)` without `await`, the page still shows the old total.
- **`act` and cleanup depend on the setup.** Testing Library sets up both by itself only when Vitest's `globals` are on. With them off, as in this project, `IS_REACT_ACT_ENVIRONMENT` is not set, React writes no warning about updates outside `act`, and each project must call `cleanup` after each test itself. The lesson says which setup its samples use.
- **`renderHook`.** A value taken out of `result.current` before a change stays old (1, while `result.current` has 2). `rerender` keeps the state and changes the arguments. A hook that throws makes `renderHook` throw. `wrapper` gives it a provider. `reactStrictMode: true` runs effects twice.
- **Reducers.** A reducer that changes its state in place still returns the right value, so a test of the value alone passes. With a frozen state it throws “Cannot add property 0, object is not extensible”.
- **Suspense.** When a component reads a promise with `use`, a plain `render` stays at the fallback, and `findBy` does not help. After `await act(async () => { render(…) })` the content is there. A promise that the test answers shows both states in order.
- **Error boundaries.** The boundary's message is found as usual. React also writes the error to the console, unless `render` gets `onCaughtError`.
- **Waiting.** `findBy` gives up after about one second. `queryByRole('alert')` is `null` before an answer arrives, so a test that no error is shown passes too early.
- **Fake timers.** With `vi.useFakeTimers()`, user-event waits for ever, also with `advanceTimers: vi.advanceTimersByTime`. It works with `vi.useFakeTimers({ shouldAdvanceTime: true })`. `fireEvent` works either way.
- **Requests.** A `fetch` replaced by hand answered a `DELETE` to a wrong address, and its answer had no `ok`. With MSW, a list, status 500, a network error, an answer held back and `resetHandlers` between tests all worked in jsdom.
- **MSW 3 renamed a setting.** `onUnhandledRequest`, known from older versions and many articles, is ignored without a word: the request went to a real server that was running on the same computer. The setting is now `onUnhandledFrame: 'error'`. The lesson uses it and says so.

## The lessons

| Lesson | The problem | What the implementation shows |
| --- | --- | --- |
| Testing Components (short, beginner, recommended) | A pool's sign-up for a swimming course. Its tests look for class names and state. A new class name breaks them all, while the button that a keyboard cannot reach passes | From a test of the inside to one of what the person sees: find by role and label, act with user-event, check the page. Then one test for each rule: a full course, a missing age. Then a component made easier to test by taking what it needs as props |
| Testing Hooks, Context and Reducers (short, intermediate, recommended) | A board-game café's score sheet. Every rule is tested through the whole page, so a wrong bonus fails nine tests and none says where. The undo has no test at all | The reducer as a function, with a frozen state. A series of events. `useScores` through a small component, then with `renderHook` where no component fits. The provider in a `wrapper`, and the error without one |
| Testing Async UI (short, advanced, recommended) | A blood-donation centre's appointments. The tests wait 500 ms and hope. They fail on a busy computer, and pass while the page shows nothing when the server says no | Wait for what appears, not for a time. MSW answers the request; one test holds the answer back to see the loading state; one answers 500, then succeeds on Try again. Then Suspense, an error boundary, and a timer |

## What could go wrong for a learner

Each line is a claim, a mistake or a question in the lesson that owns it:

- Finding elements by class or test id where a role or a label exists (Testing Components, discover).
- A forgotten `await` before a user action (Testing Components, a mistake).
- `fireEvent.change` where a person types, which passes over `maxLength` (Testing Components, a mistake).
- Tests that share a component or a value, and pass only in one order (Testing Components, a mistake).
- `getBy` to check that something is not there (Testing Components, a question).
- `act` around everything (Testing Components, a question).
- Taking values out of `result.current` (Testing Hooks, a mistake).
- A reducer that changes its state, with a test that passes (Testing Hooks, a mistake).
- A fake version of the context, so that the real provider is never tested (Testing Hooks, a mistake).
- `renderHook` for a hook that one component uses (Testing Hooks, a question).
- Waiting for a fixed time (Testing Async UI, discover).
- Checking that no error is shown before the answer has arrived (Testing Async UI, a mistake).
- An action inside `waitFor`, which can run many times (Testing Async UI, a mistake).
- `fetch` replaced by hand, which accepts a wrong address (Testing Async UI, a mistake).
- Fake timers that make user-event wait for ever (Testing Async UI, a mistake).
- A plain `render` for a component that suspends (Testing Async UI, the Suspense stage and a question).

## Path

- **Testing React** opens with three of its five lessons, in the order of the lesson map. It is new in `paths.ts`, with its summary, prerequisites and objectives. Learners need State Basics, Events and Building Forms for the first lesson.
- Related lessons: Testing Components with Events, Building Forms and Keyboard and Focus; Testing Hooks with Custom Hooks, Reducers and Context Provider; Testing Async UI with Suspense, Error Boundaries, Cancelling Requests and Recovering from Failure. Custom Hooks, Reducers, Context Provider, Suspense and Error Boundaries link back.

## Tasks

- [x] **1. Testing Components**, with the way to prove that a sample test fails for a broken component
- [x] **2. Testing Hooks, Context and Reducers**
- [x] **3. Testing Async UI**, with MSW
- [x] **4. Finish.** The new path, related lessons, every new screen looked at in both themes and at every width, the full check, documents (PROGRESS, DECISIONS D-100 and D-101, CURRICULUM, README, ADDING_A_LESSON when a new trap is found).

## Changes during the work

- **Testing Components:** `src/test/describe-sample.ts` runs a sample that holds tests, and says of each one whether it must pass or fail, so our tests prove that a sample notices a broken component. Samples that show a mistake are named `mistake-…-wrong.tsx`, without `.test`, so they run only there. This project's `restoreMocks` empties a shared `vi.fn()` between tests, so the mistake about sharing uses a list. The three ways to find a part became a list, because as a table they scrolled sideways on a phone.
- **Testing Hooks, Context and Reducers:** the problem has three tests that one wrong rule fails, not nine: three show it, and more would only be longer. A reducer that changes its state in place never shows the new score on the page, also not after another click; a test keeps this.
- **Testing Async UI:** the sample that hangs runs last in its file, with a limit of one second. The tests of the MSW settings call an address that does not exist, because an unknown request really goes out to the network with the old setting.
- **The finish:** the full check passed at the first attempt. The review was a self-review.
