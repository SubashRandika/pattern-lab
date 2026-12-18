# Phase 22: Eleventh Batch of Lessons

**Goal:** Open the path Async UI and Resilience with three lessons: Suspense, Error Boundaries and Actions.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. The product owner chose this batch on 2026-12-18, out of three: these three in the order of the path, the same with Reading Resources with `use` moved forward, or the same with Cancelling Requests.

**Method:** As in Phases 12 to 21. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Each wrong challenge solution stands alone, because a browser test loads it into the sandbox. The browser test of each new challenge runs as soon as the challenge exists, not only in the full check. Run the full check in a console of its own, not as a background job of the shell (PROGRESS, known issues).

## Constraints

- Content only. No new dependency and no change to the app.
- Existing lessons, addresses and saved progress stay as they are.
- The sandbox has no network. Data arrives from modules that wait with timers, as in earlier lessons.
- No example or mistake is taught twice. Already taught: what it means that a component suspends, `lazy`, a boundary around the part that waits and not the whole page, `role="status"` on a fallback, `startTransition` keeping the old screen, a fallback kept for a moment so the page does not flicker (Code Splitting); an error boundary class whose fallback is a render prop with Try again (Render Props); an error while rendering removes the whole page (Dynamic Component Composition); ignoring old answers in an effect (Effects); a form `action` that takes a function and empties the fields, one status and an answer for each outcome, a second click ignored (Building Forms).
- **Suspense** owns waiting for data: a component reads a promise with `use` from a data module that keeps one promise for each address, and the nearest boundary waits. `use` is shown in one line, as a tool the module comes with. Its rules (conditions, context, promises from the server) are left to its own lesson. Suspense owns the one mistake that every reader of data meets: a promise made while rendering.
- **Error Boundaries** owns what a boundary catches and what it does not, where to put boundaries, starting again with a key, and reporting. It shows Try again only as the reset, and points to Render Props for the fallback as a function.
- **Actions** owns `useActionState`, functions in `startTransition`, pending state, the order of actions, and errors. Building Forms has the form `action`; `useFormStatus` and `requestFormReset` are left to their own lesson.
- Planned lessons are not named in any text. The nearest are Reading Resources with `use`, Transitions, Deferred Values, Optimistic Updates, Recovering from Failure, Coordinating Async UI, Cancelling Requests, Form Actions, Fetching Data, Streaming, Server Functions, Class Components and Testing Async UI.
- Seven checks for each challenge. The starter passes at most three. Five wrong solutions, each failing for a reason of its own.
- A recap fits on one screen at 1280 by 760, and its sample is `recap.tsx`.
- Example worlds not used before: a page for a mountain walk, a parcel-tracking page, and a team chat. (The photo album is in Events, and the dashboard of parts in Dynamic Component Composition.)

## Checked before planning

Tested against the installed React 19.3.1 on 2026-12-18. Each becomes a sample test in the lesson that owns it:

- A component that makes its promise while rendering and reads it with `use` renders again and again, and its boundary never leaves the fallback (four renders in half a second, still “Loading”). React logs nothing in the test.
- Two components that wait inside one boundary appear together, when the slower one is ready.
- In nested boundaries, the outer content appears as soon as it is ready (after about 18 ms), while the inner boundary still shows its fallback.
- An error thrown in a click handler does not reach an error boundary. It goes to the window.
- Moving to another walk: without a transition, the boundary shows its fallback, with or without a `key`. In a transition, the old walk stays on screen until the new one is ready (about 190 ms); with `key={walk}` on the boundary, the fallback shows at once (about 30 ms), then the new walk.
- In tests, a click that makes a component wait must be inside an awaited `act`. Otherwise React may never show what arrives.
- An error thrown in an async function given to `startTransition` from `useTransition` reaches the nearest error boundary. Whether the same holds for `startTransition` imported from React was not settled (the first test did not await the click); check it before the lesson says anything about it.
- `useActionState` runs actions one after another: with A slow and B fast, the log is “start A, end A, start B, end B”, and the page shows B at the end.
- An error thrown in a `useActionState` action reaches the nearest error boundary.

## The lessons

| Lesson | Format | The problem | The visualization | The challenge |
| --- | --- | --- | --- | --- |
| Suspense | Full, intermediate, recommended. Rendering technique; source React, `use` since 19 | A page for a mountain walk: the route, the weather and walkers’ reports, each loaded in an effect with a flag of its own. Three spinners, parts that pop in in any order, and a page that jumps | The tree with two boundaries. The route arrives and the outer boundary shows the page; the reports still wait behind their own fallback, then appear. The weather and the route, in one boundary, appear together | The walk page with its data module. Place the boundaries: the title at once, route and weather together, reports on their own, fallbacks with `role="status"`, and choosing another walk, which happens in a transition, shows the fallback instead of the last walk (a `key`) |
| Error Boundaries | Full, intermediate, recommended. React API | A parcel-tracking page. The suggestions under the parcel fail, and the whole page, with the parcel’s status, disappears | A part throws while rendering. The error climbs to the nearest boundary, which shows its fallback; the parts beside it stay. A click that throws goes past every boundary | The tracking page. Write a boundary for each optional part: its fallback says what failed with `role="alert"`, Try again draws the part again, another parcel starts the boundary again (a `key`), and each error is reported once with its component stack |
| Actions | Full, intermediate, recommended. React API; source React, since 19 | A team chat renames a channel. A hand-written `isSaving`, an error flag and a try-and-finally, and two quick renames that finish in the wrong order | Two renames go into `useActionState`. They run one after another, `isPending` stays true until the last one ends, and the name that the server gave back is the one shown | The rename form of the same chat. Replace the hand-written state with `useActionState`: pending text, a name that is taken shows a message and keeps what was typed, renames in order, and an unexpected error goes to the boundary |

## What could go wrong for a learner

Each line is a claim or a check in the lesson that owns it:

- A promise made while rendering never settles for React, and the page waits forever (Suspense).
- A boundary inside the component that waits does not catch it; the boundary must be above (Suspense).
- A child that starts its own load only when its parent has finished makes the loads wait for each other; start both above (Suspense).
- Moving to another walk in a transition keeps the old walk on screen until the new one is ready, so the page shows one walk’s name above another walk’s route. A `key` on the boundary shows the fallback instead (Suspense).
- An error in an event handler or a timer is not caught; handle it where it happens and keep it in state (Error Boundaries).
- A boundary that catches its own error, or one fallback for the whole page (Error Boundaries).
- Try again without changing anything throws the same error at once (Error Boundaries).
- State set after an `await` in `startTransition` is not part of the transition unless it is wrapped again (Actions).
- An expected error, such as a name that is taken, thrown instead of returned: the boundary replaces the form (Actions).
- A form `action` empties the fields after the action, also when the answer is no; keep what was typed with `defaultValue` from the state (Actions).

## Paths

- **Async UI and Resilience** opens with Suspense, Error Boundaries and Actions, three of its twelve lessons, after Reusable Logic and Custom Hooks in `paths.ts`.
- The three lessons go into `topics.ts` with the category `async`, which has no lessons yet. Related lessons: Suspense with Code Splitting and Effects; Error Boundaries with Render Props and Dynamic Component Composition; Actions with Building Forms and Effects.

## Tasks

- [x] **1. Suspense**
- [x] **2. Error Boundaries**
- [x] **3. Actions**
- [x] **4. Finish.** The path and its place in the Pattern Library, related lessons, every new screen looked at in both themes and at phone width, each new playground used in Edge, `npm run check`, documents.

## Changes during the work

- The waterfall of Suspense is the one measured in its own page, after a switch in a transition, not a child that waits for its parent. The click starts all three loads (D-84).
- “Moving to another walk in a transition … shows one walk’s name above another walk’s route” was wrong: in a transition nothing changes until the new walk is ready, so the click seems to do nothing. The lesson says so.
- The mistake about state set after an `await` was dropped: no visible fault in React 19.3.1. Actions has a mistake about calling the action outside a transition instead.
- The path goes after Rendering and Performance, as in CLAUDE.md section 7.7.
- The sandbox shows an error that a boundary catches in the console, with the product owner’s approval (D-83).
- Long visualization steps were split, so that the step buttons do not cover their text at 1280 by 760.
