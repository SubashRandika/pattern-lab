# Phase 21: Tenth Batch of Lessons

**Goal:** Open the path Reusable Logic and Custom Hooks, and complete Advanced React Patterns, with three lessons: Removing Unnecessary Effects, Composing Hooks and Prop Getters.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md.

**Method:** As in Phases 12 to 20. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Each wrong challenge solution stands alone, because a browser test loads it into the sandbox. The browser test of each new challenge runs as soon as the challenge exists, not only in the full check.

## Constraints

- Content only. No new dependency and no change to the app.
- Existing lessons, addresses and saved progress stay as they are.
- No example or mistake is taught twice. Already taught: a total kept in state, and effects that set each other off for a value that follows (Derived State); telling the parent in an effect (Where State Lives); a key that starts a form again (Keys and Identity, Controlled and Uncontrolled Components); an effect for a click, two things in one effect, a ref against Strict Mode, old answers (Effects); a hook for “run once”, a new object from a hook, building a hook from another (Custom Hooks); calling the page’s handler as well as your own, `preventDefault` from the page (Headless Components); a reducer that a caller replaces (State Reducer).
- Removing Unnecessary Effects therefore teaches the question behind all of these, and points to the lessons that teach each case. Its own cases are those that no lesson has: the work of one event in several states, resetting part of the state, data sent up to the parent, setup that runs once for the whole app, and when an effect is right after all. Its mistakes are about removing an effect in the wrong way.
- Planned lessons are not named in any text. The nearest are Effect Events, Layout and Insertion Effects, External Stores, Dependency Injection, Keyboard and Focus and Testing Hooks, Context and Reducers.
- Seven checks for each challenge. The starter passes at most three. Five wrong solutions, each failing for a reason of its own.
- A recap fits on one screen at 1280 by 760, and its sample is `recap.tsx`.
- Example worlds not used before: a workout app, a garden planner and a job application, a photo editor and an estate agent’s photos.

## The lessons

| Lesson | Format | The problem | The visualization | The challenge |
| --- | --- | --- | --- | --- |
| Removing Unnecessary Effects | Full, intermediate, recommended | A workout screen whose effects pass one click on to each other: the set, the next exercise, the end, and the parent. Another plan makes the screen fail before the effect that resets it can run | One click with effects: four passes, and the screen shows states that never belonged together. The same click with a handler: one pass | The session screen of the same app, with Done, Skip, another plan, and a lock that keeps the phone’s screen on. Remove the effects that only pass a click on, and keep the one that is right |
| Composing Hooks | Full, intermediate, recommended | A garden planner with Undo, keyboard shortcuts and saving. Three hooks, each right alone, and together the plan is never saved while a clock runs | One key press travels through the hooks in their order: `useHistory` hands its value to `useAutosave`, and its `undo` to `useShortcut` | A job application saves the cover letter and warns before the page is left with unsaved text. Build `useDraft` from three hooks that exist, so that each gets what it needs, once |
| Prop Getters | Full, advanced, situational | A photo editor’s toolbar. `useTooltip` hands out a fixed set of props, and a page that needs its own `onFocus` and description loses either its own or the tooltip | The page calls `getTriggerProps` with its own props. One focus runs the page’s handler, then the hook’s, and the descriptions are joined | A slideshow of a house for sale hands out fixed props. Turn them into getters that keep everything the page gives |

## What could go wrong for a learner

Each line is a claim or a check in the lesson that owns it:

- Setting state while rendering without a condition gives “Too many re-renders” (Removing Unnecessary Effects).
- `useMemo` used as an early effect runs twice in Strict Mode (Removing Unnecessary Effects).
- Setup at the top of a module runs on the server as well, where there is no `window` (Removing Unnecessary Effects).
- A function handed from one hook to the next is new at every render, and the next hook’s effect starts again each time (Composing Hooks).
- Two hooks that each keep a copy of the same value (Composing Hooks).
- Props spread after the getter replace what it returned (Prop Getters).
- A getter called twice for one element, or its result kept between renders (Prop Getters).

## Paths

- **Reusable Logic and Custom Hooks** opens with seven lessons: Custom Hooks, Removing Unnecessary Effects, Composing Hooks, Context Provider, Render Props, Prop Getters and State Reducer. Dependency Injection and Observer and Pub/Sub stay planned.
- **Advanced React Patterns** gets Prop Getters and Headless Components together, in the order of the lesson map (D-78), and is then complete.

## Tasks

- [x] **1. Removing Unnecessary Effects**
- [x] **2. Composing Hooks**
- [x] **3. Prop Getters**
- [x] **4. Finish.** The paths, related lessons, every new screen looked at in both themes and at phone width, each new playground used in Edge, `npm run check`, documents.
