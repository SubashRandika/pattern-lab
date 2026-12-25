# Adding a Lesson or a Guide

A lesson is content. You add files under `src/content/`, and every screen picks it up: the library, the lesson pages, Challenge Arena, Mastery Tracker and Lab Overview. Nothing outside that folder changes.

The quickest way to learn the format is to read an existing lesson, such as `src/content/lessons/render-props/`.

## 1. Describe it

Add the lesson to `src/content/topics.ts`: its title, summary, category, difficulty, objectives, and a picture made of shapes. Planned lessons and their categories are in [CURRICULUM.md](CURRICULUM.md).

`sections` lists what the lesson has. All nine make a **full lesson**. A **short lesson** needs `discover`, `concept`, `implementation`, `mistakes` and `assessment`, and may have any of the others. Leave the parts it does not have out of `lesson.ts`. The build stops when the list and the lesson differ. Without a challenge, the lesson ends at Proficient.

## 2. Write it

Create `src/content/lessons/<id>/`:

| File | What it holds |
| --- | --- |
| `lesson.ts` | The recap, the text of each section, the questions and the challenge |
| `scene.ts` | The visualization: parts, lines and steps |
| `samples/` | Every piece of code the lesson shows, as real files |
| `samples/challenge/` | `starter/`, `solution/`, `wrong/` and the checks in `spec.tsx` |

The exact format, with comments, is `src/content/schema.ts`.

- **Cast.** Give each part of the pattern a shape in `cast`. A part's name in backticks then gets its shape wherever it appears. A lesson has at most six.
- **Recap.** It has to fit on one screen, 1280 by 760. Keep its code under 25 lines. A browser test checks this.
- **Text.** Only `code` in backticks and `**bold**` are allowed. Bold words may contain code. The summary and the objectives in `topics.ts`, and the titles of mistakes, are plain text: backticks show as they are.
- **Right answers.** List the right option first. The app shuffles them.

## 3. Publish it

Add the lesson to `src/content/lessons/index.ts`, in the same order as in `topics.ts`. To put it in a learning path, add its id in `src/content/paths.ts`.

Adding a lesson to a path means that learners who had completed the path have one more to do.

## 4. Prove it

Copy these tests from an existing lesson and adapt them. A short lesson needs only those for the parts it has:

| Test | What it proves |
| --- | --- |
| `scene.test.tsx` | React really runs what each step of the visualization says it runs |
| `samples.test.tsx` | The samples work, and the mistakes really go wrong |
| `challenge.test.tsx` | The solution passes, the starter does not, and each wrong solution fails for its own reason |

Forms work in the playground and in challenges, but nothing is ever sent (D-66).

Each file in `samples/challenge/wrong/` must stand alone, with no import of another sample: a browser test loads every one of them into the sandbox, which finds files by name only.

In a check, look for text with `screen` or `shown`, and never in `document.body.textContent`. In a real browser the body also holds the scripts of the sandbox, so a check can fail there and pass in our tests.

When a check renders or clicks something that makes a component wait for a promise, do it inside an awaited `act` from React: `await act(async () => { render(<Page />) })`. The `render` of the check tools runs in a synchronous `act`, and there React never shows what arrives. Suspense has an example.

An action that still waits when a test or a check ends holds back the actions of every later one, because React ties pending async actions together. Let each test, and each check, answer everything it started. Actions has an example.

To count the renders of a class component, such as an error boundary, `logRuns` logs it under its name, each time React calls its `render`.

What React does between tasks, such as dropping a transition for a newer key, cannot be seen inside `act`, which finishes every render first. Render with `createRoot` in a root of your own, with `IS_REACT_ACT_ENVIRONMENT` set to `false`, and set it back after. Make each slow item take longer than React’s 5 ms slice, so that React yields after each one and the test sees the same thing every time. Transitions has an example, for tests, a visualization and a challenge. Checks of this kind take about a second each: give their test file a longer limit.

A promise that fails while nothing reads it is an unhandled rejection, and Vitest fails the whole run for it, even when every test passes. Read every promise you make. A timer in a parent that makes promises behind an error boundary leaves them unread: start it in the part that reads them, as Recovering from Failure does. When a test makes a promise that will fail, give it a `.catch` of its own. A test that expects an unhandled rejection swaps Vitest’s `unhandledRejection` listeners for its own while it runs, and one that expects an uncaught error from an action listens for `error` on the window and prevents it; Recovering from Failure and Optimistic Updates have examples.

jsdom has no View Transition API, and without one React starts no view transitions and calls none of the `ViewTransition` callbacks. View Transitions has a stand-in, `view-transition-api.ts`, that runs React’s update and records what React named; React also reads `document.fonts` and element animations, which it gives. What only a browser shows, such as an animation or reduced motion, needs a browser test, as `e2e/view-transitions.spec.ts` does.

jsdom has no `showModal` for a `<dialog>`, and never matches `:modal`. Keyboard and Focus has a stand-in for `showModal` and `close` in the checks of its challenge, used only where the browser has none, and its tests import it from there. Escape needs care in a real browser too: a browser closes a dialog only for a real key, never for one sent by user-event. `pressEscape`, in the same file, sends the key and then does what the browser would. A check that tests that something closes must first require it to be open.

React resets a form after its `action`, and user-event does not notice: it types after the text that was there before. Use `user.clear` before you type in the same field again. jsdom also puts a radio with a fixed `defaultChecked` back when another one is chosen after a reset, which a browser does not do. Form Actions has examples, and a browser test of what the reset leaves.

A check that fails stops at once, and an action it started then waits for ever and holds back every later check. Answer everything in a `finally`, as the checks of Form Actions do.

The sandbox has no storage: `localStorage`, `sessionStorage`, `indexedDB` and `history.replaceState` throw a `SecurityError`. A lesson that saves something takes its storage as a parameter, as Persisting State does, and a browser test checks the real one.

A sample may use a library that is a dev dependency, such as TanStack Query or Zustand (D-94). Our tests run it. The playground and the challenges cannot, so keep it to a stage of the implementation.

`act` shows new state only when it ends. To see something that repeats, such as a request after each render, wait in several short `act` calls and not in one long one. React also writes some warnings only once for each page, such as the one about a new `getSnapshot` result, so the test that expects it must come first in its file.

In a browser test that replaces the playground’s code, wait for something that only the new code shows. The old preview stays until the new code has run. A pattern’s picture draws a shape with `cut` in the colour of the background: use it on another shape, never alone.

`Activity` behaves differently inside `act`, which renders hidden parts at once: render as a browser does, as for transitions. Testing Library gives a part that is not displayed no accessible name, so find hidden parts by an attribute, not by role and name.

`useOptimistic` takes its type from the real state. When the reducer adds a field, such as `saving`, name the types: `useOptimistic<Shown[], Change>(chores, withChange)`.

A second `render` in a check adds a page beside the first, and does not take the first away. To test what happens when a component goes, render a page of the check's own with a button that removes it and brings it back, as the checks of State Machines do.

A wrong solution can fail a check that is not its own through a path they share: a field that forgets its answer on Back also forgets it after Change. Run every wrong solution against every check before you choose it.

To see the text of a page after each render, including those between tasks, Composing State Management has `renderLive`: it renders without `act` and records every change.

A challenge's preview renders `App` from `app.tsx`. Export the starter's page under that name, and render it in `challenge.test.tsx`, as Portals does: a wrong name shows only an error in the preview.

React warns about a `forwardRef` whose function takes one parameter when `forwardRef` is called, which happens when the sample is imported. Import such a sample inside its test, after the spy, as Refs as Props does.

A check that needs a browser API that jsdom lacks, or that the sandbox refuses, puts a stand-in in place for that check, and puts the real one back in `finally`. In Edge, `navigator.share` and `navigator.clipboard` live on `Navigator.prototype`: to take one away, delete it there too. Browser APIs has examples, for `IntersectionObserver` as well.

A portal's elements are in the body, where `screen` finds them, and Testing Library's cleanup removes them with the page. A browser test that clicks into a portal in the preview finds it in the preview's frame.

In a browser test, `toHaveText` ignores repeated spaces, so a marker made of spaces cannot tell new code from old. Mark the new code with an attribute, such as `data-run`, and wait for it. A role name also matches part of a longer name: “Room 102” finds “More for room 102” too, unless the query says `exact: true`.

A sample that is itself a test is named `*.test.tsx` when it must pass: it then runs with our tests. Name one that shows a mistake `mistake-…-wrong.tsx`, without `.test`. `describeSample`, in `src/test/describe-sample.ts`, runs either kind and says of each test in it whether it must pass or fail. Mock a module in its `load` to give the sample a broken component. Show too that the same sample passes with the real one: a mistake in the mock also makes a test fail. A sample that hangs goes last in its file, with a short `testTimeout`.

A sample that is a Playwright test is named `*.spec.ts`. The test of the lesson in `e2e` starts it with `runSamples` from `e2e/sample-helpers.ts`, against a page that it serves itself: once a right one, and once for each fault that the lesson names. `e2e/visual-and-accessibility-testing.spec.ts` shows how. A sample that needs a server that runs is named `*.contract.ts`, so that it does not start by itself. Run it with `describeSample`, first against a right server: with a wrong address it would fail too, and look as if it had found the fault.

In a test with MSW 3, set `onUnhandledFrame: 'error'`. The older name `onUnhandledRequest` is ignored, and the request goes out to the network, or to a server that runs on your computer.

To test a sample made of Server Components, use `renderServer` in `src/test/render-server.ts`. Name the parts whose file starts with `'use client'`; they are left for the browser. It gives the `payload`, which is what the visitor receives, the `errors`, and `page()`, the tree to render or hydrate. Name the Server Functions of the sample in the third argument, and they run when the page calls them. The `cache` that `react` gives in a test remembers nothing: use `serverCache` from the same file with `vi.mock`. It does not read `'use client'` from the files, and it does not run Next.js: check what a build does in a small app outside this project. When a sample is rendered to a stream and nothing stands outside its `Suspense`, React holds the first HTML back; put the page in a `<body>`, as a layout does.

A challenge has seven checks, and its starter passes at most three: the browser tests expect both. A page in the playground or in a challenge has no `<main>` of its own, because the app around the preview has one.

jsdom has no layout: every width is 0, and nothing is painted. Give the elements widths of your own in the test, and check in a browser test what is painted, by looking at the page in each `requestAnimationFrame`. Layout and Insertion Effects has both. When a browser test replaces a file of the playground that shows only after a click, repeat the click until the new code answers, because the old preview takes clicks until then.

The words of a visualization step have a fixed height: about seven lines of title, caption and code that ran together at 1280 pixels. One line more moves the step buttons. Look at every step before you publish.

React does not let an Effect Event run while rendering, and throws. To test an error that a bus or `EventTarget` reports, listen for `error` on the window and call `preventDefault`, or Vitest fails the whole run. Observer and Pub/Sub has an example.

The path of a sample may not have brackets. For a route group such as `(desk)`, call the folder `desk`, and write the real path in a comment on the first line. The code view shows only the name of a file, so two samples on one page need different names: axe reports two regions with the same label. Long paths in a table make it scroll on a phone.

The playground takes `.ts` and `.tsx` files only. Put the CSS of a lesson into a file of text, `styles.ts`, and render it in a `<style>`, as Component Variants does. Say in the lesson that a real app uses a `.css` file.

jsdom follows CSS tokens, `light-dark()` and `color-scheme`, so a check can read the colour of an element. It always counts as a light system: on a light computer, a check of the system's choice would pass a wrong solution. Test that choice in a browser test, as Tokens and Theming does.

The heads of a table are plain text: a backtick shows as it is, and a head may not be empty.

To test how a package behaves in an app, build a small one in `node_modules/.cache`, and remove it after the test, as Component Library Architecture does. TypeScript takes two packages with the same name and version for one, so give each its own version. A sample is a `.ts` or `.tsx` file, so show a `package.json` as `package-json.ts`.

Long names of code do not wrap in a table. At 360 pixels, a table of two columns has room for about 17 letters of code in one column and 13 in the other. With more, it scrolls sideways, and the browser tests do not look at every table. Use a shorter wording, or a list. Reading Old React Code and Class Components have both.

TypeScript does not miss a required prop that a function component has in its `defaultProps`, although React 19 ignores them. So types that pass do not show that an old sample works: render it in a test.

Keep the hints of a playground short. When they do not fit into a window of 1280 by 760, their panel scrolls. The keyboard can reach it since Phase 42, but a hint that nobody has to scroll to is read more often.

The code view shows only the name of a file. When several samples are called `index.ts` or `package-json.ts`, write the path in a comment on the first line, and count the marked lines after that.

A test that starts npm takes the `npm_*` variables out of the environment, or the inner npm works in the wrong folder. Set `npm_config_offline` and a registry address where nobody answers, so that an invented name is never asked for on the public registry. Monorepos and Packages has an example.

Playwright adds `Access-Control-Allow-Origin` to every answer that `route.fulfill` gives. To test a server that does not allow the page, start a real one. In a unit test, `act` throws an error that a second root reports, although the page itself would go on: look at such errors in a browser test. Micro-Frontends has both.

The documentation of the installed Next.js is in `node_modules/next/dist/docs`, and can be read without a network.

Then run `npm run check`. The build stops and lists the problems if the content is incomplete, for example when a file is missing or a question has two right answers. The browser tests take every published lesson from start to Mastered.

## Adding a comparison guide

Create `src/content/guides/<id>/` with `guide.ts`, `samples/` and `samples.test.tsx`, and add it to `src/content/guides/index.ts`. The example to follow is `compound-or-configuration`. Its id must differ from every lesson's.

`decide` holds the questions. Each answer leads to another question (`to`) or to a choice (`choose`). The build checks that every question can be reached, that no answers go round in circles, and that each approach is the choice somewhere.

Give an approach its `lesson` once that lesson is published. The lesson then links to the guide by itself. The guide also appears in the library under the category of each of these lessons, so `e2e/guide.spec.ts` needs a category without a guide.

For a claim about speed, measure the time in a production build, not only which components run. With the React Compiler, 300 rows that run can cost almost nothing (D-111).

## Before you publish

Go through the [definition of done](CURRICULUM.md#5-definition-of-done-for-a-lesson).
