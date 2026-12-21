# Phase 27: Sixteenth Batch of Lessons

**Goal:** Take the path React State Architecture from six to nine of its eleven lessons, with Server State and Client State (short, intermediate), Persisting State (full, intermediate) and External Stores (full, advanced), and add the comparison guide “Context or an external store”.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. This batch was proposed in the Phase 26 report; the product owner asked for this plan on 2026-12-21, after merging Phase 26 as pull request #22.

**Method:** As in Phases 12 to 26. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Each wrong challenge solution stands alone. The browser test of each new challenge runs as soon as the challenge exists. Every new screen is looked at in both themes and at every width before the full check. The full check runs in a console of its own (PROGRESS, known issues).

## Constraints

- Content only. No change to the app, and no dependency of the app. If a lesson needs one, ask first. A browser test of a lesson is allowed.
- **Two libraries run in tests only.** With the product owner’s permission, TanStack Query and Zustand are dev dependencies. They appear in real-world samples that our tests run. The app never imports them, and the playground cannot. Each lesson first builds the idea in a few lines of plain React. SWR and Redux Toolkit are named only.
- Existing lessons, addresses and saved progress stay as they are.
- **The sandbox has no `localStorage`.** It throws a `SecurityError` there (measured below). The playground and the challenge of Persisting State get their storage as a parameter: a pretend one that lives as long as the page, with a button that opens the app again. That a storage can be missing is also a claim of the lesson. Servers and feeds are modules with timers, and their waits are parameters.
- No example or mistake is taught twice. Already taught: `useStored`, a small hook that saves (Custom Hooks); a copy of a chosen object that goes stale (Derived State); who owns state (Where State Lives); a list by id (Structuring State); splitting contexts, and the pointer to external stores (Efficient Context); `useSyncExternalStore` for `navigator.onLine` in one sample (Recovering from Failure); a promise cache for Suspense (Suspense); retries and old data after a failure (Recovering from Failure); answers out of order (Effects, Cancelling Requests); the default values of a form’s fields and a draft on the server (Form Actions).
- **Server State and Client State** owns the difference: who owns each value, that a value from the server is a copy with an age, where each kind lives, one shared copy for every part that shows it, and reading again after a change. It points to Suspense, Actions, Optimistic Updates and Recovering from Failure for the rest.
- **Persisting State** owns what to save and where (memory, the address, `sessionStorage`, `localStorage`, IndexedDB, a server), when to save, reading saved data that may be missing, broken or old, versions and migrations, a storage that refuses, a second tab, and the first render when the server renders the page.
- **External Stores** owns `useSyncExternalStore`: subscribe, snapshot and server snapshot, a store in a few lines, reading only a part, snapshots that must stay the same, adapters for something that is not React, and why an effect is not enough. Efficient Context keeps contexts.
- Planned lessons are not named in any text. The nearest are State Machines, Composing State Management, Observer and Pub/Sub, Dependency Injection, Hydration, Fetching Data, Rendering Strategies, Layers and Data Access, Real-Time UI and Browser APIs.
- Seven checks for each challenge. The starter passes at most three. Five wrong solutions, each failing for a reason of its own, in jsdom and in Edge. Every check answers what it started, also when it fails (D-92).
- A recap fits on one screen at 1280 by 760, with at most 24 lines of code. A visualization’s captions leave the step buttons where they are at 1280 by 760. A playground’s “Try this” does not make the text panel scroll at 1280 by 900. A name in a circle fits the circle. No table wider than three columns. A sample is shown once on a page. Objectives and summaries are plain text.
- Example worlds not used before: a vet practice’s appointment book, a crossword, a live auction, and a small spreadsheet for the guide.

## Checked before planning

Tested against the installed React 19.3.1 and React DOM 19.3.1, in jsdom and in Edge, on 2026-12-21. Each becomes a test in the lesson that owns it:

- **Two values at once.** Twelve slow rows render in a transition, and the store changes in the middle. With a value read in render and an effect that subscribes, the page shows `0 0 0 0 0 1 1 1 1 1 1 1`, and stays so. With `useSyncExternalStore`, every row shows 1 (Edge).
- **A change that is missed.** A change between the first render and the effect that subscribes is never shown by the effect version. `useSyncExternalStore` shows it.
- **Reading a part.** Two parts read two fields; a change to one field runs only its reader.
- **A new object from the snapshot.** `() => state.filter(…)` logs “The result of getSnapshot should be cached to avoid an infinite loop”, and then throws “Maximum update depth exceeded”.
- **Changing in place** shows nothing: the snapshot is the same object. **A `subscribe` written inline** subscribes again at every render.
- **A transition** does not hold back a store: the store’s change renders first, and the state in the transition after it.
- **On the server,** a missing third argument throws “Missing getServerSnapshot”. With it, the page starts with the server’s value and then shows the browser’s, without an error.
- **Reading storage in the first render** of a page the server rendered: different text is a hydration error, and React renders the page again. A different `className` alone is not corrected: the class of the server stays, and React only logs it.
- **The `storage` event** arrives in the other tab only, with the key and both values. Saving the same value again sends none; `clear()` sends one with the key `null` (Edge).
- **Storage that fails.** Six million letters throw `QuotaExceededError`. In a frame with the playground’s sandbox, `localStorage`, `sessionStorage`, `indexedDB` and `history.replaceState` all throw a `SecurityError` (Edge).
- **What JSON changes.** A `Date` comes back as text, a `Map` as `{}`, `NaN` as `null`, and `undefined` disappears. Broken JSON throws a `SyntaxError`.

## The lessons

| Part | Format | The problem | The visualization | The challenge |
| --- | --- | --- | --- | --- |
| Server State and Client State | Short, intermediate, recommended. State technique; source React | A vet practice with two desks. The day’s appointments are loaded into state by the list, again by the header, and copied into the form that moves one. After a change the header still counts the old day, and the other desk’s changes never arrive | One appointment moves: the server owns it, one shared copy with its age feeds the list and the header, and the chosen day and the open card stay in the page. Then a change, the copy marked old, and both parts reading again | None, so it ends at Proficient. It has a playground, where the other desk can be used too |
| Persisting State | Full, intermediate, recommended. State technique, secondary engineering practice; source the browser | A crossword that takes a week. It is gone after a reload; then it is saved whole, and an update of the app that changes its shape leaves a white page for everyone who had started | One letter’s way: typed, in the state, saved a moment later; the app opens again, reads, checks the version, moves an old save to the new shape; broken data and a storage that refuses leave a playable puzzle | The crossword. Saved letters come back; the first version of the save still opens; broken data starts an empty puzzle; typing quickly saves once; leaving the page saves what is waiting; a storage that refuses does not stop the game, and says so; letters from a second tab appear |
| External Stores | Full, advanced, situational. State technique, secondary React API; source React 18 | A live auction with 200 lots. Prices arrive from a feed that is not React. Kept in state at the top, each bid renders every lot; with an effect in each row, a bid is missed and one page shows two prices | One bid: the feed changes the store, the store tells its readers, each compares its own part, and one row runs. Then a new object from the snapshot, which React refuses | A store and its hook. Only the changed lot’s row runs; a bid before the subscription is shown; the total is right; the filtered list is stable; leaving stops listening; the server’s value comes first; the hook takes a function that chooses the part |
| Guide: Context or an external store | Comparison guide | A small spreadsheet: a currency that every cell shows, and 500 cells that change one at a time | | |

The guide asks how often the value changes, whether each reader needs only a part, and whether something outside React owns or changes it. The currency goes in a context, the cells in a store, and the cell being edited in neither.

## What could go wrong for a learner

Each line is a claim, a mistake or a check in the part that owns it:

- The same data loaded by two parts, which then disagree (Server State and Client State).
- Server data copied into state, and never read again (Server State and Client State, a mistake).
- Everything put in the shared copy, also the open menu and the text being typed (Server State and Client State, a mistake).
- A shared copy without an age, trusted for ever; or read again at every render (Server State and Client State).
- `JSON.parse` of what is saved, without a check of its shape (Persisting State; Custom Hooks’ `useStored` is the starting point).
- Saving without a version, or with a migration that throws the old data away (Persisting State).
- Saving secrets, such as a sign-in token, where any script of the page can read them (Persisting State, a mistake).
- Saving what can be worked out or loaded again (Persisting State, in the concept, with a pointer to Derived State).
- Writing at every key, or losing the last keys because the write waits (Persisting State).
- Reading the storage in the first render of a page that the server renders (Persisting State; the server snapshot is in External Stores).
- Expecting the `storage` event in the tab that saved (Persisting State, a question).
- A snapshot that makes a new object each time (External Stores, a mistake).
- A store changed in place (External Stores, a mistake).
- `subscribe` written inside the component (External Stores, a mistake or a question).
- Expecting a transition to hold a store back (External Stores, in the concept).
- A store for state that one component uses (External Stores, a mistake on overengineering, and the guide).

## Paths

- **React State Architecture** has nine of its eleven lessons, in the order of the lesson map: Where State Lives, Derived State, Structuring State, Reducers, Context Provider, Server State and Client State, Persisting State, State Reducer, External Stores. State Machines and Composing State Management, both advanced, come later and complete it.
- Learners who completed the path have three more lessons to do (PROGRESS, known issues).
- Related lessons: Server State and Client State with Where State Lives, Suspense, Actions and Recovering from Failure; Persisting State with Custom Hooks, Structuring State, Effects and Server State and Client State; External Stores with Efficient Context, Custom Hooks, List Virtualization and Persisting State. Context Provider, Efficient Context and Custom Hooks link back.

## Tasks

- [x] **1. Server State and Client State**
- [x] **2. Persisting State**, with a browser test for two tabs and a storage that refuses
- [x] **3. External Stores**, with a browser test for one page that must not show two prices
- [x] **4. The guide “Context or an external store”**
- [x] **5. Finish.** The path, related lessons, every new screen looked at in both themes and at every width, each new playground used in Edge, `npm run check`, documents (PROGRESS, DECISIONS D-94 and D-95, CURRICULUM, README, ADDING_A_LESSON when a new trap is found).

## Changes during the work

- The product owner approved the plan on 2026-12-21, and allowed libraries to be installed where they help. The constraint on libraries was changed.
- **Server State and Client State** cancels an appointment instead of moving one: the count in the header then shows the disagreement at once, and no second form is needed. Its real-world stage is the same page with TanStack Query, run by our tests, with its defaults checked: a copy is never fresh unless `staleTime` says so, and it is read again when the window gets the focus back.
- The page’s own provider drops an older answer that arrives late, and reads after the change has been made. Reading before it brings the old day back; that is a question of the lesson.
- **Persisting State:** opening the app again in the playground first lost what was typed in the last half second, because React renders the new puzzle before the old one has saved in its cleanup. The playground now closes it first, as a reload does. The table of six places to keep state scrolled sideways on a phone, and became a list.
- **External Stores:** a bid that is missed shows at the next bid for any lot, so the text says “until the next one”. The challenge asks for a store and its hook, and leaves out the total and the filtered list, which test the caller and not the store; what a new list does is a mistake and a question of the lesson. The value for the server is tested in the lesson only, because checks may import only React.
- **Pictures:** a shape drawn with `cut` alone cannot be seen, because it has the colour of the background. Two new pictures were drawn again.
- Persisting State, External Stores and the guide are in one commit, because they share the lists of topics and links.
