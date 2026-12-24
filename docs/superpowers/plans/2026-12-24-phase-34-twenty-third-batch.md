# Phase 34: Twenty-Third Batch of Lessons

**Goal:** Complete the path Advanced React APIs with its last three lessons: Effect Events, Third-Party Widgets and Real-Time UI. PatternLab then has 78 of its 98 lessons.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. This batch was proposed in the Phase 33 report and in CURRICULUM.md section 7. Phase 33 was merged as pull request #29.

**Method:** As in Phases 12 to 33. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Every new screen is looked at in both themes and at every width before the full check. Types and lint run at the same time. The unit tests, the build and the browser tests run one after another, because some tests measure time.

**Status:** approved by the product owner on 2026-12-24.

## Constraints

- Content only. No change to the app, and no new dependency. CodeMirror is already part of the app, so a sample may use it.
- Existing lessons, addresses and saved progress stay as they are. New addresses: `effect-events`, `third-party-widgets` and `real-time-ui`.
- **Effect Events** is short, with a playground: the beat that stumbles has to be seen. It has no visualization and no challenge, because the challenge of Composing Hooks already asks for `useEffectEvent`. It ends at Proficient, and says so.
- **Third-Party Widgets** and **Real-Time UI** are full lessons with all nine sections. Their challenges check what the learner's code does.
- **The sandbox has no network and no npm packages.** The map library and the connection are small files of our own, which behave like the real ones where it matters. Each lesson says so. What a real connection does is checked in Edge against a small server.
- No example or mistake is taught twice. Already taught:
  - connecting, cleaning up, the list, and a connection that follows a prop (Effects)
  - a hook that receives a function and reads it as an event, and a shortcut with old values (Composing Hooks)
  - reading a live value in many rows without running them all (External Stores)
  - watchers for elements (Browser APIs), and a handle for commands (Imperative Handles)
  - loading code late (Code Splitting), and scripts of other sites (Bundles and Assets)
  - waiting longer before each retry, and keeping old data when a refresh fails (Recovering from Failure)
  - a copy of the server's data and its age (Server State and Client State), and changes shown early (Optimistic Updates)
- **Effect Events** owns one effect that uses two kinds of values: those that must start it again, and those it only reads. It also owns the rules of the hook, and which values an event sees.
- **Third-Party Widgets** owns a library that draws in an element of its own: who may change which part of the page, making and destroying it, changes through its methods, its events, and React content inside it.
- **Real-Time UI** owns what happens to messages after they arrive: a first copy without a gap, messages that come twice or too late, what was missed while the connection was gone, saying how fresh the page is, and choosing between asking again, Server-Sent Events and WebSocket.
- No text names a planned lesson.
- A recap fits on one screen at 1280 by 760, with at most 24 lines of code. No table wider than three columns, and none that scrolls at 360 pixels. Lines of code stay under 78 characters. The names in a drawing fit their shapes, and captions do not move the step buttons.
- Example worlds not used before: a metronome, a birdwatching club, and a restaurant's kitchen.

## Checked before planning

Tested on 2026-12-24 with React 19.3.1 and Edge, in temporary tests that are removed again.

**Effect Events**

- A metronome at 120 beats a minute, while the volume changes every 0.1 s for 2 s. With the volume in the list, **there was no beat at all**, and the timer started 21 times. Without it, there were 4 beats with the first volume. With an event, there were 4 beats, the last with the newest volume.
- The event is a new function at every render. Calling it while rendering throws an error, also on the server.
- Insertion effects, layout effects and effects all see the values of the newest render. **So does their cleanup:** when `room` changes from a to b, an event called in the cleanup of a reads b. What belongs to the old run has to be an argument, or a value of the effect itself.
- A timer that calls the event later reads the newest value, and the argument keeps the old one. An `async` event keeps the values it had when it was called, also after an `await`.
- A timer that was not cleared still calls the event after the component has left.
- In a component inside `memo` or `forwardRef`, the event sees the newest props.
- **React does not stop you** from calling an event in a click handler. Only the lint rule does. It also complains when the event is handed to a component or to another hook. It accepts `setInterval(event, …)` in an effect.

**Widgets**

- React leaves an empty `<div>` alone, whatever a library puts into it. When React has a child of its own in that element and the library empties it, removing the child fails with `NotFoundError`.
- A class that the library adds stays while `className` is the same. When the prop changes, the library's class is gone.
- When a library wraps the element that React made, removing it fails with `NotFoundError`. With a `<div>` of its own around it, it does not.
- A portal into the library's popup sees the context of the page, and its clicks reach the page. A root of its own sees no context. If the library empties the popup first, React fails. If it only removes the popup, React does not.
- In Strict Mode, a widget without a cleanup is made twice in the same element. Our stand-in refuses that with an error, as Leaflet is known to do; Leaflet itself was not tried. The order with a cleanup was: make, set, destroy, make, set.
- A page that keeps each reported position as a new object, and hands it back to the widget, went round until the test stopped it.
- CodeMirror runs in our tests, and leaves nothing behind after `destroy`.

**Live data**

- 100 messages that each arrive in a task of their own gave 100 renders. In one task, or collected until the next frame, they gave one.
- A page that loads first and listens afterwards lost the order that came between, and never noticed.
- **`EventSource` connects again by itself** when the connection ends, and sends the last id it saw. After an answer of 503 or 204 it gives up for good.
- **A WebSocket does not come back.** It closes with 1006. `send` before it is open throws an error. Closing it before it is open, as Strict Mode does, leaves a warning in the console.
- An open WebSocket still said that it was open 1.5 s after the browser was set to offline. The page cannot rely on it.
- With HTTP/1.1, 5 of 8 `EventSource` connections to one server opened, and the others waited.
- The Next.js documentation says that WebSockets do not work in its route handlers on hosts that end the function after the response.

**Not checked yet:** a library that reads `window` when it is imported, in a Next.js build with `ssr: false`; Server-Sent Events from a Next.js route handler; a real Wi-Fi drop; how a screen reader reads new orders; how many `EventSource` connections Edge allows when nothing else is open. Each is tried before a lesson says anything about it, or the lesson does not say it. React's own pages were not read: they cannot be opened from the development session.

## The lessons

| Lesson | The problem | What the implementation shows |
| --- | --- | --- |
| Effect Events (short, advanced, recommended) | A metronome beats at a tempo and a volume. Move the volume, and the beat stops until you let go. Take the volume out of the list, and it never changes | The beat reads the volume in an event. Then an argument for what belongs to this run, a visit that is counted once with the newest basket, and what older code did with a ref |
| Third-Party Widgets (full, advanced, situational) | A birdwatching club shows its sightings on a map from a library. Each new sighting makes the map again, and the place and zoom that somebody chose are gone | An empty box, one effect that makes and destroys the map, and one that hands on changes. Clicks come back through an event. A popup with React content through a portal. A typed wrapper. CodeMirror as a real library |
| Real-Time UI (full, advanced, situational) | Orders arrive on the screen of a kitchen. The Wi-Fi drops for ten seconds, and one order is never cooked. Another arrives twice, and is cooked twice | A message that only says “read again”. Then orders put in by id and version, listening before loading, loading again after a break, a line that says how fresh the page is, and one update for each frame |

**Playgrounds.** The metronome shows its beat and writes it to the console, so nobody needs sound. The map is a small drawing with marks that can be moved. The kitchen has buttons that send an order, send it twice, and cut the Wi-Fi.

**Visualizations.** Third-Party Widgets shows what React changes and what the library changes, and that moving the map runs no React. Real-Time UI follows orders from the first copy, through a break, to the second copy.

**Challenges.** In Third-Party Widgets, the learner wraps a second library, a player for bird song: made once, changed through its methods, always the newest function when a song ends, and destroyed at the end. In Real-Time UI, the learner repairs the screen where waiters collect the dishes: nothing twice, nothing older over something newer, nothing missing after a break, and an honest status.

## What could go wrong for a learner

Each line is a claim, a mistake or a question in the lesson that owns it:

- Every value in the list, although the effect only reads some (Effect Events, discover).
- An event that hides a value which should start the effect again, so the page stays in the old room (Effect Events, a mistake).
- An event that says goodbye to the new room, because the cleanup reads the newest value (Effect Events, a mistake).
- An event for a click, or handed to a child (Effect Events, a mistake).
- An event that is called later, and reads another page than the one visited (Effect Events, a question).
- A map that is made again with a new `key` or a long list (Third-Party Widgets, discover).
- “Loading…” inside the box that the library fills (Third-Party Widgets, a mistake).
- A class on the box that React takes away again (Third-Party Widgets, a question).
- A map that answers its own changes, and goes round in circles (Third-Party Widgets, a mistake).
- No cleanup, so Strict Mode stops with an error, or old maps stay (Third-Party Widgets, a mistake).
- A map as the only way to the sightings, for people who cannot use it (Third-Party Widgets, a mistake).
- Wrapping a library for something that CSS or a React component does (Third-Party Widgets, a mistake).
- Loading first and listening afterwards (Real-Time UI, discover).
- Adding every message to the list, so that one that comes twice counts twice (Real-Time UI, a mistake).
- “Live” because the socket says that it is open (Real-Time UI, a mistake).
- Orders that move under the finger of the cook (Real-Time UI, a mistake).
- Every order read aloud, or none (Real-Time UI, a mistake).
- A WebSocket for a number that changes once an hour (Real-Time UI, a mistake and the choice between the three).
- Trusting `EventSource` to come back after every failure (Real-Time UI, a question).

## Paths

- **Advanced React APIs** is complete with ten lessons, and gets three more objectives.
- A learner who has completed this path can lose its achievement until the new lessons are done. This is a known issue.
- Related lessons: Effect Events with Effects, Composing Hooks and Removing Unnecessary Effects; Third-Party Widgets with Effect Events, Refs, Portals, Imperative Handles and Code Splitting; Real-Time UI with Effect Events, External Stores, Recovering from Failure and Server State and Client State. The nearest of them link back.
- Composing Hooks keeps its alias “`useEffectEvent` in Custom Hooks”. A search for `useEffectEvent` finds both lessons.

## Left for later

- Testing React (Visual and Accessibility Testing, Testing Strategy), and Dependency Injection and Observer and Pub/Sub, which complete Reusable Logic and Custom Hooks. Either could be the next batch.

## Tasks

- [x] **1. Effect Events**, with its playground
- [x] **2. Third-Party Widgets**, with its visualization, playground and challenge
- [x] **3. Real-Time UI**, with its visualization, playground and challenge
- [x] **4. Finish.** The path, related lessons, every new screen looked at in both themes and at every width, the full check, documents (PROGRESS, DECISIONS, CURRICULUM, README, ADDING_A_LESSON when a new trap is found).

## Changes during the work

- **Effect Events:** its playground was used in Edge.
  - While the volume moved for three seconds, the beat went on with an event, and stopped with the volume in the list. With an empty list, the tempo did nothing.
  - The visit with a basket became a practice log, which stays in the world of the metronome. It notes the song that was left, with the tempo reached.
  - Handing the event to a child silences the beat again, because the event is a new function at every render. The event for a click became a question.
  - A mistake was added: an event that only counts, where a function for the setter is enough. It loses a beat when two come before the next render.
  - The lint rule says nothing about a hidden value or the wrong goodbye. The lesson says so for the first.
- **Third-Party Widgets:** its playground and challenge were used in Edge.
  - The library announces the element of its popup. An effect that kept the returned element in state broke the lint rule `set-state-in-effect`.
  - A library that reads `window` when it is imported was tried in a small Next.js app, with the webpack build. The build failed. With `dynamic` and `ssr: false` in a Client Component it passed, and the HTML held only the placeholder. The page was not opened in a browser.
  - The CodeMirror sample was tested in jsdom, not with real typing in a browser.
- **Real-Time UI:** its playground and challenge were used in Edge.
  - The first copy, the messages and the copy after a break all go through one function, `mergeOrders`. So nothing depends on which arrives first, and `onOpen` is the only place that loads.
  - An order that the server deletes would stay on the page after a merge. The lesson says that a removal has to be a change with a version, and a question asks about it.
  - When a message changes nothing, React ran the page once more, and not again for the next one. The visualization shows that run.
  - Counting a message twice became part of the first section, the playground and the challenge. In its place, a mistake about a connection in every component was added.
  - The code for a real `EventSource` was tested with a stand-in. What the browser itself does was seen before planning.
