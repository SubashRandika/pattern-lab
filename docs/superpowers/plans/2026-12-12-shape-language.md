# Shape Language Implementation Plan

> **For agentic workers:** use superpowers:executing-plans to work through this plan task by task.

**Goal:** Give every named part of a lesson one shape and colour in text, diagram and code, and rebuild every screen in that style.

**Architecture:** A lesson's `cast` maps each shape to the names it stands for. The shape is the part's identity: scene nodes, inline text and highlighted code all carry `data-shape`, and CSS `:has()` links them without any script. Code is annotated during the build.

**Tech stack:** Next.js 16, React 19, Tailwind 4, Radix UI, Motion, Shiki (build only), CodeMirror, Vitest, Playwright (Edge).

**Spec:** [2026-12-12-shape-language-design.md](../specs/2026-12-12-shape-language-design.md)

**Method:** In this session, without subagents. No commits: the product owner has not asked for any.

## Global constraints

- Dark is the default theme. Colours are the values in the spec's "Look" table.
- Nunito for text, Gabarito for headings, JetBrains Mono for code only.
- Shape colours appear only in shapes, the logo and the editor's markers.
- No feature, address or saved-data format changes.
- At most 200 KB of gzipped script per page.
- Folder rules in `eslint.config.mjs` stay as they are.

## Review focus

| Input or condition | Expected | Test |
| --- | --- | --- |
| A cast name inside a longer identifier, a string or a comment (`TabsState`, `'Tab and Panel…'`) | Not marked | `annotate.test.ts` |
| A function that React calls while its status is only "active" (`limitReducer`) | Drawn as running | `frame.test.ts` |
| A diagram part with no shape | Plain labelled box, still selectable | `scene-player.test.tsx` |
| Returning learner whose latest lesson is not the first | Overview shows that lesson's sentence | `journeys.spec.ts` |
| Code panel hidden, narrow window, or long code | No sideways page scroll; diagram stays usable | `screens.spec.ts` |

## Task 1: Look and shell

**Files:** `package.json`, `src/app/{layout.tsx,globals.css,icon.svg}`, `src/components/ui/{display,button,input,overlays,logo,lesson-nav}.tsx`, `src/components/ui/level.tsx` (replaces `level-badge.tsx`), `src/components/shell/*`

**Produces:** `Region` (replaces `Card`), `Status` (replaces `Badge`), `Level`, `Pips({ done, total })`, `Page` (padded container), `main` without padding.

- [x] Replace Space Grotesk with `@fontsource-variable/gabarito` 5.3.1
- [x] Replace the tokens; remove violet, glow and grid
- [x] Rebuild the shared components and the top bar (menu below 1024 px)
- [x] Update `ui.test.tsx`; run `npm run typecheck` and `npm test`

## Task 2: Shapes and cast

**Files:** create `src/lib/shapes.ts`, `src/components/ui/shape.tsx`, `src/components/ui/pattern-figure.tsx`, `src/content/annotate.ts` and its test; modify `schema.ts`, `validate.ts`, `topics.ts`, the three `lesson.ts` and `scene.ts`, `inline.tsx`, `scene-schema.ts`

**Produces:**

```ts
export const shapes = ['square', 'circle', 'triangle', 'bar', 'ring', 'frame'] as const
export type Shape = (typeof shapes)[number]
export type Cast = Partial<Record<Shape, string[]>>
export type FigureMark =
  | { shape: Shape; box: [x: number, y: number, w: number, h: number]; cut?: boolean }
  | { arrow: [x1: number, y1: number, x2: number, y2: number] }
export function shapeOf(cast: Cast, name: string): Shape | undefined
export function annotate(lines: CodeLine[], cast: Cast): CodeLine[]
// A code piece gains: shape?: Shape; declares?: true
```

- [x] Tests for `annotate`: marks `Tab` in `<Tab id>`; leaves `TabsState`, strings and comments; sets `declares` on `export function Tab(`
- [x] Validation tests: a name under two shapes; a node whose shape is not in the cast; a node whose label is not one of its shape's names
- [x] Add `cast`, `pitch` and `figure` to the three lessons, and backticks around names in captions

## Task 3: Editor panel

**Files:** `src/components/ui/code-block.tsx`, `src/engines/viz/code-pane.tsx`, `src/engines/playground/{editor,playground}.tsx`, create `src/engines/playground/decorations.ts`

**Produces:** `CodeBlock({ title, code, marks, crumb, fill })`, always with line numbers.

- [x] File tab, path, line numbers, shape beside a declaration, indent guides, marked lines (`mark`)
- [x] Keep the region name `Code: <file>`
- [x] Same look for CodeMirror; move Run and Reset into the tab row
- [x] Playground browser tests pass

## Task 4: Diagram

**Files:** `src/engines/viz/{layout,frame,scene-canvas,scene-player}.ts(x)` and tests, the `at` values in each scene

**Produces:** `sizeOf(node): { width: number; height: number }`; `frameAt` reports `rendering` for any node whose label is in `runs`, unless it is skipped.

- [x] Draw the six shapes and a plain box, with name and value inside
- [x] Filled: runs. Thick outline: takes part. Thin: idle. Dotted and the word "skipped": skipped
- [x] Keep arrows, dashes and their key
- [x] Three-column workspace; text, diagram and code stay visible at 1280 × 760
- [x] Overlap test in `scenes.test.ts` uses each part's own size

## Task 5: Screens

**Files:** pages in `src/app`, `src/features/**`

- [x] `LessonHead` (title, section menu) and `SectionLinks` replace the lesson layout and side list
- [x] Reading sections as rows: text on the left, sticky editor on the right
- [x] Overview, Library, introduction, Paths, Mastery, Settings, empty and error states, `/design-system`
- [x] Update browser tests without weakening what they check

## Task 6: Finish

- [x] New browser tests: pointing at a name marks it in text, diagram and code; everything is visible at 1280 × 760
- [x] `npm run check`
- [x] Look at every screen in both themes
- [x] Update DESIGN_SYSTEM, ARCHITECTURE, DECISIONS, PROGRESS, CURRICULUM. The mockup stays until the product owner agrees to delete it
