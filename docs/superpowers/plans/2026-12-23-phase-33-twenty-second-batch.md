# Phase 33: Twenty-Second Batch of Lessons

**Goal:** Complete the path Server and Client Rendering with Streaming and the guide “Server or Client Components”. Continue Advanced React APIs with Imperative Handles and Layout and Insertion Effects, which brings it to seven of its ten lessons.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. This batch was proposed in the Phase 32 report and in CURRICULUM.md section 7. Phase 32 was merged as pull request #28.

**Method:** As in Phases 12 to 32. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Every new screen is looked at in both themes and at every width before the full check. Types and lint run at the same time. The unit tests, the build and the browser tests run one after another, because some tests measure time.

**Status:** approved by the product owner on 2026-12-23.

## Constraints

- Content only. No change to the app, and no new dependency.
- Existing lessons, addresses and saved progress stay as they are. New addresses: `streaming`, `imperative-handles`, `layout-effects`, and the guide `server-or-client`.
- **Streaming** is short, with a visualization, and without a playground or a challenge, because the sandbox has no server. It ends at Proficient, and says so.
- **Imperative Handles** is a full lesson with all nine sections. Its challenge checks what the learner's code does.
- **Layout and Insertion Effects** is short, with a playground, because the flicker has to be seen. It has no challenge: what matters is what the browser paints, which a check cannot see reliably. It ends at Proficient.
- **How claims are proved.** As in D-102: what React does is a test. What Next.js does, and what the browser paints, is checked by hand in small builds in Edge and written down in DECISIONS.
- No example or mistake is taught twice. Already taught: where to put `Suspense` (Suspense, Coordinating Async UI); Partial Prerendering (Rendering Strategies); a promise handed to a Client Component (Reading Resources with `use`); needless waiting (Fetching Data); hydrating in pieces and what a click before the scripts does (Hydration); retries (Recovering from Failure); handing an element's ref on, and merging refs (Refs as Props); placing a menu with a portal (Portals); a layout effect that hides needless passes (Removing Unnecessary Effects). These lessons point back.
- **Streaming** owns what is sent first and what later, `loading.tsx`, the status code that cannot change any more, a failure in the middle, what is buffered on the way, and the functions of React DOM behind it.
- **Imperative Handles** owns `useImperativeHandle`: what a component lets others do, its list of dependencies, and when a prop is better.
- **Layout and Insertion Effects** owns measuring before the browser paints, the order of the three effects, and `useInsertionEffect` for libraries that add styles.
- **Effect Events is left for the next batch.** Composing Hooks already teaches its main use. It fits with Third-Party Widgets and Real-Time UI, which need it and complete the path. No text names a planned lesson.
- A recap fits on one screen at 1280 by 760, with at most 24 lines of code. No table wider than three columns, and none that scrolls at 360 pixels. Long lines of code are broken. The names in a drawing fit their shapes, and captions do not move the step buttons.
- Example worlds not used before: a ski resort, luggage lockers, an aquarium, and a zoo for the guide.

## Checked before planning

Tested on 2026-12-23 with Next.js 16.5.1 and React 19.3.1. The Next.js results come from one small build without Cache Components, asked by hand and used through Edge. The others come from a temporary test in this project. The streaming guide inside the installed Next.js package was read.

**Streaming**

- A page that waits 1.5 s at its top sent nothing for 1.7 s. With `loading.tsx`, the first piece came after 16 ms. With two `Suspense` parts, the title came after 17 ms, the quick part after 0.5 s and the slow one after 1.5 s, although the slow one stands first.
- **The parts appear without the scripts of the app.** With all files of the app blocked, both parts still replaced their fallbacks: a small script in the HTML does it. With JavaScript off, the fallbacks stay.
- **The status is sent first.** `notFound()` before any waiting gives 404. In a `Suspense` part, the answer stays 200, a `noindex` is added, and Edge shows the not-found page. `redirect()` in a part also stays 200, and the browser moves on by itself.
- **A failing part, with `error.tsx`, replaced the title too.** `error.tsx` stands around the whole page, not around the part. The documentation of streaming says that only the section is replaced. The lesson has to say what happened here: an error boundary around the part keeps the rest.
- A slow title for the page arrived after the content. A bot that cannot run scripts waited for it and got everything at once.
- React alone: `renderToReadableStream` gives the page as soon as everything outside `Suspense` is ready. An error there rejects, so a status can still be chosen. A later one only reaches `onError`. `prerender` waits for everything.

**Handles**

- With `[]` as the list, the handle stays the same object and keeps the first render's values: after a new prop, `play()` still used the old one. Without a list, there is a new handle at every render.
- A parent's layout effect already sees the handle of its child. A ref callback gets the handle, then `null` before each new one. After the part leaves, the ref is `null`.

**Layout and insertion effects**

- On the first render, the order was: insertion effects, refs, layout effects, then effects. Children come before parents in each.
- State set in a layout effect was in the page before anything else could look. State set in an effect was seen with the old value first.
- In an insertion effect, a ref is still `null` on the first render, and setting state reports “useInsertionEffect must not schedule updates”. `StrictMode` does not run it twice.
- A layout effect that always sets state stops with “Maximum update depth exceeded”.
- On the server, none of them runs, and React 19 gives no warning. Older articles describe one.

**Not checked yet:** whether Edge really paints the wrong place first when an effect measures; streaming with Cache Components; a failing part with an error boundary of its own in a build; `resume`. Each is tried before a lesson says anything about it.

## The lessons

| Lesson | The problem | What the implementation shows |
| --- | --- | --- |
| Streaming (short, expert, recommended) | A ski resort's page shows the lifts at once, but the snow report takes 1.5 seconds, so the visitor sees nothing until then | `loading.tsx`, then one `Suspense` for each slow part. The check that can say 404 stands before them. A failing part keeps the page. What React DOM does underneath |
| Imperative Handles (full, advanced, situational) | A luggage locker asks for a code in four boxes. After a wrong code, the page should empty them and go to the first. There is no single element to hand out | A handle with `clear` and `focus`, its type, its list of dependencies, and a page that uses it. Then what stays a prop |
| Layout and Insertion Effects (short, advanced, situational) | An aquarium's map shows a label beside each tank. Near the edge the label has to go to the other side, and it jumps there after it was painted | Measure in a layout effect and place the label before the browser paints. What to do on the server. `useInsertionEffect` in a small style library |

**Guide: Server or Client Components.** A zoo's page of an animal: a long text, feeding times, a photo viewer and a favourite button. For each part, the learner decides where it runs. The questions are: does it react to the visitor, does it need something only the browser has, does it read private data, and could only a smaller piece of it go to the browser.

## What could go wrong for a learner

Each line is a claim, a mistake or a question in the lesson that owns it:

- One `await` at the top of the page, above every `Suspense` (Streaming, discover).
- `notFound()` in a part, and a search engine that gets 200 (Streaming, a mistake).
- Relying on `error.tsx` to keep the rest of the page (Streaming, a mistake).
- A fallback of another size, so the page jumps under the reader (Streaming, a mistake).
- A proxy that collects the whole answer, so nothing arrives early (Streaming, a question).
- A handle for what a prop can say, such as `open()` and `close()` (Imperative Handles, a mistake).
- An empty list, and a handle that uses old values (Imperative Handles, a mistake and the challenge).
- Handing out the whole element, so that callers depend on the inside (Imperative Handles, a mistake).
- Reading the handle while rendering (Imperative Handles, a question).
- A layout effect for work that nobody sees, which holds the page back (Layout and Insertion Effects, a mistake).
- Measuring in an effect (Layout and Insertion Effects, discover).
- A layout effect without a list that sets state for ever (Layout and Insertion Effects, a mistake).
- `useInsertionEffect` in an app, to measure (Layout and Insertion Effects, a question).

## Paths

- **Server and Client Rendering** is complete with seven lessons. The guide belongs to no path, as before.
- **Advanced React APIs** grows from five lessons to seven.
- A learner who has completed one of these paths can lose its achievement until the new lessons are done. This is a known issue.
- Related lessons: Streaming with Suspense, Rendering Strategies, Fetching Data and Hydration; Imperative Handles with Refs, Refs as Props and Controlled and Uncontrolled Components; Layout and Insertion Effects with Effects, Removing Unnecessary Effects and Portals. The nearest of them link back.

## Left for later

- Effect Events, Third-Party Widgets and Real-Time UI, which would complete Advanced React APIs in the next batch.

## Tasks

- [x] **1. Streaming**, with its visualization
- [x] **2. The guide “Server or Client Components”**
- [x] **3. Imperative Handles**, with its visualization, playground and challenge
- [x] **4. Layout and Insertion Effects**, with its playground
- [x] **5. Finish.** The paths, related lessons, every new screen looked at in both themes and at every width, the full check, documents (PROGRESS, DECISIONS, CURRICULUM, README, ADDING_A_LESSON when a new trap is found).

## Changes during the work

- **Streaming:** its samples ran in two small Next.js apps, one of them with Cache Components, asked by hand and through Edge.
  - **When the first piece came.** Both versions of the problem sent nothing for 1.57 s. With `loading.tsx` or a `Suspense` for each part, the first piece came at once, the lifts after 0.5 s and the snow after 1.5 s.
  - **Status.** An unknown resort got 404 when the page asked first, and 200 with `noindex` when a part asked. With Cache Components it got 200 both times. With a check in `proxy.ts` it got 404.
  - **A failing part.** `error.tsx` replaced the title and the text. A boundary around the part, of our own or from `catchError`, kept them. `catchError` let `notFound` through.
  - **A layout that waits** became a mistake: it held back `loading.tsx` by half a second. It took the place of a `Suspense` around something quick, which is not clearly wrong, because Cache Components asks for one.
  - **The jump.** Without room, the link moved down by 54 pixels when the list came. With room it stayed.
  - **A proxy that collects the answer** passed on the first piece after 1.53 s instead of 0.04 s.
  - The tests run the samples in React's own renderer, ten times as fast, and check the order of the pieces, not the time.
  - Not tried: Nginx with `X-Accel-Buffering`, a CDN, and compression. The lesson says what the Next.js documentation says about them.
- **The guide:** its page ran in a small Next.js build without Cache Components, used in Edge.
  - The vet's notes were in no HTML file and no browser file of the recommended page. They were in the HTML when the whole record went to a Client Component.
  - The next feeding moved on at 14:00, and the favourite was still set after a reload. Without JavaScript the list was complete, and the next feeding stayed “…”.
  - The questions start with “does it change while the page is open”, because time also changes a part, not only the visitor. Private data comes last: it does not decide where a part runs, only who chooses its fields.
- **Imperative Handles:**
  - Handing out the whole element moved from the mistakes to the problem, as its second step. Boxes emptied by hand are full again at once, because React writes the digits back. Two mistakes took its place: a prop for something that happens, which works only the first time, and a new `key`, which loses the focus.
  - A call to `clear()` and then `focus()` in one click still sees the old digits. So `clear` moves the focus itself, and this became a question.
  - The lesson says that one `<input>` for the whole code would need no handle.
  - Seen in Edge: where the focus goes, the lost focus after a new `key`, and the scrolling of the wall. The film was tested with a stand-in for `play` and `pause`; no video was played.
- **Layout and Insertion Effects:** what Edge 159 paints was measured with a small production build of React, and again in the playground.
  - **The jump.** After a click or a focus, an effect that sets state painted the wrong place first in all 5 runs. After a hover or a timer it did so only when the effect was slow, and on the first load in 4 of 5 runs. A layout effect never did.
  - **A slow effect holds the page back too.** With 300 ms of work, the page came after about 300 ms with a layout effect and also with an effect: after a click in 8 of 8 runs, after a timer in 8 of 8. A timer started in the effect helped after a click, but only in 2 of 8 runs after a timer. Work started from the next frame never held it back. So the mistake about unseen work does not say that `useEffect` is enough.
  - **CSS that comes late.** A sign measured 44 pixels when its parent added the CSS in a layout effect, and 144 with an insertion effect.
  - Two mistakes were added: measuring where the label stands now, which leaves it on the wrong side, and CSS that comes after the measuring.
  - CSS anchor positioning turned a label round at the edge in Edge. Other browsers were not tried, so the lesson only says that newer browsers have it.
  - Its recap shows `tank-label.tsx` itself. The browser test of the recaps no longer asks for a file named `recap.tsx`.
