# Phase 24: Thirteenth Batch of Lessons

**Goal:** Continue the path Async UI and Resilience with three lessons, Reading Resources with `use`, Optimistic Updates and Recovering from Failure, and write the comparison guide “Suspense or conditional loading”.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. This batch was proposed in the Phase 23 report, as the lesson map suggests; the product owner asked for this plan on 2026-12-18, after merging Phase 23 as pull request #19.

**Method:** As in Phases 12 to 23. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each; then the guide. Each wrong challenge solution stands alone. The browser test of each new challenge runs as soon as the challenge exists. Run the full check in a console of its own (PROGRESS, known issues). Lint only the folders that changed while working; the full check lints everything.

## Constraints

- Content only. No new dependency and no change to the app. If a lesson needs one, ask first.
- Existing lessons, addresses and saved progress stay as they are.
- The sandbox has no network. Servers are modules that wait with timers. The waits between automatic retries are a parameter, so that tests and checks run in milliseconds with real timers (as `giveUpAfter` in Cancelling Requests).
- Optimistic updates can be tested inside `act`, with answers that the test settles itself: what the page shows while an action waits stays on screen until the answer comes. Use a root of your own without `act` only where timing matters (D-86).
- No example or mistake is taught twice. Already taught: reading a promise with `use`, a cache that keeps one promise, a promise made while rendering, starting loads in the click, and `key` on a boundary (Suspense); `use(Context)` and `use` in a condition (Context Provider, Rules of React); where boundaries go, Try again, `key` for other data, errors in event handlers, a boundary for a case you expect, and reporting (Error Boundaries); `useActionState`, `isPending`, an action called outside a transition, answers returned as state, and a saving message with `role="status"` (Actions); stopping requests and time limits (Cancelling Requests); old results kept with a deferred value (Deferred Values); loading, failed and empty in one `status` (Conditional Rendering).
- **Reading Resources with `use`** owns `use` as an API: what it reads, where it may and may not be called, a promise handed down from where loading starts (an event, a parent’s state, a router, a Server Component), and a failure turned into a value with `.catch` where the promise is made. It points to Suspense for boundaries and caches, and to Context Provider for contexts.
- **Optimistic Updates** owns showing the expected result while an action runs: `useOptimistic`, its reducer form, items marked as saving, the fall back to the real state when the action ends, changes from elsewhere, and when not to be optimistic. It points to Actions for `useActionState` and transitions.
- **Recovering from Failure** owns what happens after a failure: a Try again that really tries again, automatic retries for failures that can pass, the last good data kept when a refresh fails, errors outside rendering, and messages that say what to do. It points to Error Boundaries for placing boundaries and reporting, and to Cancelling Requests for time limits.
- **The guide** helps choose between Suspense and conditional loading, with a decision tree. It links to Suspense and Conditional Rendering and records no progress.
- Planned lessons are not named in any text. The nearest are Coordinating Async UI, View Transitions, Activity, Form Actions, Form Validation, Fetching Data, Server Functions, Server and Client Components, Streaming, Server State and Client State, Persisting State, Real-Time UI and Testing Async UI.
- Seven checks for each challenge. The starter passes at most three. Five wrong solutions, each failing for a reason of its own. A check that starts something async finishes it before it ends.
- A recap fits on one screen at 1280 by 760, and its sample is `recap.tsx`. A visualization step’s caption and its list of what ran stay clear of the step buttons at 1280 by 760.
- Example worlds not used before: a podcast app, a chores app for a shared flat, the status page of a bike-share scheme, and a bookshop (the guide).

## Checked before planning

Tested against the installed React 19.3.1 and eslint-plugin-react-hooks 7.1.1 on 2026-12-18. Each becomes a sample test in the lesson that owns it:

- **`use`.** A promise kept in a parent’s state and replaced in an event: the child read it with `use`, and its boundary showed the fallback until it arrived. A context read with `use` after an early return and in a condition worked. In a click handler, `use` threw: for a context, “Context can only be read while React is rendering”; for a promise, React’s “Suspense Exception”. A promise that had already resolved still suspended on its first read.
- **`use` inside `try`/`catch`.** The `catch` received React’s “Suspense Exception”, not the promise’s error, and the part went on showing what the `catch` returned, also after the promise had settled. React logged “`use` was called from inside a try/catch block”, and the lint rule reports “React Hook "use" cannot be called in a try/catch block”.
- **Failures as values.** A promise given `.catch(() => null)` where it was made showed its value, without an error boundary. The same `.catch` called inside the component made a new promise at every render, and React warned “A component was suspended by an uncached promise”.
- **Async components.** An async function component in the browser made React log “… is an async Client Component. Only Server Components can be async at the moment”, and the fallback stayed.
- **`useOptimistic`.** In a transition, the optimistic value showed at once; when the action ended, the real state showed, with the saved item if the action had set it, and without the item if the action had caught a failure. Set outside a transition, nothing changed, and React logged “An optimistic state update occurred outside a transition or action”.
- **Two at once.** Two sends in two transitions: both showed “sending” until the second answer, also after the first answer had arrived; then both were saved. A message from elsewhere, set while one of mine was sending, appeared under it. Inside a `useActionState` action, the second send appeared only when its call started, after the first had finished. An error that the action did not catch went to the nearest error boundary.
- **Keys.** A temporary id as the key of an optimistic item: when the saved item, with the server’s id, replaced it, the row mounted again.
- **Recovery.** A cached promise that had failed: Try again on the boundary read the same promise and failed again at once, without a new request. After the cache had forgotten it, the part loaded again. A promise that failed while a transition read it replaced the content on screen with the boundary’s fallback. A promise that failed in an effect was not seen by the boundary: the part said “Loading” for ever, and the rejection was unhandled.

## The lessons and the guide

| Part | Format | The problem | The visualization | The challenge |
| --- | --- | --- | --- | --- |
| Reading Resources with `use` | Short, advanced, recommended. React API; source React 19.0. Sections: discover, concept, implementation, playground, mistakes, assessment. Without a challenge it ends at Proficient, and says so | A podcast app. The episode page starts loading the transcript as it opens and hands the promise down. `Transcript` should read it only when the listener opens it, with the text size from a context, and say “No transcript for this episode” when there is none. Effects and flags, or a hook that cannot be called after the early return, get in the way | — | — |
| Optimistic Updates | Full, advanced, recommended. State technique, secondary React API; source React 19.0 | A chores app for a shared flat. Ticking a chore or adding one waits 0.8 s for the server, and people tap twice. Setting the state at once and putting it back by hand on a refusal undoes a flatmate’s change that crossed it | One tick: the optimistic value shows at once, the action waits, the real state arrives and the optimistic value gives way to it. A refusal: the action ends without changing the state, so the tick goes back by itself | The chores app. Show ticks and new chores at once, mark them “Saving…”, keep the server’s answer, show chores from flatmates that arrive meanwhile, and say which chore was refused |
| Recovering from Failure | Full, advanced, recommended. Component pattern, secondary state technique; source React | The status page of a bike-share scheme: stations with free bikes, refreshed every 30 seconds, and a station’s details. The server sometimes answers 503. Try again shows the same failure, a failed refresh replaces the list with an error, and a station that does not exist is retried for ever | One part over time: loading, a 503, a wait of 1 s, a retry, a 503, a wait of 2 s, a retry, loaded. Then a refresh fails, and the old list stays with when it was last updated | The status page. Try again loads again, a failure that can pass is retried a few times with growing waits, a missing station is not retried, a failed refresh keeps the last list, and each message says what failed and what to do |
| Suspense or conditional loading | Comparison guide | A bookshop’s book page: the details and the stock load with the page, the reviews later, and “Add to basket” waits for the server in its button | A decision tree that starts from “Does the data come from something that works with Suspense?” | — |

## What could go wrong for a learner

Each line is a claim or a check in the part that owns it:

- `use` inside `try`/`catch`, to show a message when loading fails (Reading Resources with `use`).
- An async component in the browser, to `await` the transcript (Reading Resources with `use`).
- `use` in an event handler or an effect (Reading Resources with `use`).
- `.catch` or `.then` called inside the component: a new promise at every render, and a warning (Reading Resources with `use`, in the concept).
- The optimistic value set outside a transition: nothing shows (Optimistic Updates, a question that points to Actions).
- An action that never sets the real state: the chore disappears when the action ends (Optimistic Updates).
- Optimistic updates inside `useActionState`: the second chore appears only when the first is saved (Optimistic Updates).
- A temporary id as the key: the row mounts again when it is saved, and loses the focus (Optimistic Updates).
- A refusal that takes the tick back without a word (Optimistic Updates).
- Two sends: both say “Saving…” until the last answer (Optimistic Updates, in the concept).
- Optimistic updates for what only the server knows, such as a price, or for what cannot be taken back, such as a payment (Optimistic Updates, in the concept).
- A Try again that reads the same failed promise (Recovering from Failure).
- Retrying every failure, at once and without a limit (Recovering from Failure).
- A failed refresh that replaces the list with an error (Recovering from Failure).
- A promise that fails in an effect, which no boundary sees (Recovering from Failure).
- A message that says “Something went wrong” and nothing else (Recovering from Failure).

## Paths

- **Async UI and Resilience** gets Reading Resources with `use`, Optimistic Updates and Recovering from Failure, in the order of the lesson map, and has nine of its twelve lessons.
- **Forms and Interactive UI** is not opened. It is not in the app’s data yet. With Optimistic Updates it would have three of its seven lessons, with Form Validation, Keyboard and Focus and Form Actions missing from its middle. It opens when they are written.
- Related lessons: Reading Resources with `use` with Suspense, Context Provider, Error Boundaries and Deferred Values; Optimistic Updates with Actions, Transitions, Building Forms and Error Boundaries; Recovering from Failure with Error Boundaries, Suspense, Cancelling Requests and Effects. Suspense, Context Provider, Actions and Error Boundaries link back.

## Tasks

- [x] **1. Reading Resources with `use`** (short)
- [x] **2. Optimistic Updates**
- [x] **3. Recovering from Failure**
- [x] **4. The guide “Suspense or conditional loading”**
- [x] **5. Finish.** The path, related lessons, every new screen looked at in both themes and at phone width, each new playground used in Edge, `npm run check`, documents.

## Changes during the work

- The product owner approved the plan on 2026-12-19, without changes.
- **An async component** showed its content in the tests; the plan said that the fallback stayed. What goes wrong is that each later render brings the loading message back for a moment, and React logs an error. Reading a context after the `await` throws. The lesson teaches that.
- **A promise read for the first time** shows the fallback once, for about 0.3 seconds, even when it arrived long ago. Opening it in a transition keeps the button instead. This became the recommended stage of Reading Resources with `use`, which therefore relates to Transitions instead of Deferred Values.
- **Reading Resources with `use`** has four mistakes: `use` inside `try`/`catch`, an async component, every failure taken for an answer, and waiting before showing the episode. `use` in a click handler became a question.
- **An optimistic value set outside a transition** still shows when a transition starts in the same event; only with no transition at all does nothing show. The question uses that case.
- **An error thrown in an action** reaches the nearest error boundary only with the `startTransition` of `useTransition`. With the one imported from React it is reported as uncaught, and the optimistic value falls back. The lesson says so.
- **A form’s `action`** leaves the typed text in the field until the action ends. The chores form empties its field in the submit event, and the queue mistake says why.
- **`useOptimistic`** takes its type from the real state, so the samples name it: `useOptimistic<Shown[], Change>`.
- **A temporary id as the key** is shown with a link in each row, which a keyboard user can reach; the focus is lost when the saved row replaces it. The server keeps an id it is given, or makes one.
- **Recovering from Failure** shows one station, not a list. The problem section holds the Try again that reads the same promise, the refresh that throws the numbers away, and the loop that tries for ever; the mistakes are a failure in an effect, “Something went wrong”, and unlocking a bike twice when a retry has no request id.
- **The refresh timer** lives in the part that shows the numbers. In the page, it made new promises behind an error, which nothing read, and their failures were unhandled.
- **The browser review** found three things, fixed in the content: the suggestions of Reading Resources with `use` made its text panel scroll (axe, `scrollable-region-focusable`); three captions of Recovering from Failure moved the step buttons at 1280 by 760; and values of the Optimistic Updates diagram were wider than their shape.
