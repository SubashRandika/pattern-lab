# Phase 15: Fourth Batch of Lessons

**Goal:** Begin the path React State Architecture with Structuring State, Reducers with `useReducer` and Context Provider, and publish the guide “`useState` or `useReducer`”.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md.

**Method:** As in Phases 12 to 14. One lesson after another, with tests of every claim and a commit for each.

## Constraints

- Content only. No change to the application.
- Existing lessons, addresses, paths and saved progress stay as they are. React State Architecture is a new path, published with its six finished lessons (as in D-65).
- No example or mistake is taught twice. Derived State already teaches “store the id, not a copy” and redundant values; Building Forms and Conditional Rendering teach “one status”; State Reducer teaches changing state in place, work inside a reducer, and reading state too soon; Compound Components teaches the `null` default with a hook that throws, and fast-changing values in context.
- Seven checks for each challenge. The starter passes at most three.

## Checked against React 19.3.1 before writing

- `dispatch` only queues the action. The reducer runs during the component’s next render. Two dispatches in one event run it twice in that render.
- When the reducer returns the same state, the component still runs, and React skips its children.
- A provider component that owns the state and gets `children` from outside: when its value changes, only it and the readers run. When `App` owns the state, `App` and everything between run too.
- A component that renders `<Context value>` and reads the same context gets the value from above, not its own.

## The lessons

All three are full, intermediate lessons.

| Lesson | The problem | What the visualization shows | The challenge |
| --- | --- | --- | --- |
| Structuring State | A comment thread stored as nested replies: a like deep down needs a walk through every level, and closed threads open again when new comments arrive | One flat table of comments: a like replaces one entry, closing a thread touches only the set of closed ids | Restructure a sprint board, so that cards can move and stay chosen |
| Reducers with `useReducer` | A music player whose handlers each change several values, and disagree: removing an earlier song changes the song that is playing | A click, the action, and when the reducer really runs; and what happens when it changes nothing | Move a quiz into a reducer that can be tested without React |
| Context Provider | Temperature units passed through six components that never use them, until one forgets | A switch changes the value; only the provider and the readers run | Translate a small site, with a preview in another language |

## The guide

“`useState` or `useReducer`?” compares State Basics with the new reducer lesson, on a filter panel whose events change several values at once.

## Tasks

- [x] **1. Structuring State**
- [x] **2. Reducers with `useReducer`**
- [x] **3. Context Provider**
- [ ] **4. The guide**
- [ ] **5. Finish.** The path, every new screen looked at in both themes and at phone width, `npm run check`, documents.
