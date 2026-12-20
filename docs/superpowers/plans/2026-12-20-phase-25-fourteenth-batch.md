# Phase 25: Fourteenth Batch of Lessons

**Goal:** Complete the path Async UI and Resilience with its last three lessons: View Transitions, Activity and Coordinating Async UI.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. This batch is the one the lesson map suggests after Phase 24; the product owner asked for this plan on 2026-12-20, after merging Phase 24 as pull request #20.

**Method:** As in Phases 12 to 24. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Each wrong challenge solution stands alone. The browser test of the new challenge runs as soon as the challenge exists. Run the full check in a console of its own (PROGRESS, known issues). Lint only the folders that changed while working; the full check lints everything.

## Constraints

- Content only. No new dependency and no change to the app. If a lesson needs one, ask first.
- Existing lessons, addresses and saved progress stay as they are.
- The sandbox has no network. Servers are modules that wait with timers, and their delays are parameters, so that tests and checks run in milliseconds with real timers.
- **View transitions need the browser.** jsdom has no `document.startViewTransition`, and without it React updates the page with no animation and calls none of the `ViewTransition` callbacks. The unit tests give `document` a stand-in that runs React’s update and records what React asked for, as the probe below did. If React needs more of the browser than the stand-in gives, the claim is checked in Edge only, in a browser test, and the plan records it. The playground runs the samples in Edge for real.
- No example or mistake is taught twice. Already taught: `startTransition`, `useTransition` and pending marks (Transitions); old results kept with a deferred value (Deferred Values); boundaries for parts that appear together, a boundary for every part, loads that wait for each other, code and data in one boundary, a key on a boundary, and moving between pages (Suspense); where error boundaries go, and Try again (Error Boundaries, Recovering from Failure); `lazy` and preloading in a transition (Code Splitting); `hidden` to keep a part’s state, and leaving a part out (Conditional Rendering, How React Renders); lifting state so that it outlives a tab (Where State Lives); effect cleanup (Effects).
- **View Transitions** owns `<ViewTransition>` and `addTransitionType`: which updates animate (transitions, deferred values and Suspense reveals) and which do not; enter, exit, update and share; names for an element that moves from one place to another; classes for each type of change, and the CSS that uses them; reduced motion; browsers without the API. It points to Transitions for `startTransition`, and to Suspense for boundaries.
- **Activity** owns `<Activity mode>`: hiding a part while keeping its state and its DOM, effects that stop while it is hidden and start again when it shows, rendering hidden parts after everything visible, and preparing a part the user will probably open next. It compares Activity with leaving a part out and with `hidden`, and points to Conditional Rendering, Where State Lives and Effects.
- **Coordinating Async UI** owns the plan for a whole screen whose parts load, fail and change in their own time: which parts appear together, later, or on their own; a loading boundary and an error boundary at the same place, so that a part that loads alone can fail alone; what React adds to the timing (reveals about 0.3 s apart, siblings that start loading after the fallback shows); changing page in a transition through boundaries that did not exist before; code and data that start together; and the features of this path working together on one screen. It assumes the Suspense lesson, and links to it instead of teaching its examples again.
- Planned lessons are not named in any text. The nearest are Effect Events, Layout and Insertion Effects, Portals, Routes and App Shell, Fetching Data, Streaming, Hydration, Server and Client Components, Form Actions, Real-Time UI, Server State and Client State, and Testing Async UI.
- Next.js examples are left out of View Transitions: the installed Next.js 16.5.1 has no setting for view transitions, and whether its router animates them was not checked.
- Seven checks for the challenge. The starter passes at most three. Five wrong solutions, each failing for a reason of its own. A check that starts something async finishes it before it ends.
- A recap fits on one screen at 1280 by 760, and its sample is `recap.tsx`. A visualization step’s caption and its list of what ran stay clear of the step buttons at 1280 by 760. A playground’s “Try this” list does not make the text panel scroll at 1280 by 900. A name in a circle fits the circle (known issue): choose short part names.
- Example worlds not used before: a museum’s online collection, a support desk with a tab for each open conversation, and a football club’s match page.

## Checked before planning

Tested against the installed React 19.3.1, in jsdom and in Edge, on 2026-12-20. Each becomes a sample test in the lesson that owns it:

- **What animates.** In Edge, React called `document.startViewTransition` for an update in `startTransition`, for a deferred value catching up and for a Suspense boundary showing its content. A plain `setState`, a `flushSync`, and mounting or removing a part without a transition called nothing and animated nothing.
- **Enter, exit, update, share.** A `ViewTransition` added in a transition called `onEnter`; removed in a transition, `onExit`. A `ViewTransition` inside a `div` that was added with it did not call `onEnter`: only the outermost one that is added or removed does. A `ViewTransition` whose content changed called `onUpdate`, and so did one that only moved because a part above it appeared. Two `ViewTransition`s with the same `name`, one removed and one added in a transition, called `onShare`. Around a Suspense boundary, the reveal called `onUpdate`; around the fallback and the content separately, the fallback’s `onExit` and the content’s `onEnter`.
- **Types and classes.** `addTransitionType('forward')` inside `startTransition` reached the browser as `types: ['forward']` and the callbacks as their second argument. With `enter={{ forward: 'slide-in', default: 'auto' }}`, React put `view-transition-class: slide-in` on the element for that change. Every animating element got a `view-transition-name`: the given name, or one React made up.
- **Old prop name.** `className` on `ViewTransition` logged “`<ViewTransition>` doesn't accept a "className" prop. It has been renamed to "default".”
- **Duplicate names.** Two with the same name on screen at once logged “There are two `<ViewTransition name=…>` components with the same name mounted at the same time. This is not supported and will cause View Transitions to error.”
- **No API, reduced motion.** With `startViewTransition` removed, an update in a transition was applied at once, without an error. With reduced motion on, React still started view transitions: the page’s CSS has to respect `prefers-reduced-motion`.
- **The playground.** In an iframe with the playground’s `sandbox="allow-scripts allow-forms"`, everything above behaved the same. The sandbox’s policy allows inline styles.
- **Activity, hiding.** `mode="hidden"` gave the part’s outer element `display: none !important`, kept its state and what was typed in a field, and ran the cleanups of layout effects, refs and effects, in that order. A timer started in an effect stopped while hidden and started again when shown, from the count it had.
- **Activity, while hidden.** A new prop rendered the hidden part again, without running effects. Shown again, it rendered, set its refs and ran its layout effects and effects.
- **Activity, starting hidden.** A part that started hidden rendered but ran no effects. React rendered it after everything visible had finished, data included: next to a visible tab that waited 0.2 s for data, the hidden tab started loading only after that; next to a visible tab with no data, at once. Switched to before its data arrived, it showed its own loading message.
- **Activity and Suspense.** A hidden part that waited for data, with no boundary of its own, did not make the boundary around it show its fallback.
- **Reveals.** Three boundaries side by side whose data came after 0.15, 0.35 and 0.5 s appeared at 0.35 s (the first) and 0.64 s (the other two). Four that came after 0.32, 0.36, 0.42 and 1 s appeared at 0.34, 0.65 and 1.02 s. React shows newly loaded boundaries at most about every 0.3 s, so parts that arrive close together appear together.
- **Siblings.** Two parts in one boundary both started loading, the second just after the fallback had shown.
- **Waterfalls.** A boundary inside a part that waited started its own load only when the part’s data had arrived. A `lazy` part that loaded its own data started it only when its code had arrived (0.2 + 0.2 s); with the promise started above it and passed down, code and data loaded together (0.2 s).
- **Changing page.** In a transition, the old page stayed, marked as pending, until the new page’s main part was ready (0.15 s); then the new page showed with the loading message of a boundary inside it that had not existed before, and its content at 0.5 s. A boundary already on screen did not show its fallback again: the transition waited for it. Without a transition, the old page was hidden and the page’s loading message showed.
- **Failures.** A part that failed made the error boundary around its Suspense boundary replace its sibling too. With an error boundary and a Suspense boundary for each part, the other part showed its content.
- **Versions.** react.dev and the React blog cannot be opened from this session (as D-63 to D-89). Activity’s React 19.2 is from memory of the React 19.2 announcement, and is recorded as not checked. The version that made `ViewTransition` stable is not known here: the lesson gives the installed 19.3 as the version it was checked against, not as the one that introduced it.
- **Exports.** React 19.3.1 exports `Activity`, `ViewTransition`, `addTransitionType` and `useEffectEvent`. It does not export `SuspenseList`, which is experimental and is not taught.

## The lessons

| Part | Format | The problem | The visualization | The challenge |
| --- | --- | --- | --- | --- |
| View Transitions | Short, advanced, recommended. React API; source React, with the browser’s View Transition API. Sections: discover, concept, visualization, implementation, playground, mistakes, assessment. Without a challenge it ends at Proficient, and says so | A museum’s online collection. Opening an object, moving to the next one and filtering the grid change the page at once, and visitors lose track of what moved where. Animations written by hand for each change grow, fight with React’s updates, and run for people who asked for less motion | One change from start to end: a transition starts; React names the parts that will change; the browser keeps a picture of the old page; React updates the page; the browser takes the new picture and animates between them; the names go. Then the same change as a plain update: nothing animates | — |
| Activity | Short, advanced, recommended. React API; source React 19.2. Sections: discover, concept, visualization, implementation, playground, mistakes, assessment. Without a challenge it ends at Proficient, and says so | A support desk with a tab for each open conversation. Each tab has a reply being written and a live connection that shows when the customer is typing. Leaving a tab out loses the reply; hiding it with CSS keeps every connection open and renders every tab at each change | One tab over time: shown, with its effects running; hidden, with its state kept and its effects cleaned up; given a new message while hidden, rendered with no effects; shown again, with its effects started again | — |
| Coordinating Async UI | Full, expert, recommended. Rendering technique, secondary component pattern; source React | A football club’s match page: the score and the line-ups, live commentary, statistics with a chart whose code loads on demand, and a list of other matches. It flickers part by part, the statistics wait for their code before asking for their data, one failed part takes the score with it, and opening another match blanks the page | The match page over time, part by part: what has started loading, what is on screen, and when React shows what has arrived, in steps about 0.3 s apart. Then a change of match in a transition: the old match stays until the new score is ready, then the new commentary shows its own loading message | The match page. The score and the line-ups appear together; commentary and statistics start loading with them, not after; the chart’s code and its data load together; a failed commentary shows its message in its own place and the score stays; changing the match keeps the old score until the new one is ready, marks the list as pending and never shows the old match’s commentary under the new score |

## What could go wrong for a learner

Each line is a claim or a check in the part that owns it:

- An update that should animate made with a plain `setState` or `flushSync`: nothing happens (View Transitions).
- A `ViewTransition` nested inside the part that appears: its enter animation never runs (View Transitions).
- One name given to every item of a list: an error, and no animation (View Transitions, a mistake).
- `className` on `ViewTransition`, from older examples: a warning, and the class is not used (View Transitions, a question).
- Animations that ignore reduced motion (View Transitions, a mistake on accessibility).
- Relying on the animation to say what happened, or expecting it in every browser (View Transitions, in the concept).
- Activity used to hide a part that must keep working while hidden, such as a timer the user started: it stops (Activity, in the concept and a question).
- Hidden parts that load everything at once, and slow down the visible one: React waits for the visible part first, which the lesson shows (Activity).
- Activity around parts that will never show again, which keeps their memory for nothing (Activity, a mistake).
- `hidden` taken to stop effects, or leaving a part out taken to keep its state (Activity, compared in the concept).
- Waiting a fixed time, or showing a spinner of one’s own, to stop parts flickering: React already shows them about 0.3 s apart (Coordinating Async UI).
- A part’s data started inside a `lazy` part, after its code (Coordinating Async UI).
- One error boundary for several parts that load on their own (Coordinating Async UI).
- A transition expected to wait for every part of the new page (Coordinating Async UI).
- A key on the page’s boundary, which brings back the blank page on every change (Coordinating Async UI, a question that points to Suspense).
- A new loading state invented for each part, instead of deciding the order once for the screen (Coordinating Async UI, in the concept).

## Paths

- **Async UI and Resilience** gets View Transitions, Activity and Coordinating Async UI, in the order of the lesson map, and is complete with twelve lessons. Its objectives get one line for animation and hidden parts, and one for the plan of a whole screen. Completing it can take the “Learning path completed” achievement away from someone who had finished it before (known issue).
- **Advanced React APIs** is not opened. It is not in the app’s data yet, and Refs as Props, Portals, Imperative Handles, Layout and Insertion Effects and Effect Events are not written.
- Related lessons: View Transitions with Transitions, Deferred Values, Suspense and Activity; Activity with Conditional Rendering, Where State Lives, Effects and Transitions; Coordinating Async UI with Suspense, Error Boundaries, Transitions, Code Splitting and Recovering from Failure. Transitions, Conditional Rendering, Effects and Suspense link back.

## Tasks

- [x] **1. View Transitions** (short)
- [x] **2. Activity** (short)
- [x] **3. Coordinating Async UI**
- [x] **4. Finish.** The path, related lessons, every new screen looked at in both themes and at phone width, each new playground used in Edge, `npm run check`, documents (PROGRESS, DECISIONS D-90 and D-91, CURRICULUM, ADDING_A_LESSON when a new trap is found, README counts).

## Changes during the work

- The product owner approved the plan on 2026-12-20, without changes.
- **The stand-in for the browser** works in jsdom once it also gives `document.fonts` and element animations, which React reads. With it, React calls the callbacks, passes the types and puts the classes on the elements. It lives in the lesson folder, `view-transition-api.ts`, for the tests only.
- **A `ViewTransition` inside the part that appears** does not only lose its class: React starts no view transition at all. The mistake says so.
- **Names.** Only a pair is named: when the grid goes, only the card whose picture has a partner on the new page gets its name; the other cards go with the page. A named picture inside a page that slides, with no partner, does not animate on its own (Edge). React takes the names off a few milliseconds after the update, not when the animation ends, but in jsdom the moment varies, so the lesson only says that the names are gone afterwards.
- **Results that stay move** only when their place changes, which jsdom cannot measure. Edge showed them moving; the unit test checks that every result is named before the change.
- **`className`** is rejected by TypeScript, so its question has no sample: a comment about the type error would give the answer away. A test checks that React logs the message and does not use the class.
- **A browser test** of the lesson, `e2e/view-transitions.spec.ts`, checks in the playground in Edge that the picture moves, that Next and Previous slide with their classes, and that nothing animates for reduced motion.
- The diagram first had the browser below, where the call to it crossed `ViewTransition`; it now sits beside `Collection`.
- **Activity inside `act`** behaves differently: the hidden conversations and the next history were rendered at once, not after the visible part. Its tests render as a browser does, with a root of their own and real timers, as Transitions does (D-86). React renders hidden parts at idle priority, about 50 ms after the first render in jsdom.
- **A hidden element has no accessible name** for Testing Library, so the tests find hidden conversations by their label, not by role and name.
- **Switching tabs** renders the desk and the newly visible conversation first, then the hidden conversations in a later pass. With the attribute `hidden`, all three render in the same pass. The visualization shows both passes.
- **Scroll position and cursor** were left out of the text: a browser may reset them for an element that is not displayed, and nothing here tested them. The lesson claims the elements and the text in a field.
- **The right timer** catches up on the next frame with `requestAnimationFrame`: setting the state directly in the effect breaks the lint rule `set-state-in-effect`, and a right sample should not.
- **Coordinating Async UI** measured, with the server times of the lesson (score 0.3 s, line-ups 0.5 s, chart code 0.6 s, statistics 0.7 s, commentary 0.9 s): score and line-ups at 0.51 s, statistics at 0.82 s, commentary at 1.13 s; a new match in a transition kept the old page, marked busy, until its score and line-ups at 0.5 s, then showed the new parts’ loading messages. These timings are the visualization, and its test checks them in real time.
- **Its tests run in real time**, because the 0.3 s between reveals is what they check: about 20 seconds for the file, with a longer limit per test.
- **The challenge’s seven checks** run inside `act`, as every challenge does, and test what the page shows and when the server was asked; none depends on the 0.3 s. The first version of “A failed commentary says so” read the statistics the moment the alert appeared, so a slower but right page failed it; the check now waits for them.
- **The problem section** shows one part for the page, then a part for each, rather than a boundary for every component, which Suspense teaches as a mistake. The mistakes are waiting on purpose, code after data, and one error boundary for two parts; a key on the page’s part is a question, as planned.
- **The recap** first did not fit at 1280 by 760: its text column was 796 pixels high. The text was shortened.
- **The diagram** first marked waiting parts as “skipped”, which in the legend means that React skipped them. They now say “loading”, with no status.
- **The browser review** of every new screen, in both themes and at six sizes, found three things, fixed in the content: the View Transitions sample rendered a second `main` in the playground (axe `landmark-unique`); two four-column tables, in Activity and Coordinating Async UI, scrolled sideways on a phone in a region that cannot take the focus (axe `scrollable-region-focusable`), and became lists; and one caption each in View Transitions and Activity moved the step buttons at 1280 by 760.
- **The next batch** suggested in CURRICULUM.md opens Forms and Interactive UI: Form Validation, Keyboard and Focus and Form Actions.
