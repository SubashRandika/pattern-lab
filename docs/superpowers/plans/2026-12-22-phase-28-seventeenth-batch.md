# Phase 28: Seventeenth Batch of Lessons

**Goal:** Complete two learning paths. State Machines (full, advanced) and Composing State Management (short, advanced) complete React State Architecture with eleven of its eleven lessons. Dynamic and Multi-Step Forms (full, advanced) completes Forms and Interactive UI with seven of its seven. The batch also adds the comparison guide “State Reducer or state machine”.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. This batch was proposed in the Phase 27 report and in CURRICULUM.md section 7. Phase 27 was merged as pull request #23.

**Method:** As in Phases 12 to 27. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Each wrong challenge solution stands alone. The browser test of each new challenge runs as soon as the challenge exists. Every new screen is looked at in both themes and at every width before the full check. The full check runs in a console of its own (PROGRESS, known issues).

## Constraints

- Content only. No change to the app, and no dependency of the app. If a lesson needs one, ask first. A browser test of a lesson is allowed.
- **One more library runs in tests only.** XState 5.33.5 and `@xstate/react` 6.1.0 become dev dependencies, with exact versions, as TanStack Query and Zustand did (D-94). They appear in the real-world stage of State Machines, which our tests run. The app never imports them, and the playground cannot. The lesson first builds the machine with `useReducer` in plain React. Composing State Management uses TanStack Query and Zustand, which are already installed. React Hook Form is not installed.
- Existing lessons, addresses and saved progress stay as they are. New addresses: `state-machines`, `composing-state` and `multi-step-forms`, and the guide `state-reducer-or-machine`.
- **The playground has no libraries and no storage.** The upload, the server and the rescue’s inbox are modules with timers, and their waits are parameters.
- No example or mistake is taught twice. Already taught: one `status` instead of two yes-or-no values (Structuring State, Building Forms, Conditional Rendering); `dispatch` queues, and the reducer runs during the next render (Reducers); a reducer for one switch (Reducers); a state reducer for step-by-step forms (State Reducer); answers kept in the component around the steps (Where State Lives); ids made when an item is added (Keys and Identity); where the focus goes when the page changes (Keyboard and Focus); one set of rules for the page and the server (Form Validation); the reset after an action (Form Actions); a `dispatch` in a context of its own (Efficient Context); a store for state that one component uses (External Stores); server data copied into state (Server State and Client State); where to save (Persisting State).
- **State Machines** owns the states and the events that each one accepts, events that are refused, data that belongs to one state, work that belongs to one state (an effect that starts when it is entered and stops when it is left), rules on a change (guards), and nested states, which libraries add. It does not teach `status` again: its problem starts from a page that already has one.
- **Composing State Management** owns the map of a whole app: one home for each value, chosen by who owns it, who reads it, how long it lasts and how often it changes; each feature showing its state only through its hooks; one event that changes two homes; and how many tools an app needs. Server State and Client State keeps the difference between the two, Persisting State keeps saving, External Stores keeps the store, Efficient Context keeps splitting contexts, Where State Lives keeps the place in the tree.
- **Dynamic and Multi-Step Forms** owns one form in steps: a form for each step, checks for one step and for the whole, steps and questions that follow from the answers, the current step by its name, groups that repeat, the review with its links back, what is sent, and the buttons and focus between steps. It builds on Where State Lives, Keys and Identity, Keyboard and Focus and Form Validation, and points to them.
- Planned lessons are not named in any text. The nearest are Observer and Pub/Sub, Dependency Injection, Provider Composition, Feature-Based Architecture, Layers and Data Access, Routes and App Shell, Effect Events, Real-Time UI, Browser APIs and Testing Hooks, Context and Reducers. No sample uses `useEffectEvent`.
- Seven checks for each challenge. The starter passes at most three. Five wrong solutions, each failing for a reason of its own, in jsdom and in Edge. Every check answers what it started, also when it fails (D-92). Checks import only React.
- A recap fits on one screen at 1280 by 760, with at most 24 lines of code. A visualization’s captions leave the step buttons where they are at 1280 by 760. A playground’s “Try this” does not make the text panel scroll at 1280 by 900. A name in a circle fits the circle. No table wider than three columns. A sample is shown once on a page. Objectives and summaries are plain text.
- Example worlds not used before: a short-film festival’s submission page, a small agency’s timesheets, a dog rescue’s application to adopt, and online exams for schools in the guide.

## Checked before planning

Tested against the installed React 19.3.1 and React DOM 19.3.1, in jsdom and in Edge, on 2026-12-22, with XState installed for the probe only. Each becomes a test in the lesson that owns it:

- **A refused event with `useReducer`.** The reducer returns the same state. React runs the component once more and stops there: no child runs and no effect runs. It does so again for every refused event. With `useState`, the same value runs nothing.
- **Work that belongs to a state.** An effect that depends on the state’s name and on where the upload starts again starts the upload on entry, is not run again by progress reports, stops on Pause, and starts from the right place on Resume. Strict Mode runs effects twice only when a component first appears, so an upload that starts in a later state starts once.
- **XState with React 19.3.1.** An event the state does not accept is ignored, and the snapshot stays the same object, so `useMachine` renders nothing. `can` says whether an event would be accepted. A guard stops a fourth try. An upload started with `invoke` stops when its state is left, and when the component goes, also in Strict Mode. `useSelector` runs only the part whose choice changed.
- **A required field in a hidden step.** `checkValidity()` is false, and neither a click on Send nor `requestSubmit()` sends the form, in jsdom and in Edge. Edge writes “An invalid form control with name='…' is not focusable.” in the console, and the page shows nothing.
- **What a form sends.** `FormData` includes fields inside a `hidden` part, and leaves out those inside `<fieldset disabled>`. `getAll` gives fields with the same name in page order. Enter in a text field submits its form.
- **Buttons between steps, in Edge.** Without a key, a button of the same type in the same place is reused: after Next it keeps the focus and now says Back, and a second Enter goes back. A double click on Next goes forward and back again when Back appears where Next was. jsdom cannot show this, because it has no layout.
- **Focus on a new step.** `autoFocus` on a heading does nothing. A ref and an effect move the focus to it.

## The lessons

| Part | Format | The problem | The visualization | The challenge |
| --- | --- | --- | --- | --- |
| State Machines | Full, advanced, situational. State technique, secondary design pattern; source React | A film festival’s submission page. Uploading a 2 GB film takes twenty minutes and can be paused. The page already has one `status`, and still goes wrong: a progress report that was on its way when Pause was pressed sets it back to “uploading”, “Try again” starts a second upload while the server checks the film, and the error of the first try stays under the second | One film’s way through the states: chosen, uploading with the effect started, paused with it stopped, a late report refused, resumed from 40 %, failed, tried again, checked. A refused event runs the component once and nothing below it | The submission page: the machine and its effect. Pause stops the upload and Resume goes on from there; a late report changes nothing; three failed tries leave no fourth; Cancel stops the upload and a late answer is refused; leaving the page stops it; a new try has no old error; Try again is not offered while the film is checked |
| Composing State Management | Short, advanced, recommended. State technique, secondary architecture; source React | A small agency’s timesheets. Everything is in one store at the top: each letter typed in the edit dialog runs the whole app, the week copied from the server is out of date after a colleague adds hours, and the reports read the store’s shape directly | Stop the running timer: the timer’s store, the server’s copy of the week and the dialog each change in their own home, and the total is worked out from them. Then the moment between two homes, when the timer has stopped and the week does not have the hours yet | None, so it ends at Proficient. No playground: what it teaches is where each value lives across many files, which the samples and the visualization show better than a small preview |
| Dynamic and Multi-Step Forms | Full, advanced, recommended. Component pattern, secondary state technique; source React DOM | A dog rescue’s application to adopt. Four steps: you, your home, other pets, check and send. The steps were kept on the page with `hidden`, so Send does nothing when a hidden field is empty. The step is a number, so saying “I have a cat” moves people to another step. The height of a fence is sent for a flat, and a double click on Next goes back | One answer’s way: “I have other pets” adds a step, the current step keeps its name, Next checks only this step’s fields, the answers are joined, the focus goes to the new heading, and at the end only what applies is sent | The adoption form. Next checks only its step; Back keeps the answers; the fence question appears only with a garden; a new step does not move the person; the right pet is removed; the focus goes to each new heading; only what applies is sent |
| Guide: State Reducer or state machine | Comparison guide | A hook for online exams that several schools share. One school wants extra time for some pupils; and handing in at the second the time runs out hands the exam in twice | | |

The guide asks whether callers need rules of their own, and whether the same event means different things in different states or must be refused in some. Extra time is a state reducer, handing in once is a machine, and the shared hook has both. A plain reducer is enough when neither is true.

## What could go wrong for a learner

Each line is a claim, a mistake or a check in the part that owns it:

- One `status`, and handlers that each check it in their own way, until an event arrives in a state that cannot take it (State Machines, discover).
- Expecting a refused event to run nothing at all (State Machines, a question: with `useReducer` the component runs once more).
- Handling an event before asking for the state, so Cancel also withdraws a film that was accepted (State Machines, a mistake).
- Starting the work in a click handler, so that leaving the state another way never stops it (State Machines, a mistake).
- An effect that depends on the progress, so each report starts the upload again (State Machines, a mistake).
- A machine, or a library, for something with three states and no rules (State Machines, a mistake on overengineering).
- One home for everything, or a new tool for every value (Composing State Management, discover and a mistake).
- Copying a value from one home into another, so the two disagree (Composing State Management, a mistake).
- Another feature reading a store’s shape directly (Composing State Management, a mistake).
- One event that changes two homes in the wrong order, so the hours disappear from the header before they appear in the week (Composing State Management).
- Steps kept on the page with `hidden`, and a `required` field in one of them (Dynamic and Multi-Step Forms, a mistake with a browser test).
- The current step kept as a number while steps come and go (Dynamic and Multi-Step Forms).
- Sending the answers to questions that no longer apply (Dynamic and Multi-Step Forms).
- Back where Next was, and buttons that React reuses between steps (Dynamic and Multi-Step Forms, a mistake with a browser test).
- `autoFocus` on a heading, expecting it to take the focus (Dynamic and Multi-Step Forms, a question).
- Choosing between a state reducer and a machine as if they did the same job (the guide).

## Paths

- **React State Architecture** is complete with eleven lessons: Where State Lives, Derived State, Structuring State, Reducers, Context Provider, Server State and Client State, Persisting State, State Reducer, External Stores, State Machines, Composing State Management.
- **Forms and Interactive UI** is complete with seven lessons: Events, Building Forms, Form Validation, Keyboard and Focus, Form Actions, Optimistic Updates, Dynamic and Multi-Step Forms.
- Learners who completed either path have more to do (PROGRESS, known issues).
- Related lessons: State Machines with Reducers, State Reducer, Effects and Dynamic and Multi-Step Forms; Composing State Management with Server State and Client State, External Stores, Efficient Context and Persisting State; Dynamic and Multi-Step Forms with Where State Lives, Form Validation, Keyboard and Focus and State Machines. Reducers, State Reducer, Server State and Client State, External Stores, Form Validation and Keyboard and Focus link back.

## Tasks

- [x] **1. State Machines**, with XState installed as a dev dependency
- [x] **2. Composing State Management**
- [x] **3. Dynamic and Multi-Step Forms**, with a browser test for a hidden required field and for the buttons between steps
- [x] **4. The guide “State Reducer or state machine”**
- [x] **5. Finish.** The paths, related lessons, every new screen looked at in both themes and at every width, each new playground used in Edge, `npm run check`, documents (PROGRESS, DECISIONS D-96 and D-97, CURRICULUM, README, ADDING_A_LESSON when a new trap is found).

## Changes during the work

- The product owner approved the plan on 2026-12-22.
- **State Machines:** XState drops a report from an upload that it has already stopped, so the part that was on its way does not count, and Resume sends it again. The page built with `useReducer` counts it. Both are safe; the lesson says so, and a test holds each. A refused event reaches the XState page only from code, because its buttons ask `can` first: it is tested with the machine directly, and renders nothing.
- The challenge's seventh check also requires the festival's check to stop when the page leaves. A check renders its own page with a button that leaves and comes back, because a second `render` would not take the first page away.
- The first browser run timed out on 11 screens: the computer went into standby from 23:47 to 23:57 (Kernel-Power 506 and 507). Run again with the computer kept awake, all passed.
- **Composing State Management:** the ticks of the week page live in a context with a reducer around that page, so a tick runs its provider and the list, and nothing else. The total is never kept: it is worked out from the week and the timer. `stopTimer` keeps the timer until the week has been read again, and changes both homes in one task: a test that renders without `act` sees one render, and the total right at every change. TanStack Query with Zustand, clearing the timer after `invalidateQueries`, also keeps the total right at every change.
- `copies.tsx` sets state in an effect on purpose, so it joins the samples that ESLint knows are wrong.
- **Dynamic and Multi-Step Forms:** a step that appears after the current one never moves the person, so the plan’s example was wrong. A step kept as a number goes astray in one flow: Change from the check page, untick “I have other pets”, and Next points past the end. The lesson teaches that flow, and the challenge’s fourth check tests it. The challenge’s check on removing the right pet was replaced by “Enter in a field goes to the next step”: with controlled fields, a pet removed by index also works, so the check proved nothing. A wrong solution that forgot answers on Back also broke Change from the check page, so it was replaced by one that asks about the fence for any house.
- TypeScript refuses to send the raw answers where the rescue expects what applies. The pretend inbox takes any JSON, so the wrong sample compiles.
- **The full check** found two browser tests that the new content broke, and no fault in the app or the lessons. A search for “state reducer” with Advanced now also finds Composing State Management (its alias “Context + Reducer”) and the new guide, so the test looks for the State Reducer result by its exact name. The test that steps through every visualization at 1280 by 760 ran out of its 90 seconds at the last step of the last lesson, and now has 180.
