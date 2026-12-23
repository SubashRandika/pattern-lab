# Phase 32: Twenty-First Batch of Lessons

**Goal:** Continue the path Server and Client Rendering with three short, advanced lessons: Fetching Data, Server Functions and Hydration. Only Streaming is then left in the path.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. This batch was proposed in the Phase 31 report and in CURRICULUM.md section 7. Phase 31 was merged as pull request #27.

**Method:** As in Phases 12 to 31. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Every new screen is looked at in both themes and at every width before the full check. Types and lint run at the same time. The unit tests, the build and the browser tests run one after another, because some tests measure time.

**Status:** approved by the product owner on 2026-12-23.

## Constraints

- Content only. No change to the app, and no new dependency.
- Existing lessons, addresses and saved progress stay as they are. New addresses: `fetching-data`, `server-functions` and `hydration`.
- **No playground and no challenge.** The sandbox has no server. Each lesson ends at Proficient, and says so.
- **One visualization**, in Hydration: the HTML is there first, the parts come alive one by one, and a click moves its part to the front. It makes that lesson six sections long. It does not repeat the one in Server and Client Components, which follows one component from the server to a click.
- **How claims are proved.** What React does is a test in this project. What Next.js does is checked by hand, by building the lessons' samples in small apps outside the project, and written down in DECISIONS (D-102).
- **`cache` does nothing in our tests.** React's `cache` remembers only in the server build of React; the build that Vitest loads just calls the function. So its claims are checked in real builds, or with the server build that `render-server.ts` loads. A test must not seem to prove it otherwise.
- No example or mistake is taught twice. Already taught: a promise from a Server Component read with `use` (Reading Resources with `use`); where to put `Suspense` (Suspense, Coordinating Async UI); `useActionState` (Actions); `useFormStatus` and what a form's reset does (Form Actions); TanStack Query (Server State and Client State); `revalidate` and `'use cache'` for the age of a page (Rendering Strategies); choosing the fields that are sent (The Server-Client Boundary); `getServerSnapshot` (External Stores); storage in the first render (Persisting State). These lessons point back.
- **Fetching Data** owns asking for data in the component that needs it, requests that wait for each other without a reason, `cache` for one request, and keeping data with `'use cache'`, `cacheLife` and `cacheTag`.
- **Server Functions** owns `'use server'`, calling the server from a form or a click, checking who asks and what they send, forms without JavaScript, and showing the change afterwards with `refresh` and `updateTag`.
- **Hydration** owns `hydrateRoot`, what React expects of the first render, what it does when the two differ, `suppressHydrationWarning`, and hydrating in parts.
- Streaming is the only planned lesson near these. It is not named in any text. How HTML is sent in pieces gets one sentence where it is needed.
- The two ways of caching stay apart, as in Rendering Strategies: each piece of code says whether it needs Cache Components.
- A recap fits on one screen at 1280 by 760, with at most 24 lines of code. No table wider than three columns. A sample is shown once on a page. Long lines of code are broken before they are cut off. Objectives and summaries are plain text.
- Example worlds not used before: a pottery studio, a food bank and an observatory.

## Checked before planning

Tested on 2026-12-23 with Next.js 16.5.1 and React 19.3.1. The Next.js results come from one small app with Cache Components, built, started and used through Edge. The hydration results come from a temporary test in this project. The official Next.js documentation inside the installed package was read for all three subjects.

**Fetching**

- Two reads of 400 ms, one `await` after the other, take 805 ms. With `Promise.all` they take 406 ms.
- Two components that call the same function read twice. Wrapped in `cache`, they read once.
- Two components with the same `fetch` make one request.
- Data kept with `'use cache'` and a tag stays old after a change, also after the page is loaded again. `updateTag` shows the change at once. `revalidateTag(tag, 'max')` still gives the old data to the first visit after it.

**Server Functions**

- **They can be called without the page.** A request made by hand, with the id from the HTML, ran the function. One from a foreign origin was refused.
- An argument given with `bind` can be read in the HTML, in a hidden field, so it can be changed too. A value that the function closes over was not readable there.
- After a function changes data, the page still shows the old number. With `refresh()` it shows the new one, without a reload.
- Three calls at the same time run one after another: start 1, end 1, start 2, end 2, start 3, end 3.
- In production, an error arrives without its message, with a digest. So an expected problem has to be returned, not thrown.
- **A form works without JavaScript only when it is in the first HTML.** One that was sent later, for a `Suspense` boundary, stayed invisible with JavaScript off.

**Hydration**

- Text that differs: React throws the HTML away, renders again in the browser, and reports “Hydration failed because the server rendered text didn't match the client”. The element on the page is a new one.
- Inside `Suspense`, only that part is made again. What is outside keeps its elements.
- An attribute that differs is **not** corrected. The server's class stays, and development builds write “This won't be patched up”.
- With `suppressHydrationWarning`, the text of the server stays too, without a message.
- `useSyncExternalStore` with a server snapshot goes from the server's value to the browser's, without an error and with the same element.
- With three `Suspense` parts, an early click on the second hydrates it first, and the click works. A click on a part whose code has not arrived is **lost**: it has to be made again.
- Text typed before hydration stayed in the field, while the state was still empty. This was seen in jsdom only, and is checked in a real browser before the lesson says anything about it.

**Not checked yet:** whether an exported function that nothing uses can be called; `cacheSignal`; and hydration errors inside Next.js. Each is tried before a lesson mentions it.

## The lessons

| Lesson | The problem | What the implementation shows |
| --- | --- | --- |
| Fetching Data (short, advanced, recommended) | A pottery studio's member page shows the member, the courses and the kiln times. Every part waits for the one before it, and three parts each load the same member | Each part asks for what it needs. Independent reads start together. `cache` gives all parts one member. The course list is kept with `'use cache'` and a tag |
| Server Functions (short, advanced, recommended) | A food bank's volunteers take shifts. Every button needs an address on the server, a `fetch`, a parser and a reload | One function with `'use server'`, given to a form. Then the checks: who asks, what was sent, and whether the shift is still free. Then the answer, and the new list with `refresh` |
| Hydration (short, advanced, recommended) | An observatory's page says “Opens in 3 hours”. The server and the browser have different clocks, so the page flickers and React reports an error | The same first render on both sides. The visitor's own time read afterwards. A part that is allowed to differ. `Suspense`, so that one part does not hold up the others |

## What could go wrong for a learner

Each line is a claim, a mistake or a question in the lesson that owns it:

- `await` after `await` for things that do not depend on each other (Fetching Data, discover).
- Loading everything at the top and handing it down, from fear of asking twice (Fetching Data, a mistake).
- Taking `cache` for a store: it forgets when the request ends (Fetching Data, a mistake).
- Keeping data of one person in a cache for everyone (Fetching Data, a mistake; to be built first).
- “Only my page can call my Server Function” (Server Functions, a mistake).
- Trusting an id from `bind` or a hidden field (Server Functions, a mistake).
- Throwing an expected problem, whose message never arrives (Server Functions, a mistake).
- Forgetting to refresh, so the page shows the old list (Server Functions, a question).
- Loading data with Server Functions, which run one after another (Server Functions, a question).
- `typeof window` in the first render, to choose what to show (Hydration, a mistake).
- Taking `suppressHydrationWarning` for a repair: the server's text stays (Hydration, a mistake).
- “A difference in a class is corrected” (Hydration, a question).
- Switching a whole component off on the server to silence one difference (Hydration, a mistake).

## Path

- **Server and Client Rendering** grows from three lessons to six, in the order of the lesson map: Fetching Data, Server Functions, Hydration. Its summary and objectives are extended.
- A learner who has completed the path with three lessons can lose the achievement “Learning path completed” until the new lessons are done. This is a known issue, and applies to every path that grows.
- Related lessons: Fetching Data with Reading Resources with `use`, Suspense and Server State and Client State; Server Functions with Actions, Form Actions and The Server-Client Boundary; Hydration with Rendering Strategies, Persisting State and External Stores. The nearest of them link back.

## Left for later

- The guide “Server or Client Components”. All its lessons are published after this batch, so it can go into the next one, with Streaming.

## Tasks

- [x] **1. Fetching Data**
- [x] **2. Server Functions**
- [x] **3. Hydration**, with its visualization
- [x] **4. Finish.** The path, related lessons, every new screen looked at in both themes and at every width, the full check, documents (PROGRESS, DECISIONS, CURRICULUM, README, ADDING_A_LESSON when a new trap is found).

## Changes during the work

- **Fetching Data:** its samples were built in two small Next.js apps that counted what the database was asked. With 200 ms for each answer, the first version took 617 ms, the second 420 ms with three questions about the same member, and the recommended one 203 ms with one.
  - A variable at the top of a server file gave the second visitor the member of the first. This became the first mistake, in place of one person's data in `'use cache'`: there, Next.js stops the build when a cookie is read.
  - `cache` called twice with **the same function** shared its answer in the installed React. Only a new function starts empty, so the question about `cache` inside a component wraps a new one.
  - `serverCache` in `src/test/render-server.ts` gives the tests React's real `cache`. The one that `react` gives in Vitest remembers nothing.
  - `cacheSignal` is found by search, and not taught: no part of the lesson needs it.
- **Server Functions:** its samples ran in two small Next.js apps, one of them with Cache Components, and were called by hand and in Edge.
  - **Unused functions.** The documentation says in one place that they can be called, and in another that they are removed. Both happen: when only Client Components import the file, an unused export gets no id. When a Server Component imports it, every export can be called, also one that is only used while rendering.
  - **A hidden button is no check.** With the button in a Client Component, the id was in a file that a volunteer's browser loaded, though their page showed no button. The request by hand closed the shift. With the check in the function, it did not.
  - **A changed `bind`.** Ben's form, with `ben` changed to `ada` in the hidden field, cancelled Ada's shift.
  - **The last place.** With “look, then write”, two requests at once both got it. With one step, one did.
  - **After the change.** The answer and the new list came in one request, without loading the page. `refresh` left data kept with `'use cache'` old; `updateTag` did not. On a page made at the build, `refresh` showed the new number and the next visit the old one; `revalidatePath` kept the new one.
  - **Errors.** The browser got the message in development. In production it got “Minified React error #441” and a digest, which was also in the log of the server.
  - **Before the scripts.** With the scripts held back for 2.5 seconds, a click on the form still took the shift: the browser sent it, and the page loaded again with the answer. The same with JavaScript off.
  - An id that the server does not know is answered with 409.
  - The mistake about thrown messages stays, although Actions has one about throwing: there the form disappears, here the message does.
  - `renderServer` takes a third argument, the Server Functions of a sample. Mention it in ADDING_A_LESSON with `serverCache`.
- **Hydration:** its samples ran in a small Next.js app in Edge, with the server in UTC, the browser in Tokyo and six hours later, and the scripts held back.
  - **What a difference costs.** Another text or element gave “Minified React error #418” and new elements. Typed text was lost, and the theme that a script had set was back to its default. The same difference inside `Suspense` was reported too, but the rest of the page kept its text and its theme.
  - **`browser()`** from `react-dom` is new and stable in React 19.3, and is in the React DOM of the installed Next.js. With `use(browser())` in a `Suspense`, the server sent the fallback and no error was reported. The lesson teaches it beside `useSyncExternalStore`.
  - **Before the scripts.** A click on a button with a handler was lost, and a second one worked. Text typed into a field stayed in the field, while the state was empty.
  - **`suppressHydrationWarning`** kept the theme without an error. On a countdown it kept the old hours, which became the first mistake.
  - **Seen in the tests only, not in Edge:** pieces hydrated in order, a click that brings its piece to the front, and a class that differs, which React leaves as it is and names in development.
  - That app did not check types. The project's own type check covers the samples. `mistake-silence-right.tsx` was corrected afterwards, and `ObservatoryPage` was renamed `TonightPage` to fit its box in the drawing. Both have tests, but were not built again in that app.
  - `countdown-1.tsx` and `countdown-2.tsx` are wrong on purpose, so `eslint.config.mjs` lists them with the others of that kind.
