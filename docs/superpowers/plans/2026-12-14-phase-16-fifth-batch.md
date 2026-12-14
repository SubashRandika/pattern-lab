# Phase 16: Fifth Batch of Lessons

**Goal:** Begin the path Rendering and Performance with Keys and Identity, Measuring Performance and Code Splitting.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md.

**Method:** As in Phases 12 to 15. One lesson after another, with tests of every claim and a commit for each.

## Constraints

- Content only. No change to the application.
- Existing lessons, addresses, paths and saved progress stay as they are. Rendering and Performance is a new path, published with its four finished lessons (as in D-65 and D-67).
- No example or mistake is taught twice. How React Renders already shows `<Profiler>` in code, a `key` that resets a form by accident, and `memo` used without measuring. Conditional Rendering gives two fields their own keys. Effects starts again for another person with a `key`. Derived State uses `useMemo` for something measured to be slow.
- Seven checks for each challenge. The starter passes at most three.

## Checked against React 19.3.1 and Next.js 16.5.1 before writing

- `lazy` calls its loader when the component first renders, not when `lazy` is called, and only once.
- With no `<Suspense>` above a lazy component that is still loading, nothing on the page is shown. **Corrected while writing:** this is true of the first render only. After a click, React keeps the page as it was until the code arrives (D-70).
- A `lazy` component created inside a component is new at each render: it loads again and loses its state. **Corrected while writing:** in React 19 it keeps its state, because React reuses a lazy component that resolves to the same function. It makes React wait again (D-70).
- With the index as the key, removing the first row moves what was typed in it to the next row.
- React DOM adds the tracks “Scheduler ⚛” and “Components ⚛” to the browser’s performance panel in its development and profiling builds, and not in its production build. `next build --profile` turns on profiling in production.
- Next.js splits code by route already; `next/dynamic` combines `lazy` and `<Suspense>`.

## The lessons

| Lesson | Format | The problem | What the visualization shows | The challenge |
| --- | --- | --- | --- | --- |
| Keys and Identity | Full | A guest list where notes move to the wrong guest, and a “fix” that loses the focus at every letter | Rows matched by key when one is removed and the order changes | A ranking board whose notes and editor belong to the right item |
| Measuring Performance | Short | A slow search that someone tried to fix with `memo` everywhere, without effect | (none) | (none: the lesson ends at Proficient) |
| Code Splitting | Full | A notes app that downloads a large PDF exporter that few people use | A click, the fallback, the code arriving, and no second load | A report page whose chart loads when wanted, and early when likely |

## Tasks

- [x] **1. Keys and Identity**
- [x] **2. Measuring Performance**
- [x] **3. Code Splitting**
- [x] **4. Finish.** The path, every new screen looked at in both themes and at phone width, `npm run check`, documents.
