# Phase 18: Seventh Batch of Lessons

**Goal:** Complete the path Rendering and Performance with The React Compiler, Efficient Context, List Virtualization and Web Workers.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md.

**Method:** As in Phases 12 to 17. One lesson after another, with tests of every claim and a commit for each. Each wrong challenge solution stands alone, because a browser test loads it into the sandbox.

## Constraints

- Content only, with one approved exception: `babel-plugin-react-compiler` 1.0.0 and `@babel/core` 7 become dev dependencies, used only by the tests of The React Compiler to compile its samples. The app’s own build does not use the compiler (product owner, 2026-12-14).
- Existing lessons, addresses, paths and saved progress stay as they are. The four lessons join Rendering and Performance in the order of the lesson map, which completes the path.
- No example or mistake is taught twice. Already taught: a provider that gets `children` (Context Provider), `memo` does not stop a context change (Memoization), state moved into a small component and slow parts passed in (Avoiding Unnecessary Re-renders), `useMemo`, `useCallback` and stale closures (Memoization), `lazy` and code splitting (Code Splitting).
- Teach the concept with React first. Virtualization libraries and worker helpers appear as examples, never as a requirement. The playground can only use React.
- The React Compiler: it memoizes automatically, and does not fix slow calculations, state kept in the wrong place or long lists (CLAUDE.md 6.6).
- Seven checks for each challenge. The starter passes at most three.

## The lessons

| Lesson | Format | The problem | The visualization | The challenge |
| --- | --- | --- | --- | --- |
| The React Compiler | Short, advanced | A team with hand-written `memo` everywhere asks what the compiler changes | (none) | (none: ends at Proficient) |
| Efficient Context | Full, advanced | One context for the whole shop: adding to the basket runs every component that reads the theme or the user | Splitting the value: a change runs only the readers of that part | Split a context so that each change runs only its readers |
| List Virtualization | Full, advanced | A log of 10,000 lines makes the page slow to open and to scroll | Scrolling moves a window: rows enter and leave, the rest is never made | Build a windowed list: few rows on the page, the right ones at each position, accessible |
| Web Workers | Short, expert | A slow calculation freezes typing | (none) | (none: ends at Proficient) |

## Tasks

- [x] **1. The React Compiler**
- [x] **2. Efficient Context**
- [x] **3. List Virtualization**
- [x] **4. Web Workers**
- [x] **5. Finish.** The path, every new screen looked at in both themes and at phone width, `npm run check`, documents.
