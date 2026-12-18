# Phase 23: Twelfth Batch of Lessons

**Goal:** Continue the path Async UI and Resilience with three lessons, Cancelling Requests, Transitions and Deferred Values, and write the comparison guide “`useTransition` or `useDeferredValue`”.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. The product owner chose this batch on 2026-12-18, out of three: these three lessons with the guide, the same with Reading Resources with `use` instead of the guide, or the three lessons alone.

**Method:** As in Phases 12 to 22. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each; then the guide. Each wrong challenge solution stands alone. The browser test of each new challenge runs as soon as the challenge exists. Run the full check in a console of its own (PROGRESS, known issues). Lint only the folders that changed while working; the full check lints everything.

## Constraints

- Content only. No new dependency and no change to the app. If a lesson needs one, ask first.
- Existing lessons, addresses and saved progress stay as they are.
- The sandbox has no network. Servers are modules that wait with timers. For Cancelling Requests, the server takes an `AbortSignal`, as `fetch` does.
- No example or mistake is taught twice. Already taught: ignoring an old answer in an effect’s cleanup, and the mistake “The last answer wins” (Effects); `startTransition` keeping the old screen while code loads (Code Splitting); a transition keeping the last walk, and `key` to show a fallback instead (Suspense); async functions in `startTransition`, `isPending`, and calling an action outside a transition (Actions); one long function that no transition can split (Web Workers); `memo` and stable props (Memoization, Avoiding Unnecessary Re-renders).
- **Cancelling Requests** owns stopping the request itself with `AbortController`: in an effect’s cleanup, for each new search, on a timeout, and when the person leaves. It points to Effects for ignoring answers.
- **Transitions** owns urgent and non-urgent updates: the field answers at once, the slow part follows, an update that is already behind is dropped, and `isPending` says that the page is behind. It points to Code Splitting, Suspense and Actions for what they already showed.
- **Deferred Values** owns showing a value one step behind: when you do not own the update, a deferred copy for the slow part, `memo` on that part, `initialValue`, and old results kept instead of a fallback.
- **The guide** helps choose between the two, with a decision tree. It links to both lessons and records no progress.
- Planned lessons are not named in any text. The nearest are Reading Resources with `use`, Optimistic Updates, Recovering from Failure, Coordinating Async UI, View Transitions, Activity, Fetching Data and Testing Async UI.
- Seven checks for each challenge. The starter passes at most three. Five wrong solutions, each failing for a reason of its own. A check that starts something async finishes it before it ends.
- A recap fits on one screen at 1280 by 760, and its sample is `recap.tsx`. A visualization step’s caption and its list of what ran stay clear of the step buttons at 1280 by 760.
- Example worlds not used before: an airport’s departures search, a photo library, and a dictionary.

## Checked before planning

Tested against the installed React 19.3.1 on 2026-12-18, rendering without `act`, as a browser does, with a grid of 40 slow items (2 ms each). Each becomes a sample test in the lesson that owns it:

- Without a transition, each key took about 100 ms to appear in the field, because the grid rendered first.
- With the grid’s filter set in a transition, or read through `useDeferredValue`, each key appeared after about 8 ms, and the grid followed.
- Setting the field’s own value in a transition: the typed letter did not appear until the transition had finished.
- `useDeferredValue` with a grid that is not wrapped in `memo`: keys took about 90 ms again, and the grid rendered twice for each key, once with the old value and once with the new.
- `useDeferredValue(value, initialValue)` rendered first with the initial value, then with the value.
- A query read with `use` inside `Suspense`: without a deferred value, “Loading” replaced the results while new ones loaded; with one, the old results stayed until the new ones arrived.
- An effect that aborts its request in its cleanup, in Strict Mode: the first request was stopped by the second run of the effect, the next one by the new query, and only the last one answered. `abort()` rejects with an `AbortError`; `AbortSignal.timeout(ms)` with a `TimeoutError`.

## The lessons and the guide

| Part | Format | The problem | The visualization | The challenge |
| --- | --- | --- | --- | --- |
| Cancelling Requests | Full, intermediate, recommended. State technique; source: the browser | An airport’s departures search. Each letter starts a request, and every request runs to the end: the server does work for nothing, and a slow phone waits for answers that are thrown away | Typing L, LO, LON: each new letter’s effect aborts the request before it, so one request at a time is alive | The departures search. Stop the request before each new one and when the page closes, ignore `AbortError` but show real errors, and give up after a time with a message |
| Transitions | Full, advanced, recommended. Rendering technique | A photo library with a filter field and a grid that takes long to render. Typing lags, letters appear in bursts | One key: the field’s update commits at once; the grid’s update renders after it, and a newer key drops it. `isPending` dims the grid meanwhile | The library. Keep the field’s value urgent, put the grid’s filter in a transition, and show that the grid is behind |
| Deferred Values | Full, advanced, recommended. Rendering technique | A dictionary whose search field is a component from a library: the page receives the text and cannot wrap the update. The results lag behind every key | One key: React renders with the old deferred value first (the `memo` list is skipped), then with the new one in the background | The dictionary. Defer the text for the results, keep the old results while new ones load, and say that they are behind |
| `useTransition` or `useDeferredValue` | Comparison guide | Two slow screens: one where the page owns the update, one where it only receives a value | A decision tree that starts from “do you call the function that sets the state?” | — |

## What could go wrong for a learner

Each line is a claim or a check in the part that owns it:

- An abort that the code reports as an error, so the page shows “Something went wrong” while the person types (Cancelling Requests).
- A controller made outside the effect, shared by every request (Cancelling Requests).
- Aborting does not undo what the server has already done; a change sent to the server is not something to cancel this way (Cancelling Requests).
- The field’s own value in a transition: letters do not appear (Transitions).
- A transition does not make a slow component faster, and cannot split one long function (Transitions, pointing to Web Workers).
- `isPending` shown by hiding the old grid, which throws away what transitions keep (Transitions).
- A deferred value given to a part that is not wrapped in `memo`, or given new objects at every render (Deferred Values).
- Deferring the value that the field itself shows (Deferred Values).

## Paths

- **Async UI and Resilience** gets Cancelling Requests, Transitions and Deferred Values, in the order of the lesson map, and has six of its twelve lessons.
- **Rendering and Performance** stays complete as it is. Transitions and Deferred Values are related lessons of Avoiding Unnecessary Re-renders, Memoization and Web Workers.

## Tasks

- [x] **1. Cancelling Requests**
- [x] **2. Transitions**
- [x] **3. Deferred Values**
- [x] **4. The guide `useTransition` or `useDeferredValue`**
- [x] **5. Finish.** The path, related lessons, every new screen looked at in both themes and at phone width, each new playground used in Edge, `npm run check`, documents.

## Changes during the work

- The time limit of Cancelling Requests is a parameter (`giveUpAfter`), because fake timers do not drive `AbortSignal.timeout`.
- Transitions, Deferred Values and the guide are tested without `act`, in a root of their own (D-86).
- Deferred Values left out the mistake “deferring the value that the field shows”, which Transitions teaches; it has “a new object at every render” instead.
- Transitions has three mistakes: the field’s own value in a transition, hiding the old grid, and one long component.
