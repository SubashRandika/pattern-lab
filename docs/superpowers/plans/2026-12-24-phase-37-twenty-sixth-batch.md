# Phase 37: Twenty-Sixth Batch of Lessons

**Goal:** Publish Provider Composition, Dependency Injection, and Observer and Pub/Sub. They complete the path Reusable Logic and Custom Hooks, and continue Scalable React Architecture. PatternLab then has 86 of its 98 lessons.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. This batch was proposed in the Phase 36 report and in CURRICULUM.md section 7. Phase 36 was merged as pull request #32.

**Method:** As in Phases 12 to 36. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Every new screen is looked at in both themes and at every width before the full check.

**Status:** approved by the product owner on 2026-12-24.

## Constraints

- Content only. No change to the app, and no new dependency.
- Existing lessons, addresses and saved progress stay as they are. New addresses: `provider-composition`, `dependency-injection` and `observer-and-pub-sub`.
- **Provider Composition** is short, with the five sections of the other architecture lessons. It has no challenge, ends at Proficient, and says so. **Dependency Injection** and **Observer and Pub/Sub** are full lessons with all nine sections. Their challenges check what the learner's code does.
- Nothing is taught twice. Already taught:
  - making, reading and nesting a context, and a hook that complains without a provider (Context Provider)
  - which readers a change runs, splitting a context, and a list of notifications (Efficient Context)
  - a home for each value, and a provider at the top for one page (Composing State Management)
  - `useSyncExternalStore`, and telling only the parts whose choice changed (External Stores)
  - a provider in a client file that takes `children` (Server and Client Components)
  - messages from a server, and what was missed (Real-Time UI)
  - the real provider in a test (Testing Hooks, Context and Reducers)
  - one file that knows the server (Layers and Data Access)
- **Provider Composition** owns many providers in one app: their order, where each one stands, and what happens to the page below when one is added, removed or started again.
- **Dependency Injection** owns who decides which service a component works with. The component names what it needs, and somebody above hands it over: with a prop first, and with a context when many parts need it.
- **Observer and Pub/Sub** owns things that **happen**, told to parts that do not know each other. A **value** that parts show belongs in state or a store. The lesson draws this line early and returns to it.
- Observer and Pub/Sub is labelled **situational**: in React, props, state and a store come first.
- No text names a planned lesson. The limits for recaps, tables, code lines and drawings are as in Phase 36.
- Example worlds not used before: a driving school, a cheese counter with a scale, and a model railway.
- The sandbox has no hardware. The scale is a small file of our own, and the lesson says so.

## Checked before planning

Tried on 2026-12-24 with React 19.3.1, in a temporary test file that is removed again.

**Many providers**

- A provider that reads another one has to stand inside it. In the wrong order, with a context that has a default, **there was no error**: the app quietly used the default.
- When the outer value changed, the outer and the inner provider ran, and the part that reads it. A part that reads nothing did not run.
- **A provider that is there only sometimes** (`user ? <Provider>…</Provider> : …`) made everything below it start again, and its state was lost.
- A helper that joins providers worked when it was called once, outside the component. **Called while rendering, it made a new component each time**, and the state below was lost.
- Thirty nested providers cost almost nothing: 500 updates below them took 48 ms, and 37 ms without them, in a development build.

**Handing over a service**

- When the service in the context changed, the part left the old one and joined the new one.
- **A service made while rendering** disconnected and connected again at every render. So did an object as the default of a parameter.
- A Server Component cannot hand a service with functions to a Client Component. React reports an error.

**Events**

- **A child that tells something in its effect is not heard** by a parent that starts to listen in its own effect, because the child's effect runs first.
- A part that appears after the event knows nothing of it.
- Without a cleanup, Strict Mode left two listeners, and both still ran after the part had left.
- **One listener that throws** kept the next ones from hearing the event in a simple bus. With `EventTarget`, the next ones did hear it.
- With a `Set`, a listener that joins during an event hears that same event. And the same function added twice is kept once, so the first one to leave takes it away for both.
- Telling something while rendering, when a listener sets state, gives React's warning “Cannot update a component while rendering a different component”.
- Two listeners that set state in one event gave one render.
- Out of a portal, a React click reached the React parent. A DOM event of our own did not: it follows the page, not the tree of components.
- `BroadcastChannel` reached the other channels, and not the one that sent. This was in Node, not yet between two tabs.

**To be checked while writing:** providers in a layout and in a page in a real Next.js build, both challenges and playgrounds in Edge, `EventTarget` in a real browser, and `BroadcastChannel` between two tabs. What is not tried is not said.

## The lessons

| | The problem | What it shows |
| --- | --- | --- |
| Provider Composition (short, advanced, recommended) | A driving school's app has nine providers around everything. After signing in, a half-written booking is gone. And the notices are in English for everybody, because two providers stand in the wrong order | One file for the providers of the whole app, in an order that says why. Others stand lower, around the pages that need them. A provider that is always there and holds “nobody yet”. A `key` that starts one again on purpose. When a helper that joins them is worth it |
| Dependency Injection (full, advanced, situational) | The till at a cheese counter imports the driver of its scale. New staff cannot practise without real cheese on a real scale, and a test needs the device | A component that names what it needs in a type. The service as a prop, then in a context for many parts, then a component that is handed over. Where the real one is made: once, outside of rendering. A practice scale and a test scale |
| Observer and Pub/Sub (full, advanced, situational) | On a model railway, a train passes a sensor. The barrier, the bell and the log all have to act, so the track knows all three, and each new part changes the track | A small typed bus: tell, listen, leave. A hook that leaves by itself and reads the newest values. One listener that fails does not silence the others. The browser's own `EventTarget`, and `BroadcastChannel` for other tabs. When it should be a prop or a store instead |

## Visualizations and challenges

| | Visualization | Challenge |
| --- | --- | --- |
| Dependency Injection | The same till with the real scale and the practice scale: who makes the service, who hands it over, and who uses it. Then a change of scale: the till leaves one and joins the other | The till prints labels with a printer that it imports. Let the page decide which printer it is, so that practice prints nothing on paper, and connect to it only once |
| Observer and Pub/Sub | A train passes the sensor: the bus tells each listener in turn. A part leaves and hears nothing more. A part that arrives late has missed it | Repair a bus and its hook: parts that have left still act, one that fails silences the rest, and a listener acts with old settings |

## What could go wrong for a learner

- Two providers in the wrong order, and no error (Provider Composition, discover).
- A provider only for those who are signed in, so the page below starts again (Provider Composition, a mistake).
- Providers joined while rendering (Provider Composition, a mistake).
- Every provider at the top, although one page needs it (Provider Composition, a question. Composing State Management has the mistake).
- Many providers taken for a speed problem (Provider Composition, a question).
- A service made while rendering, so it connects again and again (Dependency Injection, a mistake).
- The real service as the default of the context, so that a test without a provider uses the real device (Dependency Injection, a mistake).
- A container with everything in it, so that nobody sees what a part needs (Dependency Injection, a mistake).
- Handing over a pure function such as a price rule, which a plain import does better (Dependency Injection, a mistake).
- A value sent as an event, so that late parts do not know it (Observer and Pub/Sub, a mistake).
- Listening without leaving (Observer and Pub/Sub, a mistake).
- An event from a child to its own parent, where a prop is clearer (Observer and Pub/Sub, a mistake).
- An event that causes another one, until nobody can follow it (Observer and Pub/Sub, a mistake).
- Telling something while rendering (Observer and Pub/Sub, a question).

## Paths

- **Reusable Logic and Custom Hooks** is complete with nine lessons. Learners who completed it with seven can lose its achievement until the new lessons are done. This is a known issue.
- **Scalable React Architecture** has five of its nine lessons.
- Related lessons: Provider Composition with Context Provider, Composing State Management and Routes and App Shell; Dependency Injection with Context Provider, Layers and Data Access and Testing Hooks, Context and Reducers; Observer and Pub/Sub with External Stores, Effect Events and Real-Time UI. The nearest of them link back.

## Left for later

- The guide “Controlled or uncontrolled components”. Its two lessons are published, so it can join any batch. Two full lessons are enough for this one.
- The folder tree block, as the product owner decided.
- Component Variants and Tokens and Theming, which open the path Component Libraries and Design Systems, are the likely next batch.

## Tasks

- [x] **1. Provider Composition.** Checked in a real Next.js build with the files of the lesson, without Cache Components: a sign-in keeps the typed text, the booking layout keeps the booking between its pages and loses it on leaving, and the text of the pages is in no browser script. Not tried: Cache Components switched on
- [x] **2. Dependency Injection**, with its visualization, playground and challenge. The starter of the challenge passes none of the seven checks, because its parts never use the printer of the page
- [x] **3. Observer and Pub/Sub**, with its visualization, playground and challenge. `EventTarget` and two tabs are tried in Edge, in a browser test that stays. The barrier is a value, so it became the first mistake, and a bell and a log book react to the train. Telling while rendering is worse than planned: React refuses to call an Effect Event there, so the listener never reacts
- [x] **4. Finish.** Both paths, related lessons, every new screen looked at in both themes and at every width, the full check, documents (PROGRESS, DECISIONS, CURRICULUM, README, and ADDING_A_LESSON when a new trap is found). In the full check, 2,818 unit tests and 49 samples that must fail passed, and 688 of 689 browser tests. The one that failed is the paused upload of State Machines, which measures time (see the known issues); run again alone, it passed six times out of six.

## Changes during the work

- **Provider Composition.** The claims about layouts were tried in a real Next.js build without Cache Components. That build was removed again.
- **Dependency Injection.** The captions of the visualization were shortened, because more than about seven lines of words move the step buttons. ADDING_A_LESSON warns about it. That a Server Component cannot hand a service to a Client Component was seen while planning; no test of the lesson shows it.
- **Observer and Pub/Sub.** React throws when an Effect Event is called while rendering, and the bus reports that error, so the listener never reacts. The question and its test say so. The recap also catches the errors of listeners.
- In the playground of Dependency Injection, the tab of the open file starts out of view at 1280 pixels, because the lesson has many files. Scrolling to it would be a change to the app, so it stays.
