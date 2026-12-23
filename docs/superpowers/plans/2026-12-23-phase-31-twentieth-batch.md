# Phase 31: Twentieth Batch of Lessons

**Goal:** Open the path Server and Client Rendering with its first three lessons, all short: Rendering Strategies (intermediate), Server and Client Components (advanced) and The Server-Client Boundary (advanced).

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. This batch was proposed in the Phase 30 report and in CURRICULUM.md section 7. Phase 30 was merged as pull request #26.

**Method:** As in Phases 12 to 30. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Every new screen is looked at in both themes and at every width before the full check. Types, lint and unit tests do not depend on each other and run at the same time. The browser tests run alone, after the build, with the computer kept awake, because some of them measure time.

**Status:** approved by the product owner on 2026-12-23.

## Constraints

- Content only. No change to the app, and no new dependency. The path is new data in `paths.ts`. The category `server` exists already.
- Existing lessons, addresses and saved progress stay as they are. New addresses: `rendering-strategies`, `server-and-client-components` and `server-client-boundary`.
- **No playground and no challenge.** The sandbox has no server. Each lesson ends at Proficient, and says so.
- **One visualization**, in Server and Client Components: what runs on the server, what is sent, and what runs in the browser. It makes that lesson six sections long. The other two have the five of a short lesson.
- **How claims are proved.**
  - What React does is a test. Our tests render the samples with React's own server renderer, which Next.js brings along (`next/dist/compiled/react-server-dom-webpack`). A trial in Vitest worked. It needs one small test helper, `src/test/render-server.ts`. This renderer is the React build inside Next.js 16.5.1 (19.3.0-canary), not the installed 19.3.1. Lessons teach only what is stable.
  - What Next.js does, such as which routes are static, is checked by building small apps outside the project. Those results are written down in DECISIONS and are not repeated by our tests: a build for each would make them much slower. The lessons' samples are type-checked.
- **Two ways of caching.** Next.js 16.5.1 has the default one, and Cache Components (`cacheComponents: true`), which its documentation expects to become the only one in the next major version. Rendering Strategies shows `revalidate` for the first and partial prerendering for the second, and says which setting each needs. `"use cache"` is named, and not taught.
- No example or mistake is taught twice. Already taught: that `'use client'` sends a file and its imports to the browser, and the cost (Bundles and Assets); async Client Components, and a promise from a Server Component read with `use` (Reading Resources with `use`); names with a dot across the boundary (Compound Components); reading storage in the first render (Persisting State). These lessons point back.
- **Rendering Strategies** owns when and where HTML is made, what the visitor sees first, how old it may be, and how to choose for each route.
- **Server and Client Components** owns the two kinds, where each one runs, what the RSC payload is, server parts inside client parts through `children`, and what a Server Component cannot do.
- **The Server-Client Boundary** owns what may cross it, sending only what is shown, `server-only`, secrets, and where to put the boundary.
- Planned lessons are not named in any text. The nearest are Fetching Data, Server Functions, Hydration and Streaming, so these lessons do not teach caching of data, revalidation on demand, changing data, `hydrateRoot`, hydration errors or how streaming works. Each is named in a sentence where the text needs it.
- A recap fits on one screen at 1280 by 760, with at most 24 lines of code. No table wider than three columns. A sample is shown once on a page. Objectives and summaries are plain text.
- Example worlds not used before: a ferry company, a mountain hut and a youth hostel.

## Checked before planning

Tested on 2026-12-23 with Next.js 16.5.1, on small apps built and started outside the project, and with its server renderer. The documentation inside the Next.js package was read for all three subjects.

**When pages are made** (each shows the time it was made)

- A page with nothing special is made once, at the build: two visits show the same time. `next build` marks it `○ (Static)`.
- A page that reads `headers()` is made for every visit. It is marked `ƒ (Dynamic)`, and sent with `no-store`.
- With `revalidate = 2`, a visit after three seconds still gets the old page. The next one gets a new page.
- With `generateStaticParams`, the listed items are made at the build. Another one is made at its first visit, and then kept.
- A Client Component also renders on the server: the HTML of its page says “client loading”, its first state.
- With Cache Components, a page with a dynamic part inside `Suspense` is marked `◐ (Partial Prerender)`. Its HTML from the build holds the heading and the fallback. Without `Suspense`, the build stops: “Next.js encountered uncached or runtime data during prerendering”.

**The two kinds**

- `useState` in a Server Component stops the build: “This API is only available in Client Components.”
- A Server Component given to a Client Component as `children` leaves none of its code in the browser's files.
- **Its result is sent even when it is not shown.** With the client part closed, the text is not in the visible HTML, but it is in the payload of the page.

**What may cross**

- Allowed: plain objects, `Date`, `Map`, `Set`, `BigInt`, `undefined`, `NaN`, promises, elements and Client Components.
- Refused: functions (“Functions cannot be passed directly to Client Components…”), event handlers, instances of a class, `RegExp`, and objects without a prototype.
- A `URL` arrives as text, with a warning in development. An `Error` loses its message in production.
- **A whole record is sent whole**, also the fields that no component shows.
- `import 'server-only'` stops the build when a Client Component imports the file.
- **A secret read in a Client Component reaches the visitor.** `process.env.API_KEY` is not in the browser's files, but the component also renders on the server, and there its value goes into the HTML. The Next.js guide says only that the browser gets an empty value.

## The lessons

| Lesson | The problem | What the implementation shows |
| --- | --- | --- |
| Rendering Strategies (short, intermediate, recommended) | A ferry company's site renders every page in the browser. A traveller with a weak signal at the harbour looks at an empty page, also for the timetable, which changes twice a year | One route at a time: the timetable made at the build, the news made again after a time, the traveller's bookings made for each visit, and the seat map in the browser. Then one page that mixes them, with partial prerendering |
| Server and Client Components (short, advanced, recommended) | A mountain hut's page needs one button that opens the route description. The whole page becomes a Client Component, and with it the library that formats the text and the database call, which no longer works | The page as a Server Component that reads its own data. The button as a small Client Component. The long description handed to it as `children`. A context provider around server parts |
| The Server-Client Boundary (short, advanced, recommended) | A youth hostel's check-in list shows a name and a room. The page source also holds every guest's passport number | A function that returns only what is shown, in a file with `server-only`. Props that may cross, and what to do with the rest: a date, a function, a class. Then where to put the boundary on a page with filters |

## What could go wrong for a learner

Each line is a claim, a mistake or a question in the lesson that owns it:

- One strategy for a whole site (Rendering Strategies, discover).
- `headers()` or `cookies()` read in the root layout, which makes every page dynamic (Rendering Strategies, a mistake; to be built first, as it was not in the trial).
- Expecting a new page at the moment its time is up (Rendering Strategies, a question).
- A page for one person that is made at the build (Rendering Strategies, a mistake).
- “Client Components do not run on the server” (Server and Client Components, a mistake).
- `'use client'` at the top of the page (Server and Client Components, discover).
- Importing a server part into a client file, instead of handing it over as `children` (Server and Client Components, a mistake).
- “A component without `'use client'` is always a Server Component”: it depends on who imports it (Server and Client Components, a question).
- `"use server"` to make a Server Component (Server and Client Components, a question).
- Taking a closed panel for a private one (The Server-Client Boundary, a mistake).
- A whole record as a prop (The Server-Client Boundary, discover).
- A formatting function as a prop (The Server-Client Boundary, a mistake).
- A secret in a Client Component (The Server-Client Boundary, a mistake).

## Path

- **Server and Client Rendering** opens with three of its seven lessons, in the order of the lesson map. It is new in `paths.ts`, with its summary, prerequisites and objectives. Learners need Suspense, Effects and Children Composition.
- Related lessons: Rendering Strategies with Suspense and Bundles and Assets; Server and Client Components with Children Composition, Bundles and Assets and Context Provider; The Server-Client Boundary with Reading Resources with `use` and Compound Components. Bundles and Assets, Children Composition, Context Provider and Reading Resources link back.

## Left for later

- The guide “Server or Client Components”. The boundary lesson already answers where a part belongs, so the guide would repeat it now. It fits better after Fetching Data and Server Functions.

## Tasks

- [x] **1. Rendering Strategies**
- [x] **2. Server and Client Components**, with its visualization and `src/test/render-server.ts`
- [x] **3. The Server-Client Boundary**
- [ ] **4. Finish.** The new path, related lessons, every new screen looked at in both themes and at every width, the full check, documents (PROGRESS, DECISIONS, CURRICULUM, README, ADDING_A_LESSON when a new trap is found).

## Changes during the work

- **Rendering Strategies:** its own samples were built and started in small Next.js apps, with and without Cache Components.
  - New apps from `create-next-app` have Cache Components on by default, so the lesson shows `'use cache'` with `cacheLife` once beside `revalidate`, and says for each piece of code which setting it needs. More about caching stays with Fetching Data.
  - With Cache Components, `export const revalidate` stops the build, and so does `new Date()` in a page made at the build. Without them, such a page keeps the time of the build.
  - A cookie read in the root layout marks every page ƒ, also the timetable. This became the second step of the problem.
  - `searchParams` marks the page ƒ. `useSearchParams` inside `Suspense` leaves it ○, with the fallback in the HTML.
  - A page for one person made at the build cannot happen by accident, because reading the cookie makes it a page for each visit. It is a question, not a mistake. The mistakes are an old page after a quiet night, a filter, a fallback around the whole page, and building every page.
  - The tests render the samples with the installed React DOM. React holds the first HTML back when nothing stands outside `Suspense`, so the test puts the page in a `<body>`, as a layout does.
- **Server and Client Components:** `src/test/render-server.ts` renders a sample as Server Components, gives the payload, and lets React read it back as the browser would. The visualization's test follows the whole way: server, payload, HTML, hydration, click.
  - The helper uses React's production build, because the development build also puts the props of Server Components into the payload, for debugging. That would make a test of what is sent useless.
  - The samples were also built in six small Next.js apps. The library that formats the text is in the browser's files only where a client file imports it. `window` while rendering, a handler in a Server Component and a context read in one each stop the build.
  - The lesson has three mistakes. The planned provider example is a stage of the implementation instead.
- **The Server-Client Boundary:** its samples were built in four small Next.js apps, and the HTML files and the browser's files were searched for the passport number and the key.
  - A type with fewer fields does not help: the passport number is in the page. This became the first mistake, because it is the likeliest one in TypeScript.
  - The key read in a Client Component is in the HTML, and in none of the browser's files.
  - A function or an instance of a class as a prop, and a client file that imports `server-only` code, each stop the build.
  - The page with filters hands over cards made on the server, and the lesson says that hidden cards are sent too.
  - A date needs a fixed time zone, or the server and the browser may write different times.
