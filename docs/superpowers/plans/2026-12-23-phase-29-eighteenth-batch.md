# Phase 29: Eighteenth Batch of Lessons

**Goal:** Open the path Advanced React APIs. Refs as Props (short, intermediate), Portals (full, intermediate) and Browser APIs (full, intermediate) follow Refs and Effects, which are published, so the path starts with five of its ten lessons.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. This batch was proposed in the Phase 28 report and in CURRICULUM.md section 7. Phase 28 was merged as pull request #24.

**Method:** As in Phases 12 to 28. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Each wrong challenge solution stands alone. The browser test of each new challenge runs as soon as the challenge exists. Every new screen is looked at in both themes and at every width before the full check. The full check runs in a console of its own, and the browser tests run with the computer kept awake (PROGRESS, known issues).

**Not in this batch:** Testing Components, the last lesson for beginners. It opens Testing React better together with Testing Hooks, Context and Reducers and Testing Async UI, which use the same tools and the same kind of sample: a test that our tests run. That is the suggestion for Phase 30. It can join this batch as a fourth lesson instead, if the product owner prefers.

## Constraints

- Content only. No change to the app, and no new dependency. If a lesson needs either, ask first. A browser test of a lesson is allowed. The path Advanced React APIs is new data in `paths.ts`.
- Existing lessons, addresses and saved progress stay as they are. New addresses: `refs-as-props`, `portals` and `browser-apis`.
- **The playground refuses what needs permission.** Its sandbox is a frame with `allow-scripts allow-forms` and no origin of its own. There, sharing, the clipboard, location and fullscreen are always refused, and storage throws. Observers and `matchMedia` work. So the playground of Browser APIs shows the observer live and the refusal of Share. Its challenge checks put stand-ins for `IntersectionObserver`, `navigator.share` and `navigator.clipboard` in place, in jsdom and in Edge.
- No example or mistake is taught twice. Already taught: `ref` as a prop for one component, and the name `forwardRef` for older code (Refs, its TypeScript stage); a ref callback with a cleanup, for a list (Refs); `flushSync` and the focus after a change (Refs, Keyboard and Focus); bubbling, and a click outside a dialog's own box (Events); `<dialog>` with `showModal`, and `inert` (Keyboard and Focus); a listener with a cleanup (Effects, Custom Hooks); browser values with `useSyncExternalStore`, `matchMedia` and `navigator.onLine` (External Stores, Recovering from Failure); the wake lock in an effect (Removing Unnecessary Effects); `visibilitychange` and storage (Persisting State); `AbortController` for requests (Cancelling Requests); workers (Web Workers).
- **Refs as Props** owns a ref that passes through components: each layer passes it on, and spreading the props passes it; a component that needs the element too, with one ref callback for both; the types of a ref prop; `forwardRef` in older code, and the way out of it; and what React 19 removed: string refs, `findDOMNode` and reading `element.ref`. The ref of a class component is its instance. Its problem starts where Refs stops: the ref goes through a component that does not know it, to one that needs the element itself.
- **Portals** owns `createPortal` and the two trees: what follows React's tree (context, state, React's events, also those for the focus) and what follows the page's tree (clipping, stacking, CSS, `contains`, native listeners, the order of Tab, the form a button belongs to). It owns the choice between a portal and the browser's top layer (`popover`, `showModal`), and one root with portals into a page that React does not own. Events keeps bubbling, and Keyboard and Focus keeps `<dialog>` and the rules for the focus; Portals points to them.
- **Browser APIs** owns the map of the browser's APIs by the shape React needs (a value that announces its changes; something to start and stop; a watcher for elements; a request to the person), watchers for elements through ref callbacks, with one observer for many elements, and requests to the person: started in a handler, asked whether they exist, a refusal told apart from a cancel, and a way round. The first two rows point to External Stores and Effects. Its source is “the browser” (D-77).
- Planned lessons are not named in any text. The nearest are Imperative Handles, Layout and Insertion Effects, Effect Events, Third-Party Widgets, Real-Time UI, Class Components, Reading Old React Code, Testing Components, Server and Client Components and Hydration. No sample uses `useImperativeHandle`, `useLayoutEffect` or `useEffectEvent`.
- Seven checks for each challenge. The starter passes at most three. Five wrong solutions, each failing for a reason of its own, in jsdom and in Edge. Every check answers what it started, also when it fails (D-92). Checks import only React.
- A recap fits on one screen at 1280 by 760, with at most 24 lines of code. A visualization's captions leave the step buttons where they are at 1280 by 760. A playground's “Try this” does not make the text panel scroll at 1280 by 900. A name in a circle fits the circle. No table wider than three columns. A sample is shown once on a page. Objectives and summaries are plain text.
- Example worlds not used before: a language-learning app's practice page, a hotel's housekeeping screen, and a science magazine's long read.

## Checked before planning

Tested against the installed React 19.3.1, React DOM 19.3.1 and `@types/react` 19.3.3, in jsdom and in Edge, on 2026-12-23. Each becomes a test in the lesson that owns it:

- **A ref through a component.** A component that spreads its props onto an `<input>` hands the ref on, and so does `memo`. One that takes only named props drops it: the page's ref stays `null`, and React writes no warning.
- **Two refs for one element.** In `<input ref={own} {...props} />`, the page's ref gets the element and `own` stays `null`. The later attribute wins.
- **Ref callbacks.** React does not call a callback that returns a cleanup with `null`: it calls the cleanup when the element leaves. A callback written inline is a new function at every render, so React calls the old cleanup and the new callback after every render. One without a cleanup is called with `null`, then with the element. A callback that stays the same runs once.
- **Types.** `useRef<HTMLInputElement>(null)` is a `RefObject<HTMLInputElement | null>`, and its `current` can be set, so one function can fill an object ref and call a callback ref. `useRef<number>()` without an argument is an error. A cleanup must return nothing: `() => list.delete(node)` is refused, because `delete` returns a boolean.
- **Older code.** `forwardRef` works in 19.3.1 without a warning, and the props it hands over have no `ref`. The ref of a class component is its instance. A string ref throws “Expected ref to be a function, an object returned by React.createRef(), or undefined/null.” Reading `element.ref` warns “Accessing element.ref was removed in React 19.” React DOM no longer exports `findDOMNode` or `render`.
- **Portals, in jsdom.** The portal's elements are children of the container, and the row's element does not `contains` them. Context reaches them. A click bubbles to the row's React `onClick`, and not to a native listener on the row; `stopPropagation` in the portal stops it. Moving the focus from the row into the portal calls the row's `onBlur` with the portal's element as `relatedTarget`, which the row does not contain. When the owner leaves, React removes the portal's elements and leaves the container. A new container starts the portal's state again. The server renderer refuses a portal: “Portals are not currently supported by the server renderer. Render them conditionally so that they only appear on the client render.” A submit button in a portal outside its form sends nothing, unless it has the `form` attribute.
- **Portals, in Edge.** A menu placed with `position: absolute` in a box that scrolls is cut off at the box's edge, also with `z-index: 9999`. `position: fixed` inside an element with a `transform` is placed, and cut off, by that element. The same menu in a portal on the `body` is shown whole. Tab from the button goes to the next element in the box, not to the menu at the end of the `body`. A document listener for `pointerdown` that asks the row whether it `contains` the target closes the menu before the click, so the menu's “Cancel” never runs. An element with `popover`, opened by a button with `popoverTarget`, is shown above a box with `overflow: hidden` without a portal, and Escape closes it; React 19.3.1 writes both attributes. Only the submit button with `form` sends its form.
- **Browser APIs, in Edge.** An `IntersectionObserver` reports each element it begins to watch once, also when it is out of view, and then each change. `observe(null)` throws a `TypeError`. A ref callback written inline that makes an observer renders about 60 times a second, without end: each first report sets state, and each render makes a new observer. In a frame sandboxed like the playground: `navigator.share` rejects with `NotAllowedError` (“Permission denied”), `clipboard.writeText` with `NotAllowedError`, location fails with code 1 (“disabled in this document by permissions policy”), fullscreen with a `TypeError`, and storage with a `SecurityError`; `matchMedia` and `IntersectionObserver` work.
- **Not tested, from MDN:** closing the share sheet rejects `share` with `AbortError`, and some browsers have no `navigator.share`. The lesson says so and links the pages.

## The lessons

| Part | Format | The problem | The visualization | The challenge |
| --- | --- | --- | --- | --- |
| Refs as Props | Short, intermediate, recommended. React API; source React 19 | A language-learning app's practice page. After a wrong answer the cursor should go back into the answer field. The field is the design system's `TextField`, inside `AnswerField`. The page's ref stays `null`, because `AnswerField` takes named props. Once it passes the ref on, `TextField`'s own Clear button needs the element too, and one of the two refs stays `null` | None. It has a playground: the practice page, where the learner drops the ref in a layer, swaps the two refs and merges them | None, so it ends at Proficient |
| Portals | Full, intermediate, situational. React API; source React DOM | A hotel's housekeeping screen. Today's rooms are in a panel that scrolls, and a click on a row opens the room. Each row has a More menu: Mark clean, Report a fault, Block the room. The menus of the last rows are cut off, and `z-index` does not help. In a portal the menu is whole, but Mark clean also opens the room, and the check for a click outside closes the menu before Mark clean runs | React's tree and the page's tree side by side. More opens the menu: React renders it under the row, React DOM puts it at the end of the `body`. A click on Mark clean goes up the page's tree to the `body`, and up React's tree to the row, which opens the room. The name of the person on shift reaches the menu through context | The More menu of a room. It is not inside the panel; an item does its job and does not open the room; a full click on an item works, and a click outside closes the menu; Escape closes it and gives the focus back to More; opening it moves the focus to the first item; it knows who is on shift; opening a second menu closes the first |
| Browser APIs | Full, intermediate, recommended. Logic reuse pattern, secondary React API; source the browser | A science magazine's long read. The contents beside it should mark the section the reader is in, and Share should hand the article to the phone's share sheet. A scroll handler measures every section many times a second. An observer started in an effect never sees the sections, which arrive after the page. Share breaks where there is no `navigator.share`, is refused in the magazine's app frame, and says “Sharing failed” when the reader only closed the sheet | One observer through the life of the article: the sections arrive and React calls `watch` for each; the reader scrolls and the observer reports; the contents marks the section; a section closes and its cleanup stops watching it; the article leaves and the observer stops | The long read. The section in view is marked; sections that arrive later are watched too; one observer, made once; it stops when the article leaves; Share hands the title and the address to `navigator.share`; without it, Share copies the address and says so; closing the sheet shows nothing, and a refusal offers to copy |

## What could go wrong for a learner

Each line is a claim, a mistake or a check in the part that owns it:

- A component in the middle that takes named props, so the page's ref is `null` and nothing says why (Refs as Props, discover and a mistake).
- Two refs on one element, where the later one replaces the other (Refs as Props, a mistake).
- A merged ref callback written inline, so that the page's own callback runs again at every render (Refs as Props, a mistake).
- A cleanup that returns a value, which TypeScript refuses (Refs as Props, the TypeScript stage).
- `forwardRef` in new code, string refs in old code, and a library that reads `element.ref` from its children (Refs as Props, the stage on older code and a question).
- A menu with `position: absolute` in a box that scrolls, and `z-index` to rescue it (Portals, discover, with a browser test).
- An item in a portal whose click also reaches the row (Portals, a mistake).
- A check for a click outside with `contains`, which closes the menu before its item runs (Portals, a mistake, with a browser test).
- The menu at the end of the `body`, far from its button for the Tab key (Portals, a mistake on accessibility).
- A portal rendered on the server (Portals, a question: React refuses it).
- A submit button in a portal outside its form (Portals, a question).
- A portal where the browser's top layer would do (Portals, when not to use it).
- A second root for a part of the page, which has none of the page's context (Portals, the real-world stage).
- A scroll handler that measures every section (Browser APIs, discover).
- An observer started in an effect with `[]`, which misses the elements that appear later (Browser APIs, discover and a mistake).
- A ref callback written inline that makes an observer, and renders without end (Browser APIs, a mistake, with a browser test).
- `observe(null)` (Browser APIs, a question).
- Share called without asking whether it exists, a closed sheet shown as a failure, and no answer for a refusal (Browser APIs, discover and mistakes).
- An observer or a hook for a size, where `loading="lazy"` or a container query does it without JavaScript (Browser APIs, a mistake on overengineering).
- Asking for location or notifications as the page opens, before the person knows why (Browser APIs, a question).

## Paths

- **Advanced React APIs** opens with five of its ten lessons: Refs, Effects, Refs as Props, Portals, Browser APIs. It is new in `paths.ts`, with its summary, prerequisites and objectives. Learners who completed Refs and Effects find two of its five done.
- Related lessons: Refs as Props with Refs, Keyboard and Focus, Component API Design and Headless Components; Portals with Events, Keyboard and Focus, Context Provider and Prop Getters; Browser APIs with Effects, External Stores, Refs and Custom Hooks. Refs, Events, Keyboard and Focus, Effects and External Stores link back.

## Tasks

- [ ] **1. Refs as Props**
- [ ] **2. Portals**, with a browser test for the clipped menu, the click outside and the order of Tab
- [ ] **3. Browser APIs**, with a browser test for the inline ref callback and for what the playground refuses
- [ ] **4. Finish.** The new path, related lessons, every new screen looked at in both themes and at every width, each new playground used in Edge, `npm run check`, documents (PROGRESS, DECISIONS D-98 and D-99, CURRICULUM, README, ADDING_A_LESSON when a new trap is found).

## Changes during the work

None yet.
