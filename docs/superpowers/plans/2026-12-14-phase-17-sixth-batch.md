# Phase 17: Sixth Batch of Lessons

**Goal:** Continue the path Rendering and Performance with Bundles and Assets, Avoiding Unnecessary Re-renders and Memoization.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md.

**Method:** As in Phases 12 to 16. One lesson after another, with tests of every claim and a commit for each. Claims about timing are tested without `act`, as a browser runs React (D-70).

## Constraints

- Content only. No change to the application.
- Existing lessons, addresses, paths and saved progress stay as they are. The three lessons join Rendering and Performance in the order of the lesson map.
- No example or mistake is taught twice. Already taught: moving state down so that a chart beside it does not run (How React Renders), content made higher up is left alone (How React Renders), a provider that gets `children` (Context Provider), `memo` with a new `style` object (How React Renders), `memo` everywhere without measuring (Measuring Performance), `useMemo` for a measured slow calculation and not for an addition (Derived State), a component defined inside another (Keys and Identity), code splitting with `lazy` (Code Splitting).
- Never recommend memoization by default (CLAUDE.md 6.4). Memoization comes after measuring, and after the composition of Avoiding Unnecessary Re-renders.
- The React Compiler is not installed in this project, so it is mentioned as React’s automatic memoization and not taught here. Its lesson needs the compiler installed, which is a change to the application.
- Seven checks for each challenge. The starter passes at most three.

## Checked against React 19.3.1 and Next.js 16.5.1 before writing

- When a component’s state changes, content it received as `children`, or as any other prop holding JSX, does not run.
- A `memo` component that receives JSX as `children` runs at every render of its parent: the element is new each time.
- A `memo` component that gets an inline function runs every time. With a function from `useCallback`, it is skipped.
- A `memo` component still runs when a context it reads changes.
- `useMemo` returns the same object while its dependencies are equal.
- React DOM moves `<title>`, `<meta>` and `<link rel="stylesheet" precedence>` into `<head>`. `preload`, `preconnect`, `prefetchDNS` and `preinit` from `react-dom` add the matching tags to `<head>`.
- `next/image` is lazy by default; `sizes` gives a `srcset` of widths; `preload` removes lazy loading and adds a preload link; `priority` is deprecated since Next.js 16. `next/font` downloads fonts at build time, so the browser sends no request to Google. `next analyze` (16.1 and later) shows what each bundle contains. From the bundled Next.js documentation.

## The lessons

| Lesson | Format | The problem | What the visualization shows | The challenge |
| --- | --- | --- | --- | --- |
| Avoiding Unnecessary Re-renders | Full, advanced | An orders workspace whose table of 500 rows runs while a side panel is dragged, and every row runs when one is opened | A drag runs the panel only; opening an order runs its row only | Make a workspace smooth without `memo`: resizing runs no row, opening one order runs only that one |
| Memoization | Full, advanced | An inbox where selecting a message runs all 1,000 rows, because the list must know which one is selected | `memo` compares each prop: two rows run, the others are skipped | Memoize an inbox: selecting runs two rows, typing a reply runs none, and the buttons still act on the latest messages |
| Bundles and Assets | Short, intermediate | A shop page that is slow to open on a phone: a full-size photo, a whole library for one function, a font from another site and a chat widget loaded first | (none) | (none: the lesson ends at Proficient) |

Rows are counted in the challenges without changing the learner’s code: each order or message reads its fields through getters that count, so a check knows which rows ran.

## Tasks

- [x] **1. Avoiding Unnecessary Re-renders**
- [x] **2. Memoization**
- [x] **3. Bundles and Assets**
- [x] **4. Finish.** The path, every new screen looked at in both themes and at phone width, `npm run check`, documents.
