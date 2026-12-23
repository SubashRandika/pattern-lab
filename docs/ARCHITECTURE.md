# PatternLab: Architecture

Status: **approved 2026-12-11**, brought up to date for delivery on 2026-12-12. Reasons and rejected alternatives are in [DECISIONS.md](DECISIONS.md).

## 1. Overview

A statically generated Next.js app. There is no server code, so there is nothing to host beyond files. Four parts stay independent of each other:

```
content/  ──(validated data)──►  features/  ──►  app/ (routes)
                                   │
                  ┌────────────────┼────────────────┐
                  ▼                ▼                ▼
              viz engine       playground        progress
             (scene → SVG)   (code → sandbox)  (evidence → level)
```

- `content/` knows nothing about the UI.
- The three engines know nothing about specific lessons or each other.
- `features/` combines them.

ESLint enforces this: each folder may import only from folders before it in the order `lib`, `components`, `engines`, `content`, `features`, `app`. Lessons also may not import components.

## 2. Stack

Versions are the current npm releases, checked 2026-12-11.

| Concern | Choice | Version |
| --- | --- | --- |
| App | Next.js, React | 16.5.1, 19.3.1 |
| Language | TypeScript, strict | **6.0.3** (not 7, see D-02) |
| Styling | Tailwind CSS with CSS-variable tokens | 4.3.5 |
| Accessible primitives | Radix UI | 1.8.4 |
| Animation | Motion | 15.0.2 |
| Icons | Lucide | 1.90.0 |
| Static code blocks | Shiki, at build time | 4.6.1 |
| Editor | CodeMirror 6 | 6.x |
| In-browser compile | Sucrase, Acorn | 3.35.1, current |
| Resizable panels | react-resizable-panels | 4.27.2 |
| Storage | IndexedDB through `idb` | 8.0.4 |
| Content validation | Zod, build and test only | 4.6.7 |
| Tests | Vitest, React Testing Library, Playwright, axe, MSW (samples only) | 5.1.2, 16.3.3, 1.66.0, 4.14.1, 3.0.13 |

Runtime: Node 22.23.4 (installed), npm.

## 3. Structure and routes

```
src/
  app/                      routes only
  components/ui/            design system
  features/                 overview, library, explorer, lesson, assessment, challenge, paths, progress, mastery, settings
  engines/
    viz/                    scene model, player, SVG primitives
    playground/             editor, compiler, sandbox host
    progress/               evidence store, mastery rules, repository
  content/
    schema.ts, validate.ts  content contracts (Zod) and consistency checks
    index.ts                loads all content; a mistake stops the build
    lessons/<slug>/         lesson.ts, scene.ts, samples/*.tsx, challenge/, *.test.tsx
    guides/<slug>/          guide.ts, samples/*.tsx, samples.test.tsx
sandbox/                    source of the pages that run learner code, built to public/sandbox.html and public/challenge.html
docs/
```

| Route | Screen |
| --- | --- |
| `/` | Lab Overview |
| `/library` | Pattern Library; filters kept in the URL |
| `/patterns/[slug]` | About the lesson: objectives, prerequisites, start or continue |
| `/patterns/[slug]/[section]` | Pattern Explorer; a menu lists the sections this lesson has |
| `/patterns/[slug]/recap` | The lesson on one screen. Revision reminders open it |
| `/guides/[slug]` | A comparison guide |
| `/challenges` | Challenge Arena: every challenge and assessment, with results |
| `/paths`, `/paths/[slug]` | Learning Paths |
| `/mastery` | Mastery Tracker |
| `/settings` | Settings |

Content pages are Server Components. Client components are limited to interactive islands.

## 4. Content model

```ts
type Lesson = {
  id: string; slug: string; title: string; summary: string
  aliases: string[]                       // other names that should find this lesson
  category: CategoryId
  classification: Classification          // one of nine, see CLAUDE.md section 6.2
  secondary: Classification[]             // at most two more
  standing: 'recommended' | 'situational' | 'legacy'
  source: { from: 'react' | 'react-dom' | 'next' | 'library'; since?: string }
  reviewed: string                        // the day of the last accuracy check
  sections: SectionId[]                   // all nine make a full lesson; see D-61
  recap: { idea: string; sample: SampleRef; use: string[]; avoid: string[]; remember: string[] }
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert'
  minutes: number
  prerequisites: string[]; objectives: string[]; related: string[]
  pitch: string                           // the idea in a sentence or two, shown on Lab Overview
  figure: FigureMark[]                    // the pattern's picture, as positioned shapes
  cast: Partial<Record<Shape, string[]>>  // the parts, and every name each goes by
  discover: Block[]; concept: Block[]
  scene?: Scene                           // a short lesson may leave out the parts with a question mark
  implementation: { stage: Stage; title: string; sample: SampleRef; notes: Note[] }[]
  playground?: { files: SampleRef[]; entry: string; tryThis: string[] }
  applications?: Application[]
  mistakes: { wrong: SampleRef; right: SampleRef; why: string; kind: MistakeKind }[]
  assessment: Question[]
  challenge?: Challenge
  references: { title: string; url: string }[]
}

type Block =
  | { type: 'prose' | 'callout'; text: string }
  | { type: 'heading' | 'list' | 'table' | 'code' | 'compare'; /* … */ }
  | { type: 'evolution'; steps: Step[] }  // code that changes as requests arrive

type Question = { id: string; prompt: string; objective: number } & (
  | { kind: 'single' | 'identify' | 'scenario'; options: Option[] }   // each option explains itself
  | { kind: 'boolean'; answer: boolean; because: string }
  | { kind: 'predict'; sample: SampleRef; options: Option[] }
  | { kind: 'spot-bug'; sample: SampleRef; line: number; because: string })

type Challenge = {
  brief: string; instructions: string[]; hints: string[]
  starter: SampleRef[]; solution: SampleRef[]; spec: SampleRef; explanation: Block[]
}
```

The current contract is `src/content/schema.ts`. A lesson lives in `src/content/lessons/<id>/`: `lesson.ts` for the text, `scene.ts` for the visualization, `samples/` for code, and tests beside them. Lesson text may use `code` in backticks and **bold**, and nothing else. A name from the cast in backticks gets its shape. Code is coloured by Shiki during the build, and `annotate.ts` then marks the cast's names in it.

A challenge's `spec.tsx` exports a list of checks (`src/content/challenge.ts`). Its tests prove that the solution passes, the starter fails, and typical wrong solutions fail for the right reason.

`SampleRef` points to a real `.tsx` file, so samples are type-checked and tested. Planned lessons are listed in [CURRICULUM.md](CURRICULUM.md) and are not in the app.

A comparison guide has its own contract, `guideSchema`: approaches, differences, questions that lead to a choice, and a recommendation. Guides record no progress.

To write a lesson or a guide, follow [ADDING_A_LESSON.md](ADDING_A_LESSON.md).

## 5. Code Playground

### How it works

```
 editor ──► Sucrase (TSX → JS) ──► Acorn (add loop guards) ──► private message port
                                                                     │
 ┌── <iframe sandbox="allow-scripts"> ── opaque origin ──────────────▼──┐
 │  CSP: default-src 'none'; scripts inline only; no network            │
 │  React (development build) + module loader + Testing Library         │
 └───────── rendered result · console · errors · check results ─────────┘
```

Everything loads on demand from our own files, never from another site. The whole page is one generated `sandbox.html`.

### What was tested

A throwaway prototype in Chromium 159:

| Attempt by learner code | Result |
| --- | --- |
| Read the app's page or storage | Blocked |
| Use its own localStorage, IndexedDB, cookies | Blocked |
| `fetch`, WebSocket, loading an image URL | Blocked |
| Open a window, redirect the app | Blocked |
| Navigate its own frame to another site | Blocked by the app's `frame-src 'self'` |
| Multi-file TSX with generics and context | Rendered; compiled in about 15 ms |
| Testing Library check, correct and incorrect | Passed and failed as expected |
| Infinite loop **with** guard | Stopped after 1 s with a clear error |
| Infinite loop **without** guard | App stayed responsive, but **a new sandbox could not start** |

### Built in Phase 6

| File | Job |
| --- | --- |
| `src/engines/playground/compile.ts` | Sucrase strips types and JSX; Acorn adds a loop guard to every loop. Line numbers do not change. |
| `sandbox/runtime.ts` | Runs inside the iframe: loads files, renders the component, reports console output and errors |
| `scripts/build-sandbox.mjs` | Builds `public/sandbox.html` before `dev` and `build` |
| `src/engines/playground/sandbox-host.ts` | Creates the iframe, connects a private channel, and watches for code that stops responding |
| `src/engines/playground/editor.tsx` | CodeMirror in the app's colours |
| `src/engines/playground/playground.tsx` | The screen: files, editor, preview, console, Run, Reset and drafts |

Every row of the table above is an automated test in `e2e/sandbox.spec.ts`, run in Edge. Firefox and WebKit could not run on the development PC (D-16), so `CROSS_BROWSER=1` adds them where they are allowed.

**Measured:** the sandbox page is 176 KB gzipped. The playground code is 271 KB gzipped, over the 250 KB target (D-53).

### Protection in layers

| Layer | Where | Stops |
| --- | --- | --- |
| `sandbox="allow-scripts allow-forms"` on the iframe | `sandbox-host.ts` | Reading the app, its storage and its cookies |
| Policy inside the page | `build-sandbox.mjs` | Any network use, and sending a form |
| `frame-src` of the app | `next.config.ts` | Taking the preview to another site, also with a form |
| `sandbox` and `frame-ancestors` headers | `next.config.ts` | Other sites using the page, or opening it without isolation |
| The page refuses to connect unless its origin is opaque | `sandbox/runtime.ts` | The same, on a host that does not send our headers |
| Every message is checked | `protocol.ts` | Breaking the app with messages in the wrong form |

A host other than `next start` must send the headers in `next.config.ts` itself.

### Consequences

- **Loop guards are required.** Every loop is instrumented before running.
- **A watchdog** covers what guards cannot, such as a loop inside `eval`. After 5 s without a heartbeat it starts a fresh preview and pauses automatic running. In Chromium a new preview cannot start while the old one is stuck, so after a second silence it asks the learner to reload. The draft is already saved, and running stays paused after the reload.
- **Not tested in Firefox or Safari.** Windows Smart App Control blocks both test browsers on the development PC. In those browsers the sandbox shares the page's process, so code that hangs freezes the tab; the loop guard is the only protection.
- **Results can be forged** by learner code, because checks share its frame. This only lets learners cheat themselves, so we accept it. A future multi-user version must re-run checks on a server.
- **No type checking.** Sucrase strips types. Syntax and runtime errors are reported with line numbers.

### Challenge checks

A challenge's `spec` uses Testing Library to act like a user and inspect the result. It runs in two places: in the sandbox for learners, and in our own test suite, where the solution must pass and the starter must fail.

| File | Job |
| --- | --- |
| `src/lib/checks.ts` | What a check is, and what it may use |
| `sandbox/run-checks.ts` | Runs checks. Shared by the sandbox and our tests. Stops a check after 5 s. |
| `sandbox/checks.ts` | Adds checking to the sandbox page: `public/challenge.html`, 239 KB gzipped |
| `src/engines/playground/checker.ts` | Compiles the code, opens a hidden sandbox, and returns the results, an error, or that the code is stuck |
| `src/features/challenge/` | The editor with checks, the report, the hints, the solution and Challenge Arena |

`e2e/challenge.spec.ts` runs the starter, the solution and every typical wrong solution in a real browser as well. This matters: a focus rule that only real browsers have once made a correct solution fail.

## 6. Visualization engine

A visualization is data: nodes, edges and steps. The contract is `src/engines/viz/scene-schema.ts`, and the examples are `src/content/lessons/*/scene.ts`.

| File in `src/engines/viz/` | Job |
| --- | --- |
| `frame.ts` | Works out everything on screen at one step. It depends only on the step, so jumping, resetting and reduced motion need no special cases. |
| `player.ts` | Playback rules: play, pause, next, previous, jump, replay, reset, speed, and when every step has been seen |
| `layout.ts` | Sizes and places each shape, and draws the lines between them |
| `scene-canvas.tsx` | The SVG diagram, animated with Motion |
| `code-pane.tsx` | Source code with the current step's lines marked |
| `scene-player.tsx` | Puts them together as three parts of a workspace: words, diagram and code. Loaded on demand. |

### Adding a visualization

1. Write the example as a real component in `src/content/lessons/<id>/samples/`.
2. Describe it in `src/content/lessons/<id>/scene.ts`. Give each node a `shape` from the lesson's `cast`, or none for a plain box.
3. Add `scene.test.tsx`, which runs the example and compares it with each step's `runs`. `src/test/run-log.ts` records what React runs without changing the example.

No engine file changes. The build rejects a scene that mentions a missing node, edge, file or line. A test rejects one whose boxes overlap or whose lines cross a box.

### Accessibility

Each step's caption is announced, and the whole sequence is available as text. Parts of the diagram are buttons. Status has a word and line style as well as a colour. Reduced motion shows each step as a still picture. On narrow screens the diagram scrolls inside its own box and follows the action.

## 7. Progress and persistence

Store facts, calculate everything else:

```ts
type Evidence = { id: string; v: 1; at: string; localDay: string; lessonId: string } & (
  | { type: 'section-opened' | 'section-completed'; section: SectionId }
  | { type: 'assessment-submitted'; score: number; wrong: string[] }
  | { type: 'challenge-run'; passed: number; total: number; assisted: boolean }
  | { type: 'challenge-started' | 'solution-revealed' })
```

| File in `src/engines/progress/` | Job |
| --- | --- |
| `rules.ts` | Every threshold: sections, score, tries and revision days |
| `level.ts` | What each level needs, the level reached, and what is left for the next one |
| `study.ts` | Study days, streaks, missed questions and revision dates |
| `summary.ts` | Completed sections, best score, challenge results |
| `transfer.ts` | Writes and reads the export file |
| `store.ts`, `repository.ts` | Records and merges evidence, and saves it |
| `pending.ts` | Keeps each record safe until the database has it |

Achievements and weak areas need to know the lessons, so they are in `src/features/progress/`.

- A lesson's `sections` decide what its levels need. `topLevel` in `level.ts` gives the highest one: Mastered with a challenge, otherwise Proficient.
- Mastery, streaks, achievements, weak areas and revision dates are **pure functions of the evidence list**. Changing a threshold needs no data migration, and the rules are easy to test.
- **IndexedDB** holds evidence and code drafts. **Local Storage** holds small values: theme, name, whether the code panel is shown, open hints, unfinished assessments and the last section opened in each lesson (`src/lib/local-setting.ts`).
- UI reads progress through `useSyncExternalStore`; there is no state library and no progress provider.
- **Future sync:** the store sits behind a `ProgressRepository` interface. Records are append-only with unique ids, so merging two devices is a union.
- **Export and import:** the file is a list of records. Import checks each one like stored data and merges by id, so nothing is replaced or doubled. Open tabs tell each other when something is saved, and records that fail to save are tried again. After the first real study the app also asks the browser to keep its storage.
- **Bad data:** each record is validated on read. Invalid ones are set aside and counted in Settings. If storage is unavailable the app runs in memory and says so.

## 8. Design

See [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md). Colours, type and layout are described there, and D-32 explains the choice.

## 9. Performance budgets

Targets, measured from Phase 2 onwards:

| Item | Target | Evidence |
| --- | --- | --- |
| Reading and dashboard pages, initial JS | 200 KB gzip or less | 157 to 191 measured for delivery; checked by `npm run check:size` |
| Playground, loaded on demand | 250 KB gzip or less | 271 measured: editor, compiler and panels (D-53) |
| Sandbox page, loaded on demand | 200 KB gzip or less | 185 measured |

Measured in Phase 9 with a processor four times slower and a slow 4G connection:

| Screen | Largest text or picture painted | Layout shift |
| --- | --- | --- |
| Lab Overview | 2.5 s (3.4 s before) | 0.001 |
| Visualize | 1.5 s (4.2 s before) | 0.008 (0.083 before) |
| Other screens | 0.7 to 1.6 s | 0.03 or less |
| Playground ready to use | 6.7 s (7.7 s before) | 0 |

## 10. Risks

| Risk | Likelihood | Impact | Response |
| --- | --- | --- | --- |
| Learner code hangs the sandbox | High | Medium | Loop guards, watchdog, saved drafts |
| A visualization misrepresents React | Medium | High | Render-order tests |
| Sandbox behaves differently in Firefox or Safari | Medium | Medium | Cross-browser tests in the playground phase |
| Browser clears local progress | Medium | High | Export and import, request persistent storage |
| Lesson quality takes longer than the engineering | High | High | Three lessons only; §5 checklist in CURRICULUM |
| Very recent major versions (TypeScript 7, Motion 15, Vitest 5) | Medium | Low | TypeScript pinned to 6; exact versions in the lockfile |
