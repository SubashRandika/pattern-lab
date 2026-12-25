# PatternLab: Decisions

Newest at the bottom. Accepted with Phase 0 on 2026-12-11 unless noted.

## D-01 Static Next.js app with no server code
**Accepted.** Every page is generated at build time. The first release has no backend, and static files keep hosting options open.
*Rejected:* Vite single-page app. Simpler, but the master prompt prefers Next.js, and Server Components keep lesson text and highlighted code out of the browser bundle.

## D-02 TypeScript 6.0.3, not 7
**Accepted.** `typescript-eslint` and `eslint-config-next` both require TypeScript `<6.1.0`. The Next.js documentation confirms that installing 7 directly breaks ESLint.
*Rejected:* running 6 and 7 side by side. Supported, but more setup for a faster type check this project does not need yet.
*Revisit:* when typescript-eslint supports 7.

## D-03 Our own sandbox, not Sandpack
**Accepted.** A sandboxed iframe, a strict content policy and a small module loader. Prototyped successfully; see ARCHITECTURE §5.
*Rejected:* Sandpack. Last released April 2025, and by default it loads its bundler from CodeSandbox's servers, which conflicts with local-first.
*Cost:* we maintain it, and learners cannot install npm packages. No planned lesson needs to.

## D-04 CodeMirror 6, not Monaco
**Accepted.** Measured sizes, gzipped: CodeMirror 165 KB; Monaco 1,195 KB plus a 7 MB (uncompressed) TypeScript worker. CodeMirror also works on touch screens.
*Cost:* no autocomplete from types and no type errors in the playground. This matters most for State Reducer, whose lesson will show expected type errors in its text instead.
*Revisit:* if learners miss type errors, add type checking on demand.

## D-05 Sucrase and Acorn for compiling, with loop guards
**Accepted.** 80 KB gzipped together, against 550 KB for Babel. Acorn finds loops so guards can be added. The prototype showed guards are essential: an unguarded infinite loop prevented a new sandbox from starting.

## D-06 Store evidence, calculate progress
**Accepted.** The app records what the learner did. Levels, streaks and achievements are computed.
*Rejected:* storing the levels. Any change to the rules would need a migration, and nothing could explain why a level was given.

## D-07 SVG and Motion for visualizations
**Accepted.** The three scenes are small fixed diagrams with discrete steps.
*Rejected for now:* React Flow (for diagrams users pan and rearrange), GSAP (a second animation system), Three.js (none of these concepts is spatial).

## D-08 No state management library
**Accepted.** Progress is read with `useSyncExternalStore`; everything else is local state.

## D-09 Lessons are TypeScript files with real sample files
**Accepted.** Validated by Zod in tests and builds. Samples are real `.tsx` files, so they cannot silently break.
*Rejected:* MDX. Pleasant for prose, but lessons here are mostly structured data.

## D-10 One lesson per subject, with aliases
**Confirmed by the product owner, 2026-12-11.** Duplicate and redundant topics are merged: 71 listed topics become 39 lessons; see CURRICULUM §1.

## D-11 Phase order
**Decided by the product owner.** Follow the order in CLAUDE.md. A proposed reorder was rejected.

## D-12 Separate accent shades for the light theme
**Accepted.** Every brand accent fails text contrast on white; see ARCHITECTURE §8. Dark mode uses the official palette unchanged.

## D-13 React Compiler off
**Accepted.** Lessons teach what re-renders and why; automatic memoization would change the answer. The playground and render tests never use it. The app itself may adopt it in Phase 9 if measurements justify it.

## D-14 Radix UI for accessible primitives
**Accepted.** Dialogs, menus, tooltips and selects are hard to make accessible. Appearance stays entirely ours.

## D-15 CLAUDE.md remains the master prompt
**Accepted.** `MASTER_PROMPT.md` points to it instead of duplicating it, so the two cannot disagree.

## D-16 Browser tests use the installed Edge
**Accepted, 2026-12-11.** Windows Application Control on this computer blocks Playwright's own browser because it is unsigned. Edge is signed and already trusted.
*Consequence:* Playwright's Firefox and WebKit are probably blocked too, which affects the cross-browser sandbox tests planned for Phase 6.

## D-17 Unreadable progress records are kept, not deleted
**Accepted, 2026-12-11.** They are skipped, counted and mentioned in Settings, so a future fix can still recover them.

## D-18 Opening or completing a section is recorded once a day
**Accepted, 2026-12-11.** Keeps the record list small. Attempts at assessments and challenges are always recorded.

## D-19 A learning path is complete when every lesson is Proficient
**Accepted, 2026-12-11.** Mastered would be too strict for a first pass, and anything lower does not show understanding.

## D-20 The last place in a lesson is kept apart from progress
**Accepted, 2026-12-11.** Progress records a section once a day (D-18), so it cannot tell where the learner was last. A small Local Storage value does.

## D-21 Library filters use the address bar directly
**Accepted, 2026-12-11.** Next.js's `useSearchParams` applies changes slightly late, which can misplace the cursor in a search box. `src/lib/use-url-search.ts` reads the address without that delay.

## D-22 Seeing every step completes the Visualize section
**Accepted, 2026-12-11.** Jumping straight to the last step does not count.

## D-23 Visualizations list what runs, not only what renders
**Accepted, 2026-12-11.** Render props and reducers are ordinary functions, and when they run is the point of those lessons. The field is called `runs`.

## D-24 Scenes live outside the lesson until Phase 5
**Accepted, 2026-12-11. Done 2026-12-12:** every scene now lives in its lesson, and `src/content/scenes.ts` is gone.

## D-25 Reading sections are completed by the learner
**Accepted, 2026-12-11.** An "I understand this" button, as the PRD requires an action. It is self-reported, so Proficient and Mastered still depend on the assessment and the challenge.

## D-26 Wrong solutions are part of a challenge
**Accepted, 2026-12-11.** Each challenge is tested against typical mistakes. This has already caught a check that was too weak.

## D-27 Nunito for body text
**Decided by the product owner, 2026-12-12.** Nunito replaces Inter for body text, navigation, buttons and forms. Headings stay in Space Grotesk (replaced by Gabarito in D-32) and code in JetBrains Mono. CLAUDE.md section 4 now names Nunito too.

## D-28 The playground has no Strict Mode
**Accepted, 2026-12-12.** Strict Mode renders and runs effects twice, which would double every `console.log` and confuse learners. Lessons that need Strict Mode can add it in their own code.

## D-29 A playground names the component it shows
**Accepted, 2026-12-12.** `playground.component` says which export of the entry file to render, and the build checks that it exists.

## D-30 Two time limits for the sandbox
**Accepted, 2026-12-12.** A new preview may take 20 seconds to start, but once it has started, 5 seconds of silence means the code is stuck. A single limit judged slow computers to be stuck.

## D-31 Firefox and WebKit tests are opt-in
**Accepted, 2026-12-12.** Smart App Control blocks unsigned files in both test browsers (Firefox: `lgpllibs.dll`; WebKit: `Playwright.exe`). We do not work around it. `CROSS_BROWSER=1` runs the sandbox tests in them on any computer that allows it.

## D-32 Shape Language replaces Neon Laboratory
**Decided by the product owner, 2026-12-12.** The first design looked AI-made: a navy, cyan and violet palette with glow, a grid, and the same rounded card for everything. Each named part of a lesson now has one shape and colour in the text, the diagram and beside its code, so the look comes from how the app teaches. Dark stays the default. CLAUDE.md section 4 described the first design until it was updated to match this decision, also on 2026-12-12. Design: [superpowers/specs/2026-12-12-shape-language-design.md](superpowers/specs/2026-12-12-shape-language-design.md).
*Rejected:* the same palette without the decoration, which still looked like other dark developer tools; and components as sewing pattern pieces, which does not suit topics such as `useMemo`.

## D-33 A shape identifies a part
**Accepted, 2026-12-12.** A lesson's `cast` lists the names for each shape, so no shape can be used twice and no separate ids are needed. The limit is six parts; anything else in a diagram is a plain box. Review this when the fourth lesson is written.

## D-34 CSS links text, diagram and code
**Accepted, 2026-12-12.** Every part carries `data-shape`, and CSS `:has()` marks the matching ones. It needs no script and also works on pages that have none of their own. Names in code are marked during the build.

## D-35 The diagram shows what React runs
**Accepted, 2026-12-12.** A part is drawn as running when it is in the step's `runs` list, which is tested against real React. Before this, a function such as `limitReducer` was only marked as active in the step where React calls it.

## D-36 Code looks like an editor
**Decided by the product owner, 2026-12-12.** Code has a file tab, line numbers, indent guides and the same syntax colours as before. Shapes stay out of the code itself: each sits beside the line that defines its part.

## D-37 Answers are final, then explained
**Accepted, 2026-12-12.** Each question is answered once. A wrong answer says why it is wrong, without showing the right one. The learner can take the whole assessment again, and the options change order. A true or false question gives its answer away, because there are only two.

## D-38 Checks run in their own hidden sandbox
**Accepted, 2026-12-12.** Checks look at the whole page, so they must not share it with the preview. Every check run gets a new frame, from a separate page that includes Testing Library, so the playground does not download it. The frame is allowed to take the keyboard focus (`focus-without-user-activation`). Without that, browsers block typing in it, and a correct Render Props solution failed. The focus is given back afterwards.

## D-39 What counts as a try
**Accepted, 2026-12-12.** A try is a check run on changed code that compiles and loads. The starter code, the same code again, a syntax error and code that hangs do not count, because the solution opens after three failed tries and every hint.

## D-40 Passing after seeing the solution
**Accepted, 2026-12-12.** The pass is saved as assisted until the learner starts again from the starter code on a later day. A `challenge-started` record notes the first change to the starter code each day. Pasting in a saved solution cannot be detected, and only misleads the learner.

## D-41 Sections 8 and 9 are calculated
**Accepted, 2026-12-12.** They are complete at a score of 80%, and when every check has passed. Storing this as well could contradict the results.

## D-42 Challenge Arena links to the lesson
**Accepted, 2026-12-12.** The planned `/challenges/[id]` page is not built. It would show the same workspace as the lesson's ninth section, at a second address.

## D-43 The level is the highest one earned
**Accepted, 2026-12-12.** Each level has its own conditions, and the learner has the highest one whose conditions are met. Someone who already knows a pattern can take the assessment first and be Practicing. Proficient still needs the seven sections. Every condition stays true once met, so a level cannot go down.

## D-44 What counts as study
**Accepted, 2026-12-12.** Completing a section, submitting an assessment, and having a challenge checked. Streaks and revision share this list. A streak is kept until the end of the next day, so it is not shown as lost in the morning.

## D-45 How revision is timed
**Accepted, 2026-12-12.** PRD section 5 gives the days: 7, 21 and 60. Revision starts once a lesson has been practised. Coming back when it is due moves on to the next interval, and 60 days then repeats. Studying earlier restarts the current interval. Questions missed in the latest assessment are due after 2 days, a number the PRD leaves open.

## D-46 Weak areas name the objective
**Accepted, 2026-12-12.** Missed questions are shown as the learning objective they test. Listing the questions would let learners memorise answers. Only the latest assessment counts, so a weak area goes away when the learner improves.

## D-47 Achievements are calculated
**Accepted, 2026-12-12.** They are worked out from the records, with the day they were earned, and not stored. Conditions use fixed numbers of patterns, so a new lesson does not take one away. The exception is completing a learning path. A challenge solved with help earns nothing.

## D-48 Export holds progress only
**Accepted, 2026-12-12.** Two drafts of the same code cannot be merged safely, but records can. Import therefore adds records and never replaces anything.

## D-49 The sandbox pages isolate themselves
**Accepted, 2026-12-12.** The app's iframe has a `sandbox` attribute, but another site could embed the same page without it, and then its code ran with PatternLab's own origin and storage. Two independent protections now stop this: the server sends `Content-Security-Policy: sandbox allow-scripts; frame-ancestors 'self'` for both pages, and the page refuses to connect unless its origin is opaque. The second also works on a host that does not send the header.

## D-50 The app checks every message from the sandbox
**Accepted, 2026-12-12.** Learner code shares a page with our sandbox script and can send anything. `readMessage` in `protocol.ts` accepts only the known forms and cuts long text. Before this, one bad message replaced the page with the error screen.

## D-51 A security policy for the whole app
**Accepted, 2026-12-12.** The app may load and send only to itself, and no other site may show it. Inline scripts stay allowed, because Next.js puts them in its static pages and a static page cannot carry a fresh nonce.

## D-52 The database is opened for each task
**Accepted, 2026-12-12.** A lasting connection stops working when the browser closes it, and nothing was saved until a reload. Records that fail to save are kept and tried again with the next one. Open tabs tell each other when something is saved.

## D-53 The playground stays over its size target
**Accepted, 2026-12-12.** Removing the editor's search panel brought it from 283 to 271 KB. The rest is CodeMirror, Sucrase and Acorn. Acorn could be replaced by the editor's own parser, but that one accepts broken code, and Acorn's errors are what learners see. The playground loads on demand, so no other screen is affected.

## D-54 Contrast themes
**Accepted, 2026-12-12.** When the system forces its own colours, our tokens become system colours. Marks whose colour carries meaning have the class `meaningful`, which keeps their background.

## D-55 The same line endings everywhere
**Accepted, 2026-12-12.** Git on Windows can give files other line endings. The editor changes them back, so untouched code counted as edited: opening a playground completed the section, and checking the starter code was a try. `.gitattributes` now fixes the endings, and samples are read with Unix endings in any case. A fresh copy of the project showed this; the working copy did not.

## D-56 Records wait in Local Storage until they are saved
**Accepted, 2026-12-12.** Saving to the database takes a moment. A page closed in that moment lost the record, for example the result of an assessment. Each record is now written to Local Storage first, which is immediate, and removed when the database has it. The next visit saves whatever is left.

## D-57 Tests do not count lessons
**Accepted, 2026-12-12.** Tests about lists use three named topics, and browser tests read the list of published lessons. Publishing a lesson therefore breaks no test, and the new lesson is tested from start to Mastered by itself.

## D-58 The curriculum grows to 98 lessons
**Approved by the product owner, 2026-12-12.** Extends D-10. The product owner's curriculum update listed 343 topics. It is now part of CLAUDE.md, and its own file is removed. Topics that are the same subject became one lesson, and [CURRICULUM.md](CURRICULUM.md#1-the-lesson-map) shows where each name went. What differs from the update, and why:
- *Categories:* 12, not 14. Rendering joins performance, error handling joins async UI, and integration joins architecture, because they repeated each other. Legacy React has its own category.
- *Classifications:* nine, not ten. Composition technique is part of component pattern. Legacy is a separate label, because a component pattern can be legacy too. Engineering practice is new: none of the ten fitted testing.
- *Lesson sections:* still nine. Related topics follow the last section without a number, so addresses and saved progress keep working.
- *Learning paths:* 15, not 14. Advanced React Engineering had no subject of its own, and error handling is in Async UI and Resilience. Advanced React Patterns stays because it is published. React Design Patterns Foundations stays, and Working with Existing Code is new.
- *Comparison guides:* 12, not 15. Two were about hooks, render props and HOCs, and two are answered inside a lesson.
- *Statuses:* four, not seven.
- *Left out:* Component-Based Architecture, which describes React itself; tags and a full description, because aliases, categories and the pitch do that work; and a stability field, because only stable APIs are taught.

## D-59 Full lessons, short lessons and comparison guides
**Approved by the product owner, 2026-12-12.** Nine sections suit a pattern the learner can build. They do not suit every topic: the playground cannot run Server Components or npm packages (D-03), and an API such as `useEffectEvent` does not need them all. A short lesson keeps the five sections that every topic needs. Without a challenge there is no proof of mastery, so such a lesson ends at Proficient.

## D-60 Every lesson has a recap
**Approved by the product owner, 2026-12-12.** A revision reminder opens the assessment, and the only way to refresh first is to read a lesson of about 45 minutes again. A recap of one screen fills that gap. This was not in the curriculum update.

## D-61 A topic lists its own sections
**Accepted, 2026-12-12.** Screens and progress rules run in the browser, where the lesson's content is not available. `sections` on the topic tells them what the lesson has, and the build compares it with the content. The format is worked out from it, so the two cannot disagree. Saved records did not change.

## D-62 Guides ask, then answer
**Accepted, 2026-12-12.** A guide's questions are data, followed by one small component. An answer may also be "both" or "neither", because that is often the truth. Guides record nothing, so nobody can mistake reading one for learning.

## D-63 The map was checked against what is installed
**Accepted, 2026-12-12.** react.dev could not be opened from the development session. Instead, the lesson map was compared with everything React and React DOM export, and with the documentation inside the Next.js package. Claims in Rules of React are tested against real React, and the official lint plugin reports the mistakes it can see. Each later lesson still has to be checked against react.dev.

## D-64 New learners start with Children Composition
**Accepted, 2026-12-12.** React Design Patterns Foundations is the first path, and its lessons come first in the suggested order, because they are the easiest. Advanced React Patterns did not change, so nobody loses a completed path. Claims in the three lessons are tested against the installed React 19. Reading react.dev in bulk was blocked by the permission check of the development session, so comparing the lessons with its pages is still to do.

## D-65 React Foundations opens with five lessons
**Accepted, 2026-12-12.** The path is published before its second half exists, because beginners should find it first. The next batch adds five lessons. Learners who have completed the path by then will have more to do.

## D-66 Learner code may handle forms, and can never send one
**Decided by the product owner, 2026-12-13.** The sandbox allowed scripts and nothing else, so a browser never fired `submit` in it. Our simulated browser did, which hid this until a wrong solution passed in Edge. The sandbox now has `allow-forms`, and its own policy has `form-action 'none'`, because `default-src` does not cover forms. Forms to other sites were already stopped by the app's `frame-src`. The browser tests try each way out, and three of them fail without the new rule. When nobody handles a form, the console says what a real browser would have done.

## D-67 React State Architecture opens with six lessons
**Accepted, 2026-12-14.** As with React Foundations (D-65), the path is published before it is complete, because its first six lessons form a whole: where state lives, what it stores, its shape, its changes, how it is shared, and how a hook hands its changes to the caller. The new lessons come after Custom Hooks in the suggested order, so that Context Provider comes before Compound Components, which uses context. Five lessons of the path are still planned.

## D-68 What the new lessons rest on, and where they differ from common tutorials
**Accepted, 2026-12-14.** Tested against the installed React 19.3.1 before writing: `dispatch` only queues the action, and the reducer runs during the next render, once for each action; a reducer that returns the same state still lets React call the component, and then skips its children; with the state in a provider component that gets `children`, only the provider and the readers run when the value changes; a component does not read its own provider. The lessons teach `<Context>` as the provider and `use` to read it, with `<Context.Provider>` and `useContext` as the older form. A context gets a default where one makes sense (the unit, the language) and `null` with a hook that throws where none does (the function that changes it). react.dev could still not be opened from the development session, so the comparison with its pages is still to do (as D-63 and D-64).

## D-69 Rendering and Performance opens with four lessons
**Accepted, 2026-12-14.** As with React Foundations (D-65) and React State Architecture (D-67), the path is published before it is complete. Its first four lessons form a whole: which components run, which keep their state, how to measure, and how to download less. The new lessons come after Context Provider in the suggested order, because they are intermediate and build on state. Seven lessons of the path are still planned.

## D-70 What Code Splitting rests on, and how its challenge avoids a hang in the test tools
**Accepted, 2026-12-14.** Tested against the installed React 19.3.1 without `act`, as a browser runs React, before writing:
- A `lazy` made inside a component does **not** lose its state. When the new lazy component resolves to the same function, React DOM reuses the old one (`updateElement` compares `resolveLazy(type)` with the current type). What it costs is a wait: React suspends again, and the fallback comes back while someone types (2 times in 5 keystrokes, in every run). The common claim that it “starts again with empty state” is not true for React 19.
- After a click, a lazy component with no boundary above it changes nothing until its code arrives. No error, no message.
- Once React shows a fallback, it keeps it for a moment (`FALLBACK_THROTTLE_MS`, 300 ms), so preloading alone gains little when the download is short. Preloading **and** opening in `startTransition` shows the component at once when its code is there, and the new boundary still shows its fallback when it is not. This matches the bundled Next.js 16.5 guide on lazy loading, which is the source for what Next.js does.
- Inside `act`, which the challenge checks use through Testing Library, React behaves differently: a page that makes a new `lazy` while rendering, from a promise that has already resolved, never settles, and the check hangs beyond its own time limit. In the app this shows as “Your code stopped responding”. No check of this challenge therefore makes the page render again after the chart has arrived. The checks that need timing (the inside mistake, the preload, the transition) run without `act` in the sample tests, with a `MutationObserver` that counts loading messages.
- `react-hooks/static-components` reports a `lazy` made while rendering (“Cannot create components during render”), and TypeScript refuses `lazy` of a module without a default export.
Keys and Identity and Measuring Performance rest on their own sample tests against the same React. react.dev could not be opened from the development session (as D-63, D-64 and D-68).

## D-71 Rendering and Performance grows to seven lessons, in the order of the lesson map
**Accepted, 2026-12-14.** Bundles and Assets, Avoiding Unnecessary Re-renders and Memoization join the path after Code Splitting, as in the lesson map. In the suggested order of `topics.ts`, Bundles and Assets comes after Code Splitting with the intermediate lessons, and the two advanced lessons come first among the advanced ones, before Compound Components, so that the path reads in one piece. Memoization comes after Avoiding Unnecessary Re-renders on purpose: composition first, and memoization only where a measurement shows that a part which needs the changing value is slow (CLAUDE.md 6.4). Memoization has the standing “situational”. Four lessons of the path are still planned: The React Compiler, Efficient Context, List Virtualization and Web Workers.

## D-72 What the sixth batch rests on, and how its tests see memo
**Accepted, 2026-12-14.** Tested against the installed React 19.3.1 before writing, and kept as sample tests:
- A component that owns fast state and receives slow parts as `children` or another prop runs alone; the parts are skipped, because the component that made them did not run. A function passed instead and called while rendering, a `cloneElement` with a new prop, and state kept in the caller all make the slow part run again. A custom hook keeps its state in the component that calls it. TypeScript refuses a function where the prop type is `ReactNode`.
- `memo` compares props with `Object.is`; an inline function, object or array, or JSX `children`, makes it run each time; it does not stop a change of the component’s own state or of a context it reads. `useCallback` with an updater function needs no dependency and acts on the latest state; with `[]` and a direct read it keeps the first state, and `react-hooks/exhaustive-deps` reports it.
- React DOM adds `preload`, `preconnect`, `prefetchDNS` and `preinit` to the `<head>` once, however often they are called. It moves every `<title>` and `<meta>` into the `<head>` and keeps all of them, so two components with a title give a page two titles.
- `next/image` is lazy by default, gives a `srcset` from 384 to 3,840 pixels when `sizes` is set, adds a preload link for `preload`, and stops with an error without `width`. `next/font` cannot run outside the Next.js compiler, so its sample is checked by TypeScript only. What Next.js puts in each bundle (`'use client'` sends a file and its imports to the browser), `next analyze`, `next/font` and the strategies of `next/script` follow the documentation bundled with Next.js 16.5.1.
Tests count the runs of a component wrapped in `memo` with `logMemo` in `src/test/run-log.ts`, a test helper that wraps the function `memo` receives. The challenges count runs without changing the learner’s code: each order or message reads a field through a getter that counts. A copy made with `{ ...message }` no longer counts, so the Memoization checks only ask about the rows that should not have run. react.dev could not be opened from the development session (as D-63, D-64, D-68 and D-70).

## D-73 Rendering and Performance is complete, and the React Compiler runs in tests only
**Accepted, 2026-12-14.** The React Compiler, Efficient Context, List Virtualization and Web Workers join the path after Memoization, in the order of the lesson map, which completes it with eleven lessons. In `topics.ts` they follow Memoization, before Compound Components. Two lessons are short and end at Proficient: The React Compiler, because what it does is shown by compiling, not by a challenge in the playground, and Web Workers, because the playground runs one file set in one sandbox and cannot start a worker. `babel-plugin-react-compiler` 1.0 and `@babel/core` 7 are dev dependencies, approved by the product owner for one use: a Vitest plugin (`src/test/react-compiler.mjs`) compiles the samples of The React Compiler, so its tests see what compiled code does. The app’s own build does not use the compiler.

Two choices the schema forced, both changed in D-77:
- Web Workers are a browser API, and the topic schema knows only React, React DOM, Next.js and “a library” as sources. The lesson is marked Next.js, which bundles the worker file from `new Worker(new URL(…, import.meta.url))`, and its text says plainly that workers belong to the browser. A source “The browser” would need a change to the app.
- The lesson map files Web Workers under Architecture and integration, so its category is `architecture`, although its classification is a performance practice and its path is Rendering and Performance.

## D-74 What the seventh batch rests on
**Accepted, 2026-12-14.** Tested against the installed React 19.3.1, the React Compiler 1.0 and Next.js 16.5.1, and kept as sample tests:
- **The React Compiler.** It caches values and JSX inside a component, so a plain `Dashboard` skips `SalesChart` when a note changes. Adding up and filtering written in one expression are cached together, so a slow sum runs again at every letter; `useMemo` around the slow part keeps it apart. Moving the slow call into a custom hook does not. Reading or writing `ref.current` while rendering gives a `CompileError`, the component is left as written, and `react-hooks/refs` reports the same message. Annotation mode compiles only components with `'use memo'`. A file-level `'use no memo'` did not opt a file out in 1.0, so the lesson does not claim it. `reactCompiler: true` follows the documentation bundled with Next.js 16.5.1.
- **Efficient Context.** A reader runs whenever the provider’s value is a different one, whatever field it uses, and `memo` does not stop it. A provider that owns only its own state runs only when that changes. `add` made with `useCallback` and an updater function never changes, so cards that read only its context never run when the basket changes. The challenge counts reads of `price`, a field read only while rendering, because the name is also read in a click handler.
- **List Virtualization.** The window of `visibleRows` includes the overscan and stops at both ends of the list. Rows keyed by their place pass a pin to another line when the window moves; keyed by id, the pin stays. Keeping `scrollTop` in state runs `LogView` at every pixel; keeping the first row runs no row within a line, though React may call `LogView` once before it sees the same value. Find in page, focus and `content-visibility` follow MDN, as jsdom has no layout.
- **Web Workers.** jsdom has no `Worker`, so the tests use a fake that keeps each message and replies when told, and copies each message with `structuredClone` as a browser does. A function or a React element cannot be copied (`DataCloneError`); a transferred `ArrayBuffer` leaves the sender’s empty. That DOM elements cannot be copied follows MDN: jsdom’s elements are plain objects to Node. Vite rewrites `new Worker(new URL(…, import.meta.url))` into a worker entry, which matches what the Next.js documentation says Turbopack does. Each worker file is tested by running it against a stubbed `self`.
react.dev could not be opened from the development session (as D-63, D-64, D-68, D-70 and D-72).

## D-75 Component Composition Mastery opens with five lessons
**Accepted, 2026-12-16.** As with the paths before it (D-65, D-67, D-69), the path is published before it is complete. Its first five lessons form a whole, from one open place in a component to parts that share state, and none is harder than intermediate. The other four are advanced, and make the next batch. In `topics.ts`, the three new lessons come just before Compound Components, so that the path reads in one piece. The path stands third, after the two foundations, as in the lesson map. The guide “Compound Components or configuration props?” now links its first approach to Composition over Configuration, which teaches when a prop is the right choice.

How the three differ from Children Composition, which teaches the open place itself: Composition over Configuration is about **kinds** of a component, whose state and rules move out of the general part. Slot Pattern is about **several** places, and what the component does when one is empty, has a default or waits. Recursive Components is about data whose depth is not known.

## D-76 What the eighth batch rests on, and how its diagrams name repeated parts
**Accepted, 2026-12-16.** Tested against the installed React 19.3.1 before writing, and kept as sample tests:
- **Composition over Configuration.** Two optional props that share one state fill each other’s text box. A component that returns `null` keeps its state, so a dialog kept in place is ready to delete when it opens again. A prop after a spread wins. `<dialog>` with `showModal` was tried in Edge, in Strict Mode, through the playground: it is modal, holds the focus, and Escape sends `cancel` once. The sample listens to `cancel` and not to `close`, because the cleanup of the effect also closes the dialog, and Strict Mode runs that cleanup once in development. With `close`, the dialog did not stay open in the same test. jsdom has no `showModal`, so the sample test stands in for it.
- **Slot Pattern.** Elements in a slot do not run until the component places them. A default parameter applies to `undefined` and not to `null`. An element whose component returns `null` still fills its slot. That Next.js calls the `@folder` props of a layout slots, and `children` an implicit one, follows its documentation for 16.5.1.
- **Recursive Components.** Data that contains itself does **not** overflow the stack: React went more than 20,000 levels deep in a test without an error, so in a browser the page freezes. Inside `memo(function Item …)`, the name `Item` is the plain function, so only the first level is memoized, and a change at the top runs the whole tree. Keys have to differ only among siblings.

A diagram fills every part whose label is among the names that ran. Seven parts all called `Item` were therefore filled together, also those that did not exist yet. Each part is now labelled with its entry (`src`, `pages`), and the cast lists these names for the square, so the shape still says that it is an `Item`. A test compares the number of filled parts with the number of runs. No change to the diagram was needed.

react.dev could not be opened from the development session (as D-63, D-64, D-68, D-70, D-72 and D-74).

## D-77 A lesson can come from the browser, and Web Workers is a performance lesson
**Accepted, 2026-12-16.** The product owner left the two open questions of D-73 to the developer. The topic schema has a new source, `browser`, and the lesson page says “Comes from the browser”. Web Workers uses it: Next.js only bundles the worker file. The planned lesson Browser APIs can use it too. Web Workers moves from Architecture and integration to Rendering and performance, in the lesson map and in the library, because its classification and its path are about performance and learners will look for it there. Section 6.4 of CLAUDE.md still lists it under architecture. The lesson map is right where the two differ. The lesson’s address and saved progress do not change.

## D-78 Component Composition Mastery is complete with nine lessons
**Accepted, 2026-12-17.** Polymorphic Components, Headless Components, Dynamic Component Composition and Component API Design follow Compound Components, in the path and in `topics.ts`. Component API Design is short and ends at Proficient: names, promises and changes over time are decisions, and running code cannot check them. Polymorphic Components has the standing “situational”. Its text says that two components are often enough in an app, and that the pattern pays off in shared libraries, above all for layout and text.

How the four differ from their neighbours. Slot Pattern lets the page fill a place **inside** a component, and Polymorphic Components lets it choose the component’s **own** element. Compound Components is about parts that share state, and Headless Components about where behaviour ends and looks begin. Custom Hooks shares behaviour without any element. Composition over Configuration takes kinds apart that developers know, and Dynamic Component Composition handles kinds that only the data knows.

The path Advanced React Patterns also plans Headless Components, as its last lesson. It does not have it yet. The path still waits for Prop Getters, which comes earlier in it, and each addition makes the path unfinished again for learners who completed it. Both lessons go in together, so that this happens once.

## D-79 What the ninth batch rests on
**Accepted, 2026-12-17.** Tested against the installed React 19.3.1 and Radix UI 1.8.4 before writing, and kept as sample tests:
- **Polymorphic Components.** React gives no warning for a `<button>` inside an `<a>`, and the Tab key stops twice. When `as` changes, React makes a new element: typed text is lost, and the focus goes to the page (tried in Edge as well). The generic types refuse `disabled` on a link, a wrong `ref` and a component without its required prop. `Slot` from Radix UI joins class names and styles, and calls both click handlers.
- **Headless Components.** An arrow key runs `Combobox` and the parts that read its context, and not the page. Each detail that is easy to forget has a test that fails without it: pressing the mouse on an option must not take the focus out of the field, Enter belongs to the keyboard while a word is being composed, and a list that gets shorter keeps an active option inside it. The slider with two handles is that of Radix UI. In jsdom it needs a stand-in for `ResizeObserver`.
- **Dynamic Component Composition.** A component that is `undefined` stops the whole page. A plain object also “has” `constructor`, which stops the page, and `toString`, which puts “[object Undefined]” on it, so the lookup asks `Object.hasOwn`. Saved props spread onto an element can carry `dangerouslySetInnerHTML`. The official lint rule `react-hooks/static-components` accepts `kinds[kind]` in a component, and reports the result of a call, such as `kinds.get(kind)`, as a component made while rendering. The lesson therefore looks kinds up in place, and says why.
- **Component API Design.** With thousands separators added inside, a page that reads `event.target.value` saves 12,000 as `NaN`, and 1,200 correctly, so a short test does not find it. A `name` on the box around a field is not sent with the form.
That lint rule is switched off for one question sample, which calls a factory while rendering on purpose. What libraries call their prop (`as`, `component`, `asChild`) and the ARIA patterns follow their documentation, from knowledge and not opened again. react.dev could not be opened from the development session (as D-63, D-64, D-68, D-70, D-72, D-74 and D-76).

## D-80 Lesson text may have code inside bold words
**Approved by the product owner, 2026-12-18.** Text such as “\*\*its own \`Item\`\*\*” showed its backticks, because the parser took everything between the stars as plain words. This was so in 11 places that were already published. The parser in `src/lib/inline.ts` now reads bold words like any other text, so code in them is shown as code, and a part of the lesson gets its shape. Rewording the 11 texts would have left the same trap for the next lesson.

## D-81 Two paths change, and Removing Unnecessary Effects owns the method
**Accepted, 2026-12-18.** Removing Unnecessary Effects and Composing Hooks follow Custom Hooks in `topics.ts`, and Prop Getters follows Render Props. The path Reusable Logic and Custom Hooks opens with seven of its nine lessons, after Component Composition Mastery: Custom Hooks, Removing Unnecessary Effects, Composing Hooks, Context Provider, Render Props, Prop Getters and State Reducer. Dependency Injection and Observer and Pub/Sub stay planned. Advanced React Patterns gets Prop Getters and Headless Components together, as D-78 planned, and is complete with five lessons. Learners who had completed it have two more to do, once.

Most cases of “you might not need an effect” were already taught as mistakes in five published lessons (Derived State, Where State Lives, Keys and Identity, Controlled and Uncontrolled Components, Effects). Removing Unnecessary Effects therefore teaches the question behind all of them (why does this code run?), points to those lessons in a table, and owns the cases that nobody taught: the work of one event in several states, resetting part of the state with a key lower down, data sent up to the parent, setup for the whole app, and when a chain of effects is right. Its mistakes are about removing an effect in the wrong way.

Prop Getters has the standing “situational”: it pays off when pages write their own elements and add props of their own. Its rules: handlers are chained with the page’s first, `preventDefault` from the page leaves the hook’s out, id lists are joined, and otherwise the page’s value wins, except what the hook must own (`id`, `hidden`, `aria-controls`).

## D-82 What the tenth batch rests on
**Accepted, 2026-12-18.** Tested against the installed React 19.3.1 before writing, and kept as sample tests:
- **Removing Unnecessary Effects.** With three effects, the last click of a workout makes four passes, and in between the page holds “Set 3 of 2”. With a handler, one. Changing to a shorter plan during the workout lets the effect for the end run before the one that starts again, and the app saves a workout that nobody did. An effect that calls an inline `onFinish`, which saves into the parent’s state, saves again and again: React logs “Maximum update depth exceeded” and does not stop it. `react-hooks/set-state-in-effect` reports each effect that sets state, and not one that calls a function from props (a test runs ESLint). `useMemo` used as an early effect counted a card three times before it appeared, while something beside it still loaded; the effect counted it once. Both count twice in Strict Mode. A key above a select sends the focus to the start of the page. Calling the parent while rendering gives “Cannot update a component while rendering a different component”. An effect that sets the same values on mount leaves updates queued at a lower priority, so the next click commits twice; the challenge counts passes after one click for this reason. jsdom has no `navigator.wakeLock`, so tests stand in for it, as the challenge does in the browser.
- **Composing Hooks.** A function written in the component and handed to a hook whose effect lists it starts that effect again at every render: with a clock that ticks every second and a pause of two seconds, nothing is ever saved. `useEffectEvent`, stable since React 19.2 (the Next.js 16 upgrade guide lists it), removes it from the list, and the lint rule says “Functions returned from `useEffectEvent` must not be included in the dependency array”. Tests of timers fake `Date` as well and move time in short steps, because one long `act` holds React’s renders back and hides the fault.
- **Prop Getters.** React marks its own event as prevented after `preventDefault`, also for focus and blur, which the browser cannot cancel. An `aria-describedby` that points at a hidden tooltip still gives the description. Joining every string turns an id into two words, and the description points at nothing.
react.dev could not be opened from the development session (as D-63 to D-79). Facts about Downshift, react-dropzone, React Aria and TanStack Query follow their documentation from knowledge, not opened again.

## D-83 An error that a boundary catches is not a fault of the learner’s code
**Approved by the product owner, 2026-12-18.** Since Phase 6, the sandbox reported every error that React passes to `onCaughtError` as an error of the code, in the error panel. The lesson Error Boundaries catches an error on purpose, so its playground could never say “Up to date”. A caught error is now a line in the playground’s console (“An error boundary caught …”), and the code is up to date. Errors that nothing catches are reported as before. The change is in `sandbox/runtime.ts`, with a browser test in `e2e/playground.spec.ts`. The checks of challenges are not affected: they run quietly.

## D-84 The first lessons of Async UI and Resilience, and where each one stops
**Accepted, 2026-12-18.** The product owner chose Suspense, Error Boundaries and Actions, out of three batches. The path Async UI and Resilience opens with them, after Rendering and Performance in `paths.ts`, in the order of CLAUDE.md section 7.7.

- **Suspense** owns waiting for data. Code Splitting already taught what suspending means, the boundary around the part that waits, `role="status"` and `startTransition`. Without a framework, data suspends only through `use` and a promise kept in a cache, so the lesson shows `use` in one line, from a data module (`walks`), and owns the mistake of a promise made while rendering. Reading Resources with `use` keeps the rest of `use`.
- **Error Boundaries** owns what a boundary catches, where boundaries go, Try again, a `key`, and reporting from `componentDidCatch`. Render Props keeps the fallback as a function. The visualization lists every call that React makes in development, split into short steps; the step for another parcel was left out, because the text and the code teach the key.
- **Actions** owns `useActionState`, async functions in `startTransition` from `useTransition`, `isPending`, the order of calls, answers returned as state, `defaultValue` from the state, and errors that reach a boundary. Building Forms keeps the form’s `action`. `useFormStatus` and `requestFormReset` are left to Form Actions, and responsive updates without a server to Transitions.
- Two lines of the plan changed. The waterfall that the lesson teaches is the one measured in its own page: after a switch in a transition, React rendered the parts one at a time, so the click starts all three loads (`loadWalk`). And the claim that state set after an `await` falls out of the transition was dropped: it showed no visible fault in React 19.3.1, so Actions follows React’s documentation without making it a mistake.
- The comparison guide “Suspense or conditional loading” can now be written: both lessons are published.

## D-85 What the eleventh batch rests on
**Accepted, 2026-12-18.** Tested against the installed React 19.3.1 before writing, and kept as sample tests:
- **Suspense.** A promise made while rendering never settles for React: the boundary stays on its fallback. Parts in one boundary appear together; an inner boundary lets the outer parts appear first (after about 18 ms in the test). The first render shows the fallback, then renders the rest of the boundary in the background, which starts their loads. After a switch in a transition, it did not: route, weather and reports arrived after 0.6, 1.5 and 3.5 seconds, and after 0.6, 0.9 and 2 when the click starts all three. In a transition without a key, the last walk stays on screen; with `key={walk}`, the fallback shows at once. A walk seen before appears without the fallback. In tests and in the checks of the challenge, a render or click that makes a component wait must be inside an awaited `act`, or React never shows what arrives.
- **Error Boundaries.** A boundary catches errors thrown while rendering, in effects, by a promise read with `use`, and in an async function given to `startTransition` from `useTransition` or to `useActionState`. It does not catch errors in event handlers, in timers, in the component that renders it, or in its own fallback (the boundary above catches those). The failing component rendered three times, but `componentDidCatch` ran once, with the component stack. Reporting from `render` reported four times for three renders of the page. Try again with the same data fails again; without a key, the boundary keeps its error for another parcel. With no boundary, React removes the whole page.
- **Actions.** `useActionState` runs calls one after another, shows the result once the last has finished, and keeps `isPending` true until then. Two renames written by hand end with the older answer, and the saving flag goes false with the first answer. A form’s `action` empties the fields after the action, also after a no; `defaultValue` from the state brings back what was typed. Called outside a transition, the action runs, but `isPending` stays false and React logs “An async function with useActionState was called outside of a transition”. A test that ends while an action still waits holds back the actions of every later test, because React ties pending async actions together.
- **Next.js 16.5.1**, from its own documentation: a link’s navigation runs in a transition; a Server Component can pass a promise to a Client Component, which reads it with `use`; `error.js` makes a boundary around a route segment, must be a Client Component, and receives `error` and `retry` (stable since 16.3).
react.dev could not be opened from the development session (as D-63 to D-82). Facts about TanStack Query and react-error-boundary follow their documentation from knowledge, not opened again.

## D-86 The twelfth batch: stopping requests, and two ways to keep a field quick
**Accepted, 2026-12-18.** The product owner chose Cancelling Requests, Transitions and Deferred Values, with the guide “`useTransition` or `useDeferredValue`”, out of three batches. Async UI and Resilience has six of its twelve lessons.

- **Cancelling Requests** owns stopping a request with `AbortController`: a new controller in each run of an effect, aborted in the cleanup; a stopped request is not an error; a signal handed on through your own functions; `AbortSignal.timeout` and `AbortSignal.any`; and which requests not to stop (changes). Effects keeps ignoring old answers. Its source is the browser. Its time limit is a parameter, because fake timers do not drive `AbortSignal.timeout` in the tests.
- **Transitions** owns urgent and non-urgent updates: two values, the field’s urgent and the slow part’s in `startTransition`; `memo` on the slow part; `isPending` with the old content dimmed; and what a transition cannot do. Code Splitting, Suspense and Actions keep what they showed.
- **Deferred Values** owns the case where you receive the value: a deferred copy for the slow part, `memo`, `query !== deferredQuery`, the initial value of React 19, and old results kept with `Suspense`. Its mistakes are about `memo`: none, a new object at every render, and a loading message at each key. The planned mistake “deferring the value that the field shows” was left out, because Transitions teaches the same thing.
- **The guide** asks who sets the value, then whether the update is async, then whether the slow part is far from the event. A music app with two screens shows both.
- **Testing.** What a transition or a deferred value does happens between tasks, and `act` hides it, because it finishes every render before the next event. The tests of both lessons, their visualizations, the guide’s samples and the checks of both challenges render without `act`, in a root of their own. Each photo or entry takes longer than React’s 5 ms slice, so React yields after each one, and the interruption is the same in every run (10 of 10, and 5 of 5). Timing claims have wide margins: under 40 ms against over 150 ms, or 60 ms in the checks.

## D-87 What the twelfth batch rests on
**Accepted, 2026-12-18.** Tested against the installed React 19.3.1, rendering without `act` where timing matters, and kept as sample tests:
- **Cancelling Requests.** An effect that aborts its request in its cleanup stops each search when the query changes and when the component leaves; in Strict Mode the first search is stopped by the second run. `abort()` rejects with an `AbortError`, `AbortSignal.timeout(ms)` with a `TimeoutError`, and `AbortSignal.any` follows the first signal that aborts. One controller shared by every search stays aborted, so nothing loads after the second letter. A function that does not hand the signal on lets every search run to the end. jsdom has `AbortSignal.any` and `AbortSignal.timeout`, but fake timers do not drive the timeout.
- **Transitions.** Without a transition, a key waited for the grid (up to a quarter of a second for 32 photos of 8 ms). With the filter in a transition and the grid in `memo`, a key took a few milliseconds. Typing “b” and then “be” at once: React rendered one photo for “b”, dropped that render for the urgent update of “be”, and showed the grid for “be” only. The field’s own value set in a transition did not appear until the transition had finished. One component that draws every photo in one loop made the next key wait for the whole grid. After a click, React applies urgent updates in a microtask; a controlled field applies them at once.
- **Deferred Values.** The urgent render uses the old deferred value; the new one follows in the background and is dropped for a newer one. Without `memo`, or with a new object as a prop, a key waits for the list once a list is on screen, and the list is drawn twice. `useDeferredValue(value, initialValue)` renders first with the initial value. With `use` inside `Suspense`, a deferred query keeps the old results instead of the loading message.
react.dev could not be opened from the development session (as D-63 to D-85). Facts about TanStack Query follow its documentation from knowledge, not opened again.

## D-88 The thirteenth batch: reading resources, optimistic changes and recovery
**Accepted, 2026-12-19.** The product owner approved the plan as proposed: Reading Resources with `use`, Optimistic Updates and Recovering from Failure, with the guide “Suspense or conditional loading”. Async UI and Resilience has nine of its twelve lessons. Forms and Interactive UI is still not opened, because its middle lessons are missing.

- **Reading Resources with `use`** is a short lesson, without a visualization or a challenge, so it ends at Proficient. It owns `use` as an API: what it returns for a context and for a promise in each state, where it may and may not be called, where the promise comes from, an expected answer turned into a value with `.catch` where the promise is made, and why a promise read for the first time shows the fallback. Its recommended code opens the transcript in a transition. Suspense keeps boundaries and caches, Context Provider keeps contexts.
- **Optimistic Updates** owns `useOptimistic` and its reducer: changes marked as saving, the real state that decides what stays, refusals that go back by themselves with a message, changes from elsewhere that survive, ids made on the page, and when not to be optimistic. Actions keeps `useActionState` and transitions.
- **Recovering from Failure** owns what happens after a failure: retries only for failures that can pass, with waits that double; a Try again that makes a new promise; a refresh that keeps the last data and says how old it is, started by the part that shows it; failures outside rendering; messages that say what failed and what to do; and request ids for what must happen once. Error Boundaries keeps placing and reporting, Cancelling Requests keeps time limits.
- **The guide** asks whether the wait is for an action, where the data comes from, and whether the part must show its progress. A bookshop’s book page uses Suspense for its data and `isPending` for Add to basket.
- **Testing.** Optimistic changes are tested inside `act`, with answers that the test or the check gives. The waits of Recovering from Failure are parameters, so its checks run with real timers in a few hundred milliseconds. A test that expects an unhandled rejection swaps Vitest’s listener for its own while it runs; one that expects an uncaught error from an action listens for `error` on the window and prevents it.

## D-89 What the thirteenth batch rests on
**Accepted, 2026-12-19.** Tested against the installed React 19.3.1 and kept as sample tests:
- **`use`.** Called after an early return and in a condition, for a promise and for a context, it works. A promise that has arrived but was never read makes the part suspend once: the fallback shows for about 0.3 seconds, also without `act`. Read in a transition, it shows at once, and the button stays. In a click handler, `use` throws React’s “Suspense Exception” for a promise and “Context can only be read while React is rendering” for a context; in an effect, the second. Inside `try`/`catch`, the `catch` receives the suspension, the part shows what it returns for good, and React logs that `use` was called from inside a try/catch block; the linter (eslint-plugin-react-hooks 7.1.1) rejects it. `.catch` called in the component makes a new promise at every render, and React warns about an uncached promise. An async Client Component logs “is an async Client Component”, shows its content, and suspends again at each later render.
- **`useOptimistic`.** In a transition, a change shows at once; when the action ends, the real state shows. Two saves that overlap both say “Saving…” until the last answer, because React finishes them together. A flatmate’s chore that arrives meanwhile is kept, and `withChange` runs again on it. Inside `useActionState`, the second change appears only when the first is saved. With no transition at all, nothing shows until the answer, and React logs an error. A key that changes when the saved item arrives makes the row a new element, and the focus falls to the page. An error thrown in the action reaches the nearest boundary with the `startTransition` of `useTransition`; with the one imported from React it is reported as uncaught. A form’s `action` empties its fields only when the action ends.
- **Recovery.** A boundary started again with a new key reads the same failed promise, and fails again at once without a request. A promise that fails while a transition reads it replaces the content with the boundary’s fallback. A promise that fails in an effect is never seen by a boundary: the part says “Loading” for ever, and the rejection is unhandled. A timer in the page that refreshes behind an error makes promises that nothing reads.
- `crypto.randomUUID()` works in the sandbox in Edge.
react.dev could not be opened from the development session (as D-63 to D-87). Facts about TanStack Query and SWR follow their documentation from knowledge, not opened again.

## D-90 The fourteenth batch: view transitions, hidden parts and the plan of a screen
**Accepted, 2026-12-20.** The product owner approved the plan as proposed: View Transitions and Activity (short, advanced) and Coordinating Async UI (full, expert). With them, Async UI and Resilience is complete with twelve lessons. Advanced React APIs is still not opened, because most of its lessons are not written.

- **View Transitions** has a visualization and a playground, and no challenge, so it ends at Proficient. It owns `<ViewTransition>` and `addTransitionType`: which updates animate, enter, exit, update and share, a name shared by two elements, a class for each type of change, reduced motion and browsers without the API. Transitions keeps `startTransition`, Suspense keeps boundaries. Next.js is left out: the installed Next.js 16.5.1 has no setting for view transitions, and its router was not checked. The lesson gives React 19.3 as its source (see D-91).
- **Activity** has a visualization and a playground, and no challenge. It owns `<Activity mode>`: what hidden means for the state, the DOM, the effects and the renders, cleanups that undo everything, preparing what comes next, and when not to use it. Conditional Rendering keeps leaving out and `hidden`, Where State Lives keeps lifting, Effects keeps cleanup.
- **Coordinating Async UI** owns the plan of a whole screen: what appears together, later or alone; a part that pairs a Suspense boundary and an error boundary; every load started at once, code included; what React adds to the timing; and a change of screen in a transition through new boundaries. It does not teach Suspense’s examples again: its problem shows one part for the page, then a part for each.
- **Testing.** jsdom has no View Transition API, and without one React starts none. The tests of View Transitions give `document` a stand-in, in the lesson folder, that runs React’s update and records what React named; it also gives `document.fonts` and element animations, which React reads. What only a browser shows is checked in a browser test of the lesson, `e2e/view-transitions.spec.ts`: the picture moves, the pages slide with their classes, and nothing animates for reduced motion. Activity behaves differently inside `act`, which renders hidden parts at once: its tests render as a browser does (D-86). The tests of Coordinating Async UI run in real time, because the 0.3 s between reveals is what they check; its challenge checks run inside `act`, like every challenge, and depend on what the page shows and when the server was asked, not on that rhythm.
- **Content, not app.** The browser review found two four-column tables that scroll sideways on a phone in a region that cannot take the focus (axe `scrollable-region-focusable`). They became lists. Making such tables focusable is a change to the app, and is listed in PROGRESS.

## D-91 What the fourteenth batch rests on
**Accepted, 2026-12-20.** Tested against the installed React 19.3.1 and @types/react 19.3.3, in jsdom and in Edge, and kept as sample tests where jsdom allows:
- **What animates.** React calls `document.startViewTransition` for an update in `startTransition`, a deferred value catching up and a Suspense boundary showing its content. A plain `setState`, `flushSync`, and any update with no `ViewTransition` on the page start none. Without the API, the update is applied at once, without an error. With reduced motion, React still starts them, and the browser runs its own fades and moves; a rule for `prefers-reduced-motion` stops them (Edge).
- **Enter, exit, update, share.** Only the outermost `ViewTransition` of what is added or removed counts; one inside a `section` that appears starts nothing at all. Two with the same name, one removed and one added, share; only such a pair is named, and a named one inside a page that slides, with no partner, does not animate on its own (Edge). Results that stay in a list move to their new places (Edge; jsdom cannot measure places). React puts `view-transition-name` and `view-transition-class` on the elements, and takes the names off soon after the update. `className` logs that it has been renamed to `default`, and its class is not used. Two of the same name on the page log an error. Everything worked the same in an iframe with the playground’s sandbox.
- **Activity.** Hidden, the outer element gets `display: none !important`, the state and the text in a field stay, and the cleanups of effects run (in the first probe, also of layout effects and refs). A timer in an effect stops while hidden. A hidden part renders again when its parent does, after the visible part, without effects. A part that starts hidden renders without effects; next to a visible part that waits for data, it starts its own loads only when that data has arrived. A hidden part that waits for data does not make the boundary around it show its fallback.
- **Timing.** React shows newly loaded boundaries at most about every 0.3 s: boundaries ready at 0.36 and 0.42 s, after one shown at 0.34 s, appeared together at 0.65 s. With the lesson’s times, the score and line-ups appeared at 0.51 s, the statistics at 0.82 s and the commentary at 1.13 s. A boundary inside a part that waits starts its loads only when the part’s data has arrived; a `lazy` part asks for its code only when it first renders. A transition keeps the old page until the content outside new boundaries is ready, and waits for every boundary already on screen; a boundary that did not exist before shows its fallback. A part that fails takes everything inside the same error boundary with it. React 19.3.1 does not export `SuspenseList`.
- **Versions.** react.dev and the React blog could not be opened (as D-63 to D-89). Activity’s React 19.2 is from memory of the React 19.2 announcement. Which release made `ViewTransition` stable is not known here: the lesson gives 19.3, because the installed 19.3.1 exports it and, from memory, 19.2 did not. Next.js `loading.js` and `error.js` follow the Next.js documentation from knowledge.

## D-92 The fifteenth batch: rules, focus and the form around an action
**Accepted, 2026-12-20.** The product owner approved the plan as proposed: Form Validation, Keyboard and Focus and Form Actions (full, intermediate). With Events, Building Forms and Optimistic Updates they open the path Forms and Interactive UI with six of its seven lessons. Dynamic and Multi-Step Forms, the last, is advanced and comes later. Component Libraries and Design Systems, which also has Keyboard and Focus, is not opened, because its first lessons are missing.

- **Form Validation** owns when to check, where the rules live (one module that the page and the server run), rules across fields, answers that only the server has, and messages that everyone notices. It keeps the values in state and sends with `onSubmit`, so React’s reset does not touch them. Zod appears in its real-world example, and a test compares both sets of rules.
- **Keyboard and Focus** owns where the focus goes when the page changes, the browser’s `<dialog>` and `inert`, one stop of the Tab key for a group, focus that can be seen, and ids from `useId`. Events keeps key events, Refs keeps `focus()` and `flushSync`.
- **Form Actions** owns `useFormStatus`, `formAction`, what the reset after an action leaves, `requestFormReset`, and two submissions at once. Actions keeps `useActionState`.
- **One part of the plan was wrong, and the lesson teaches what was measured.** The plan said that a level kept in state stays after the reset. Only text does. A select, a radio or a checkbox kept in state falls back on the page while the state keeps the choice (D-93). The lesson’s rule is that every field goes back to its default, its problem shows a talk sent at the wrong level because of it, and its form gives the level as `defaultChecked`.
- **Testing.** jsdom has no `showModal`: the checks of Keyboard and Focus bring a stand-in, used only where the browser has none, and the lesson’s tests import it from there, because checks may import only React. Each of the two lessons has a browser test, `e2e/keyboard-and-focus.spec.ts` and `e2e/form-actions.spec.ts`, that uses the playground in Edge and requires each wrong solution to fail its own check in the real sandbox. The first of them found that Escape sent by a script never closes a dialog in a browser.

## D-93 What the fifteenth batch rests on
**Accepted, 2026-12-21.** Tested against the installed React 19.3.1 and React DOM 19.3.1, in jsdom and in Edge, and kept as tests:
- **The browser’s own checks.** An empty `required` field stops a form’s `onSubmit` and its `action`; `noValidate` turns that off.
- **The dialog, in Edge.** `showModal` puts the focus on the first control inside, also when that is a close button. The page behind cannot take the focus and is not under the mouse. `close()` and Escape give the focus back to the element that had it. A dialog removed while open drops the focus to the page. Escape works for a real key only.
- **Focus, in Edge.** Nothing inside `inert` takes the focus. `:focus-visible` matches after a key, and not after a click on a button. React writes `inert=""` for true and nothing for false. `autoFocus` in several parts leaves the focus in the last one. A `tabIndex` above 0 comes before the whole page.
- **`useFormStatus`.** It tells a part inside the form `pending`, the `data`, the `method` (“get”) and the `action`; the part that renders the form is never told. The name and value of the form’s own button are in the data. A button whose `formAction` is a function cannot have a name: React writes “Cannot specify a "name" prop for a button that specifies a function as a formAction”, and the data has none. Enter in a field uses the first submit button.
- **Two clicks** run a form’s action twice, beside each other.
- **The reset after an action.** Text with `defaultValue`, and radios and checkboxes with `defaultChecked`, go back to the default last rendered; a `<select>` goes back to the `defaultValue` it was first given. Text with `value` from state stays. With state, a `<select>` shows its first option, and a radio or checkbox what it was when the form appeared, and React does not change the state: the next submission sends what the page shows. State set in the action, or in the same transition as `requestFormReset`, is on the page before the reset.
- **`requestFormReset`** outside a transition resets the form, and React writes an error.
react.dev could not be opened from the development session (as D-63 to D-91). That React resets a choice kept in state in this way may be meant or a fault; the lesson describes it for React 19 and shows forms that do not depend on it.

## D-94 The sixteenth batch: who owns state, how long it lasts, and state outside React
**Accepted, 2026-12-21.** The product owner approved the plan: Server State and Client State (short, intermediate), Persisting State (full, intermediate), External Stores (full, advanced), and the guide “Context or an external store”. React State Architecture has nine of its eleven lessons. State Machines and Composing State Management complete it later.

- **Libraries run in tests.** The product owner allowed libraries to be installed where they help. TanStack Query 5.108.9 and Zustand 5.1.0 are dev dependencies, with exact versions. Each has one sample, in the real-world stage of a lesson, that our tests run. The app does not import them, the playground cannot, and each lesson first builds the idea in plain React. SWR and Redux Toolkit are named only: they would show nothing new.
- **Server State and Client State** owns the question who owns a value, one shared copy with its age, and reading again after a change. Its provider is a teaching model, and the lesson says that a real app should use a library or its framework. It has a playground and no challenge, so it ends at Proficient.
- **Persisting State** owns what to save and where, reading what may be missing, broken or old, versions, saving once and in time, a storage that refuses, and a second tab. The hook saves where the change happens and not in an effect, so opening the page writes nothing, and it adds its changes to what is saved, so two tabs do not erase each other. The storage is a parameter, because the sandbox has none.
- **External Stores** owns `useSyncExternalStore`: subscribing, the snapshot, choosing a part, the value for the server, and why an effect is not enough. Its standing is situational: most state does not need a store.
- **The guide** uses a budget of 500 cells: the currency in a context, the amounts in a store, and the cell being edited in neither.
- **Testing.** That one page never shows two values is tested in jsdom without `act`, as for transitions (D-86), and in Edge through the playground. Persisting State has a browser test with two tabs and a storage that is full. Every wrong challenge solution must fail its own check in Edge.

## D-95 What the sixteenth batch rests on
**Accepted, 2026-12-21.** Tested against the installed React 19.3.1, in jsdom and in Edge, and kept as tests:
- **Two values at once.** Twelve slow rows render in a transition, and the store changes in the middle. With `useState` and an effect, some rows show the old price and some the new, until the next change of the store. With `useSyncExternalStore`, all show the new one. A change between the first render and the effect is missed in the same way, and seen by the hook.
- **Choosing.** Only components whose snapshot has changed run. A new object from the snapshot logs “The result of getSnapshot should be cached to avoid an infinite loop”, once for each page, and then throws “Maximum update depth exceeded”; so does Zustand without `useShallow`. A state changed in place shows nothing. A `subscribe` function made in the component subscribes at every render.
- **Transitions** do not hold a store back: its change renders first, and state set in the same transition after it.
- **On the server,** a missing third argument throws “Missing getServerSnapshot”. With it, the page starts with that value and then shows the current one, without a hydration error. Reading a storage in the first render gives “Hydration failed” when the text differs.
- **The storage, in Edge.** The `storage` event reaches the other tab only, and not for the same text again. Six million letters throw a `QuotaExceededError`. In the sandbox, `localStorage`, `sessionStorage`, `indexedDB` and `history.replaceState` throw a `SecurityError`. JSON turns a `Date` into text, a `Map` into `{}` and `NaN` into `null`, and drops `undefined`.
- **A new key opens before the old part has closed.** React renders the new component before the cleanup of the old one runs, so it reads the storage too early for what the cleanup saves. The playground closes the puzzle first, as a real reload does.
- **TanStack Query.** Two parts with one key make one request. A copy is never fresh unless `staleTime` says so, and is then read again when the window gets the focus back. `invalidateQueries` reads it again.
react.dev could not be opened from the development session (as D-63 to D-93). The size of about 5 MB, how long each storage lasts and what an `HttpOnly` cookie does are from knowledge of the browsers’ documentation.

## D-96 The seventeenth batch: states that refuse events, an app's homes for state, and forms in steps
**Accepted, 2026-12-22.** The product owner approved the plan: State Machines (full, advanced), Composing State Management (short, advanced), Dynamic and Multi-Step Forms (full, advanced), and the guide “State Reducer or state machine”. With them, React State Architecture (eleven lessons) and Forms and Interactive UI (seven lessons) are complete.

- **Libraries run in tests.** XState 5.33.5 and `@xstate/react` 6.1.0 are dev dependencies, with exact versions, as TanStack Query and Zustand are (D-94). They appear in the real-world stage of State Machines only. The app does not import them, and the playground cannot. Composing State Management uses TanStack Query and Zustand, which were already installed.
- **State Machines** owns the states and the events each one takes, refused events, data and work that belong to one state, guards, and states inside states, which libraries add. Its problem starts from a page that already has one `status`, which Structuring State teaches. Its standing is situational.
- **Composing State Management** owns the homes of an app's values, chosen by four questions, values worked out instead of copied, features that show hooks and not homes, a provider around the part whose state it holds, and one event that changes two homes. It has a visualization and no playground, and ends at Proficient.
- **Dynamic and Multi-Step Forms** owns a form for each step, steps and questions that follow from the answers, the step kept by its name, the check page and its changes, what is sent, and the buttons and focus between steps. It builds on Where State Lives, Keys and Identity, Keyboard and Focus and Form Validation.
- **The guide** uses a hook for online exams shared by several schools: extra time is a state reducer, handing in once is a machine, and the hook needs both.
- **Testing.** That two homes change in one render is tested without `act`, in a root of the test's own, as for transitions (D-86). Each full lesson has a browser test in Edge that requires every wrong solution to fail its own check; the one for forms also proves the double click and the hidden required field.

## D-97 What the seventeenth batch rests on
**Accepted, 2026-12-23.** Tested against the installed React 19.3.1 and React DOM 19.3.1, in jsdom and in Edge, and kept as tests:
- **A refused event.** With `useReducer`, the reducer returns the same state, React runs the component once more and stops: no child and no effect runs. It does so for every refused event.
- **Work of a state.** An effect that depends on the state's name and where the upload starts is not run again by progress reports. Strict Mode runs effects twice only when a component first appears, so work that starts in a later state starts once.
- **XState.** A refused event keeps the same snapshot, and `useMachine` renders nothing. `can` says whether an event would be taken. A guard stops a fourth try. An invoked upload stops when its state ends and when the component goes. A report sent by an upload that XState has stopped is dropped.
- **Two homes in one task** render once. TanStack Query with Zustand, clearing the timer after `invalidateQueries`, shows the right total at every change.
- **Forms, in jsdom and Edge.** A required field in a hidden step stops the form; Edge writes “An invalid form control with name='…' is not focusable.” and shows nothing. `FormData` includes hidden fields and leaves out those in `<fieldset disabled>`. Enter in a field submits its form. `autoFocus` on a heading does nothing.
- **Buttons, in Edge.** A double click on Next presses Back when Back appears where Next was. Without a key, React reuses a button in the same place: it keeps the focus while it says Back.
react.dev could not be opened from the development session (as D-63 to D-95).

## D-98 The eighteenth batch: refs through components, portals, and the browser's APIs
**Accepted, 2026-12-23.** The product owner approved the plan: Refs as Props (short, intermediate), Portals and Browser APIs (full, intermediate). With Refs and Effects, they open the path Advanced React APIs with five of its ten lessons. Testing Components is left for the next batch, with the other lessons on testing.

- **Refs as Props** owns a ref handed through the components between a page and its element, one element for two refs through a merged callback made once, the types of a ref prop, and older ref code: `forwardRef`, class refs, string refs and `element.ref`. It has a playground, and no visualization or challenge, so it ends at Proficient. Its mistakes are the merge made at every render, a cleanup that forgets the page's ref, and half out of `forwardRef`; the dropped ref and the two refs are taught in its problem.
- **Portals** owns `createPortal`, what follows React's tree and what follows the page's, the top layer as the alternative, and one root that fills places on a page from a server. Its standing is situational. Its own menu gets clicks right in both trees, and leaves the focus and Escape to the challenge, so the playground does not hold the challenge's solution.
- **Browser APIs** owns four shapes that browser APIs take in React, watchers for elements through ref callbacks with one observer, and requests to the person with an answer for each no. Its source is the browser (D-77). Values the browser keeps, and work to start and stop, point to External Stores and Effects.
- **Testing.** Checks put stand-ins for `IntersectionObserver`, `navigator.share` and `navigator.clipboard` in place, also on `Navigator.prototype`, and put the real ones back in `finally`. Each full lesson has a browser test in Edge that requires every wrong solution to fail its own check. The tests also prove what jsdom cannot: what a box cuts off, the top layer, the order of the Tab key, what the playground's frame refuses, an observer's first report, and a container query.

## D-99 What the eighteenth batch rests on
**Accepted, 2026-12-23.** Tested against the installed React 19.3.1, React DOM 19.3.1 and `@types/react` 19.3.3, in jsdom and in Edge, and kept as tests:
- **Refs.** A component that ignores `ref` leaves the page's ref `null`, and React says nothing; a spread and `memo` hand it on. Of two refs on one element, the later wins. React never calls a ref callback that returns a cleanup with `null`; one written in the JSX runs again, after the old cleanup, at every render. `forwardRef` works without a warning, and warns when its function takes one parameter. A string ref throws, React DOM no longer has `findDOMNode` or `render`, reading `element.ref` warns, and the ref of a class component is its instance. TypeScript refuses a cleanup that returns a value, and `useRef<T>()` without an argument.
- **Portals.** Context and React's events, focus events too, follow React's tree; native listeners, `contains`, the Tab key and the form a button sends follow the page. React removes a portal's elements with their owner and leaves the container, and a new container starts the portal's state again. The server renderer refuses a portal. In Edge: a box that scrolls cuts off an absolutely placed menu, also with `z-index`; `position: fixed` escapes it until the box has a transform, which then places and cuts off the fixed part; `popover` and `showModal` are not cut off, and Escape closes a popover; a check on `pointerdown` that asks the row closes the menu before the click; a document listener for `click` never hears a click that React stopped.
- **Browser APIs.** In Edge, an observer reports every element it begins to watch once, in one call, in view or not; `observe(null)` throws a `TypeError`; a ref callback in the JSX that makes an observer renders about 60 times a second, without end; in a frame from another origin, the window as root ignores `rootMargin`, and `root: document` keeps it; the playground's frame refuses `share` and the clipboard; a container query changes the columns without JavaScript.
- **From MDN, not tested:** closing the share sheet rejects with `AbortError`; `share` needs a recent click; some browsers have no `navigator.share`; Escape takes a page out of full screen and fires `fullscreenchange`.
react.dev could not be opened from the development session (as D-63 to D-97).

## D-100 The nineteenth batch: tests as samples
**Accepted, 2026-12-23.** The product owner approved the plan: Testing Components (short, beginner), Testing Hooks, Context and Reducers (short, intermediate) and Testing Async UI (short, advanced). They open the path Testing React with three of its five lessons.

- **No playground and no challenge.** The sandbox runs components, not Vitest. The three lessons end at Proficient, and say so.
- **The samples are real tests.** They run with ours. `describeSample` also runs them with a broken component, or runs a mistake, and says which of their tests must pass and which must fail. A test that cannot fail proves nothing.
- **MSW runs in tests.** MSW 3.0.13 is a dev dependency with an exact version, approved by the product owner, as TanStack Query, Zustand and XState are (D-94, D-96). It was installed without install scripts. The app does not import it.
- **Testing Components** owns queries, user-event, `await`, tests that do not depend on each other, and what `act` is. **Testing Hooks, Context and Reducers** owns the smallest part that holds a rule, `renderHook`, the real provider and a frozen state. **Testing Async UI** owns waiting, answers held back, failures, Suspense, error boundaries and fake timers.
- **Left for later lessons:** screenshots, axe, Storybook, Playwright, test data, and how many tests of each kind to write.

## D-101 What the nineteenth batch rests on
**Accepted, 2026-12-23.** Tested with React 19.3.1, Vitest 5.1.2, Testing Library for React 16.3.3, user-event 14.6.15, jsdom 31.2.0 and MSW 3.0.13, and kept as tests:
- **Components.** A `<div>` with `onClick` has no role and the Tab key passes it. `getBy` throws for none and for several, `queryBy` gives `null`, `findBy` waits about a second. `fireEvent.change` passes over `maxLength`; `user.type` does not. Without `await`, a click has not happened on the next line. React writes “not wrapped in act” only where `IS_REACT_ACT_ENVIRONMENT` is set; this project does not set it. In jsdom a covered message still counts as visible.
- **Hooks.** A value taken out of `result.current` stays old. `rerender` keeps the state. A hook called outside a component throws “Invalid hook call”. A reducer that changes its state in place passes a comparison, throws on a frozen list, and on the page the new score never appears.
- **Async.** A plain `render` of a component that reads a promise with `use` stays at the fallback, also with `findBy`; an awaited `act` does not. `onCaughtError` takes the report of an error boundary. A click in `waitFor` runs more than once. With `vi.useFakeTimers()` alone, `user.click` never ends; with `shouldAdvanceTime` it does. MSW 3 ignores `onUnhandledRequest`; `onUnhandledFrame` stops the request.
- **Not tested:** that Testing Library cleans up, and sets the `act` environment, by itself when Vitest's `globals` are on. That is read from its installed code.
The lessons were not compared with the official documentation: the pages could not be read from the development session.

## D-102 The twentieth batch: lessons about the server
**Accepted, 2026-12-23.**
- **No playground and no challenge.** The sandbox has no server. The three lessons end at Proficient, and say so.
- **What React does is a test.** `src/test/render-server.ts` renders samples with the `react-server-dom-webpack` that Next.js carries, in its production build, because the development build adds the props of Server Components to the payload. It imports a file inside the `next` package, so an update of Next.js can move it; the tests then fail at once.
- **What Next.js does was built once, by hand.** The samples ran in small apps with Next.js 16.5.1, outside the project. Our tests do not repeat this, so look at D-103 again after a large update of Next.js.
- **`server-only` is an empty file in our tests.** Vitest has no server and client builds to tell apart.
- **Rendering Strategies** owns when a page is made. **Server and Client Components** owns which component runs where. **The Server-Client Boundary** owns what crosses, and private data.
- **Left for later lessons:** more about caching (Fetching Data), `'use server'` in use (Server Functions), mismatches (Hydration), and the guide “Server or Client Components”.

## D-103 What the twentieth batch rests on
**Accepted, 2026-12-23.** Seen with Next.js 16.5.1 and React 19.3.1.
- **Strategies, in builds.** With Cache Components, `export const revalidate` and `new Date()` in a page made at the build each stop the build. Without them, the page keeps the time of the build. A cookie read in the root layout makes every page dynamic. `searchParams` makes a page dynamic; `useSearchParams` inside `Suspense` does not.
- **Components, in builds.** A library is in the browser's files only where a client file imports it. `window` while rendering, a handler in a Server Component and a context read in one each stop the build.
- **Boundary, in builds.** A passport number in a whole record is in the HTML file, also when the type leaves it out or a client part hides it. A key read in a Client Component is in the HTML and in none of the browser's files. A function or an instance of a class as a prop stops a page made at the build, and so does a client file that imports `server-only` code.
- **Kept as tests:** what is in the payload, what may cross, the errors for what may not, hydration, and that a `URL` arrives as text and an `Error` without its message.
The Next.js documentation inside the installed package was read while the phase was planned. The finished lessons were not compared with it line by line, and not with react.dev, whose pages could not be read from the development session.

## D-104 The twenty-first batch: data, functions and hydration
**Accepted, 2026-12-23.**
- **As in D-102:** no playground and no challenge, because the sandbox has no server. The three lessons end at Proficient, and say so. What React does is a test; what Next.js does was built by hand, outside the project.
- **Fetching Data** owns asking for data where it is needed, needless waiting, `cache` for one request, and data kept with `'use cache'`. **Server Functions** owns `'use server'`, checking who asks and what they send, and showing the change. **Hydration** owns what React expects of the first render, what a difference costs, and hydrating in pieces.
- **`use(browser())` is taught** beside `useSyncExternalStore`, because it is stable in the installed React DOM. The lesson says that it is new in React 19.3.
- **`cacheSignal` is only an alias** of Fetching Data. No part of the lesson needs it.
- **The path** Server and Client Rendering has six of its seven lessons. Streaming and the guide “Server or Client Components” are left.

## D-105 What the twenty-first batch rests on
**Accepted, 2026-12-23.** Seen with Next.js 16.5.1 and React 19.3.1, in builds used by hand and in Edge. Look at it again after a large update of either. The details are in the [plan](superpowers/plans/2026-12-23-phase-32-twenty-first-batch.md).
- **Fetching Data.** With 200 ms for each answer, the first version took 617 ms and the recommended one 203 ms. A variable at the top of a server file gave the second visitor the member of the first. Reading a cookie in `'use cache'` stops the build. After a change, `updateTag` shows the new data at once; `revalidateTag(tag, 'max')` still gives the old data to the first visit after it.
- **Server Functions.** A request made by hand runs a function, also when no button shows it. An unused export can be called when a Server Component imports its file. An argument given with `bind` can be changed by the visitor. `refresh` leaves data kept with `'use cache'` old. In production, the message of an error does not arrive. A form in the first HTML works before the scripts and without JavaScript.
- **Hydration.** Text or an element that differs makes the page again up to the nearest `Suspense`; typed text is lost, and so is a theme set by a script. A click on a button before the scripts is lost. `suppressHydrationWarning` keeps the text of the server.
- **Seen in tests only:** the order in which pieces are hydrated, an early click that brings its piece to the front, and an attribute that differs, which React leaves as it is.
- **Not repeated in a build:** after the Hydration app was used, `mistake-silence-right.tsx` was corrected and a component was renamed. Both have tests.
The Next.js documentation inside the installed package was read. The lessons were not compared with react.dev, whose pages could not be read from the development session.

## D-106 The twenty-second batch: streaming, handles and layout effects
**Accepted, 2026-12-24.**
- **Streaming** owns what is sent first, the status that cannot change any more, a failure in the middle, and what holds the answer back on the way. As in D-102, it has no playground and no challenge, because the sandbox has no server.
- **Imperative Handles** owns `useImperativeHandle`, and when a prop, a ref on an element or a new `key` is better. It is a full lesson with a challenge.
- **Layout and Insertion Effects** owns measuring before the paint, the order of the three effects, and `useInsertionEffect` for style libraries. It has a playground, because the jump has to be seen, and no challenge: a check cannot see reliably what the browser paints. It ends at Proficient.
- **The guide “Server or Client Components”** decides for each part of a page, not for the page. Its first question is whether the part changes while the page is open. Private data comes last: it decides who chooses the fields, not where a part runs.
- **Paths.** Server and Client Rendering is complete with seven lessons. Advanced React APIs has seven of ten. Effect Events is left for the next batch, with the two lessons that need it.
- **A recap may show a sample of the lesson.** Layout and Insertion Effects shows `tank-label.tsx`, so the browser test of the recaps accepts any file name.

## D-107 What the twenty-second batch rests on
**Accepted, 2026-12-24.** Seen with Next.js 16.5.1, React 19.3.1 and Edge 159, in builds used by hand. Look at it again after a large update of any of them. The details are in the [plan](superpowers/plans/2026-12-23-phase-33-twenty-second-batch.md).
- **Streaming, in builds.** With a wait at the top of the page, nothing came for 1.57 s; with `loading.tsx` or a `Suspense` for each part, the first piece came at once. `notFound()` gives 404 when the page asks first, and 200 with `noindex` when a part asks. With Cache Components it gives 200 both times, and a check in `proxy.ts` gives 404. `error.tsx` replaced the title too; a boundary around the part kept it. A layout that waits holds `loading.tsx` back. A proxy that collects the answer passed the first piece on after 1.53 s instead of 0.04 s.
- **The guide, in a build without Cache Components.** The vet's notes were in no HTML and no browser file of the recommended page, and in the HTML when the whole record went to a Client Component.
- **Imperative Handles, in Edge.** Where the focus goes, the focus lost with a new `key`, and the scrolling. These are browser tests now.
- **Layout effects, in Edge.** After a click, an effect that sets state painted the wrong place first in every run, and a layout effect never did. A slow effect holds the page back after a click as long as a layout effect does, so the lesson starts slow work after the paint. The playground versions of both are browser tests now.
- **Not tried:** Nginx with `X-Accel-Buffering`, a CDN and compression; a real film in Imperative Handles; CSS anchor positioning in a browser other than Edge.
The streaming guide inside the installed Next.js package was read. The lessons were not compared with react.dev, whose pages could not be read from the development session.

## D-108 The twenty-third batch: effect events, widgets and live data
**Accepted, 2026-12-24.**
- **Effect Events** owns one effect that uses two kinds of values: those that start it again, and those it only reads. It is short, with a playground, because the beat that stumbles has to be seen. It has no challenge, because the challenge of Composing Hooks asks for `useEffectEvent`. It ends at Proficient.
- **Third-Party Widgets** owns a library that draws in an element of its own: who may change which part, making and destroying it, changes through its methods, its events, and React content inside it. Its map is a stand-in of our own, because the sandbox has no packages; the lesson says so. CodeMirror, which the app already uses, is the real example.
- **Real-Time UI** owns what happens to messages after they arrive: listen, then load; let in only newer versions; load again after a break; say how fresh the page is. Its classification is state technique, and its source is the browser. It also decides between asking again, Server-Sent Events and WebSocket, so there is no guide for that.
- **Paths.** Advanced React APIs is complete with ten lessons.

## D-109 What the twenty-third batch rests on
**Accepted, 2026-12-24.** Seen with React 19.3.1, Next.js 16.5.1 and Edge. Look at it again after a large update of any of them. The details are in the [plan](superpowers/plans/2026-12-24-phase-34-twenty-third-batch.md).
- **Effect Events, in tests and in Edge.** An event reads the values of the newest render, also in a cleanup. React does not stop a call from a click handler; only the lint rule does.
- **Widgets, in tests and in a build.** React leaves an empty element alone, and fails when a library has removed or wrapped an element that React made. A library that reads `window` when it is imported stops the build of a Next.js page; `dynamic` with `ssr: false` in a Client Component avoids it.
- **Live data, in Edge against a small server.** `EventSource` comes back after a lost connection, and gives up after 503 or 204. A WebSocket does not come back, and still said that it was open 1.5 s after the browser went offline. With HTTP/1.1, 5 of 8 connections to one server opened.
- **Not tried:** Server-Sent Events from a Next.js route handler, a real Wi-Fi drop, a screen reader with the map or with new orders, typing in the CodeMirror sample in a browser, and Leaflet.
The lessons were not compared with react.dev, whose pages could not be read from the development session.

## D-110 The twenty-fourth batch: what a browser shows, the cheapest test, and the compiler
**Accepted, 2026-12-24.**
- **Visual and Accessibility Testing** owns what only a real browser can show: what covers what, how a part looks, and which accessibility faults a tool finds or misses. A story is shown as a test of one state.
- **Testing Strategy** owns the choice of a test for each risk, the agreement between a page and its server, and test data made in one place. It gives no number for coverage as a goal.
- Both are short, with the five sections of the other testing lessons. The playground cannot run test tools, so they have no challenge and end at Proficient.
- **The guide “Manual memoization or the React Compiler”** recommends the compiler with plain code. The plan had said that rows of a long list still need `memo`. The measurements in D-111 did not support that, and the product owner accepted the change.
- **Two development packages**, `storybook` and `@storybook/react` 11.1.0, for the tests of the samples only. The product owner approved them with the plan. They never reach the learner's browser.
- **Paths.** Testing React is complete with five lessons.

## D-111 What the twenty-fourth batch rests on
**Accepted, 2026-12-24.** Seen with React 19.3.1, Playwright 1.66, axe 4.14, Storybook 11.1.0, `babel-plugin-react-compiler` 1.0 and Edge. Look at it again after a large update of any of them. The details are in the [plan](superpowers/plans/2026-12-24-phase-35-twenty-fourth-batch.md).
- **Playwright samples run as they are written**, in a run of their own against the page of the lesson and against broken ones (`e2e/sample-helpers.ts`). The agreement check of Testing Strategy runs against a small real server, and fails when a field is renamed.
- **axe** missed a `<div>` used as a button, a button without a visible focus, and a useless `alt`. It reports what it cannot tell under `incomplete`.
- **The compiler, with 300 rows, in production builds.** Plain rows took about 20 ms for a letter or a selection. By hand and compiled, both took under 1 ms. Compiled rows run when one is selected, but keep their work; `memo` on top saved one or two milliseconds with 10,000 rows. These are times of the script on one computer, without drawing the page.
- **A missing dependency in old memoization** makes the compiler leave the whole component as written.
- **Not tried:** Storybook's own pages (Windows Application Control blocks a part of it), pictures on another operating system, a screen reader, a coverage tool, a browser other than Edge, and publishing a compiled library.
The lessons were not compared with react.dev, whose pages could not be read from the development session.

## D-112 The twenty-fifth batch: folders, layers and the shell
**Accepted, 2026-12-24.**
- **Feature-Based Architecture** owns what belongs together: folders by subject, one entry for each feature, and which way imports may point.
- **Layers and Data Access** owns what a part may know. One file knows the addresses, names and answers of the server. What a caller has to handle is returned, and the rest is thrown.
- **Routes and App Shell** owns what stays while the address changes, and where to check who is signed in: where the data is read, not only in a layout. It is taught with the Next.js App Router.
- All three are short and advanced. The playground has no folders with rules, no server and no routes, so they have no challenge and end at Proficient.
- **The guide “Feature-based or layered architecture”** recommends both for a large app, features outside and layers inside, and a few folders by layer for a small one. The sizes and the way to change over are judgement, not measurements.
- **Folders are shown in tables and in the first line of each sample.** The product owner left the folder tree block for later, because it is a change to the app.
- **Our rule against `../` imports is off for these samples**, because they show folders that import from each other, and `@/` means this project.
- **Paths.** Scalable React Architecture opens with three of its nine lessons.

## D-113 What the twenty-fifth batch rests on
**Accepted, 2026-12-24.** Seen with React 19.3.1, Next.js 16.5.1 with Turbopack, ESLint 10 and Edge. Look at it again after a large update of any of them. The details are in the [plan](superpowers/plans/2026-12-24-phase-36-twenty-fifth-batch.md).
- **Entries, in builds.** A client file that took a small function through an `index.ts` also downloaded a list that it never showed. An `index.ts` that also exports a `server-only` file stopped the build. Two features that import each other worked or failed depending on which was loaded first.
- **Lint rules.** `no-restricted-imports` with the patterns of the lesson reports relative paths past an entry, but not `import()`, nor two features that import each other through their entries.
- **A renamed field.** After a change in the data file alone, the app had the same items as before.
- **The shell, in a build with the files of the lesson.** A layout kept its state between its pages and around `error.tsx`, and did not run again on the server. It lost its state when the visitor left the group. Two root layouts loaded the whole document again.
- **A check of the sign-in only in the layout** let a signed-out visitor see the next page. Opened without a session, the page answered with a redirect that held the data of the page. With the check in the page, it did not.
- **Not tried:** a build with webpack, Cache Components, the Pages Router, React Router, other tools that check imports, the check in the data function in a real build (it has a unit test), and a large code base.
The lessons were not compared with react.dev, whose pages could not be read from the development session.

## D-114 The twenty-sixth batch: providers, services and events
**Accepted, 2026-12-24.**
- **Provider Composition** owns many providers in one app: their order, where each one stands, and when the state below starts again. It is short, because the lesson is about layouts, which the playground does not have. It ends at Proficient.
- **Dependency Injection** owns who decides which service a component works with. A prop comes first, then a context for many parts, then a component that is handed over. A pure function is imported.
- **Observer and Pub/Sub** owns things that happen. Whether something is an event or a value is asked first, and a prop, shared state or a store comes before a bus. It and Dependency Injection are situational.
- **The barrier of the plan became a mistake.** That a train is on the track is a value, so a barrier that listens to events can stand open. A bell and a log book react to the train instead.
- **One bus for each kind of news**, such as `trainPassed`, and no names of events as text. TypeScript then checks both sides.
- **Paths.** Reusable Logic and Custom Hooks is complete with nine lessons, and Scalable React Architecture has five of its nine.

## D-115 What the twenty-sixth batch rests on
**Accepted, 2026-12-24.** Seen with React 19.3.1, Next.js 16.5.1 with Turbopack, and Edge. Look at it again after a large update of any of them. The details are in the [plan](superpowers/plans/2026-12-24-phase-37-twenty-sixth-batch.md).
- **Providers, in a build with the files of the lesson.** A sign-in kept the typed text, the layout of the booking kept its state between its pages and lost it when the visitor left, and the text of the pages was in no browser script.
- **Many providers.** 500 updates below thirty providers took 48 ms, and 37 ms without them, in a development build. They were not measured in production.
- **A service made while rendering** connected again at every render, and so did one made as the default of a parameter. `useState(() => …)` made it twice in Strict Mode.
- **Telling an event while rendering.** React does not let an Effect Event run there: it throws, so a listener that uses `useEffectEvent` never reacts. A plain listener that sets state gives a warning.
- **In Edge,** `EventTarget` and our bus both reported a listener that fails and went on to the next, and `BroadcastChannel` reached a second tab. A browser test keeps checking this.
- **Not tried:** Cache Components, other browsers, and a real device. That a Server Component cannot hand a service to a Client Component was seen while planning, and has no test of its own in the lesson.
The lessons were not compared with react.dev, whose pages could not be read from the development session.

## D-116 The twenty-seventh batch: looks, themes and who keeps the value
**Accepted, 2026-12-25.**
- **Component Variants** owns the looks that a component offers: one prop for each question, named answers in a table, defaults, and a rule for a combination. The class of the page is for the place of the component, not for its look.
- **Tokens and Theming** owns the values behind the look: names for a job, one place with the values, and an attribute that changes them for the page or a part of it. It recommends `light-dark()` for light and dark, and shows sets of values for more themes.
- **React keeps the choice of the theme, and CSS does the rest.** A component reads the theme only if it draws something that CSS cannot reach, such as a canvas.
- **CSS stands in a file of text**, `styles.ts`, because the playground takes `.ts` and `.tsx` files only. Class libraries and Tailwind are not taught.
- **The challenge of Tokens and Theming does not check the choice of the system**, as the plan had said. A page cannot change that choice, so a wrong solution would pass on a light computer. The browser test of the lesson covers it.
- **The guide “Controlled or uncontrolled components”** is about a component that you write. It recommends controlled when the pages are in one app, with a small field around it for plain forms. Both ways in one component is for a library whose pages you do not know.
- **Paths.** Component Libraries and Design Systems opens with seven of its nine lessons. It is a new path, so nobody loses an achievement.
- **One change to the app,** approved on 2026-12-25: the category buttons of the Pattern Library may wrap. The name of the new category was too wide for a 320 px screen with more space in the text (WCAG 1.4.12).

## D-117 What the twenty-seventh batch rests on
**Accepted, 2026-12-25.** Seen with React 19.3.1, jsdom 31.2 and Edge 159. Look at it again after a large update of any of them. The details are in the [plan](superpowers/plans/2026-12-24-phase-38-twenty-seventh-batch.md).
- **Classes.** The order of the words in `className` did not matter: of two equal rules, the later one in the CSS won. With `@layer`, the class of the app won over the component's layer.
- **Tokens made from tokens.** `--button: var(--base)` written only on `:root` kept the light colour in a dark part. With `light-dark()` it followed.
- **Without `color-scheme`,** a text field stayed white in a dark part.
- **A theme in a context** ran all 50 components that read it. A theme in an attribute ran none.
- **A picker with real radio buttons** gave its value to a form without any state, and a choice ran no component. With both ways in one component, a choice made while the page had no value yet was lost when the value arrived.
- **Not tried:** other browsers and a real device. That scroll bars follow `color-scheme` was seen once in a script, and has no test.
The lessons were not compared with react.dev, whose pages could not be read from the development session.

## D-118 The twenty-eighth batch: a package, a system, and what to build on
**Accepted, 2026-12-25.**
- **Component Library Architecture** owns the package: what the app brings, the entries, the build, and which version number a change needs. It recommends a build with TypeScript alone, file by file, because that keeps `'use client'`, has each context once, and writes the types.
- **Design System Architecture** owns what several teams agree on: what belongs in the system, how a component gets in and out, a list made from the stories, and rules that a tool checks. How a team decides is advice, and the lesson says so.
- **Both lessons are short** and end at Proficient. The playground builds no packages, and runs no lint rules or Storybook.
- **The guide “Headless or pre-styled components”** recommends headless components for an app with a strong look of its own, dressed once in components of that app. Pre-styled ones are right when no look of its own is needed, or nobody would take care of it. Its first technical question is whether the browser has an element that does the work.
- **Paths.** Component Libraries and Design Systems is complete with nine lessons. A learner who had completed its seven has two more to do.
- **Not a change to the app:** the samples of Design System Architecture may import with `../`, as those of the three lessons on folders, layers and routes. The list is in `eslint.config.mjs`.

## D-119 What the twenty-eighth batch rests on
**Accepted, 2026-12-25.** Seen with React 19.3.1, esbuild 0.28.2, Vite 8.4.2, TypeScript 6.0.3, ESLint 10.16.0, Radix UI 1.8.4 and Edge 159. Look at it again after a large update of any of them. The details are in the [plan](superpowers/plans/2026-12-25-phase-39-twenty-eighth-batch.md).
- **Tested each time:** small packages that are built and used as an app would, the lint rules of the lesson on its three offices, the list of components made from the stories, and the same checks on a pre-styled and a headless dialog.
- **Seen once, without a test:** in a Next.js build, the package built file by file worked, and the one in a single file stopped with “createContext is not a function”. `npm pack --dry-run` left the sources out. Escape closed a `<dialog>` in Edge.
- **Not tried:** publishing to npm, how npm answers to two versions of React, webpack, a running Storybook, and real pre-styled libraries. The guide uses a small one of our own in their place.
The lessons were not compared with react.dev, whose pages could not be read from the development session.

## D-120 The twenty-ninth batch: old code, and the last guide
**Accepted, 2026-12-25.**
- **All four lessons are legacy.** Each says why the technique existed, what took its place, and what is still right about it. “It works, so leave it” is a right answer in all of them.
- **Class Components** owns the class, and the way to a function. **Higher-Order Components** owns functions that wrap a component. **Container and Presentational Components** owns the split between getting data and showing it. **Reading Old React Code** owns recognising an old piece, and sorts them by what React 19 does: silent, gone, warned about, or fine.
- **The first two are full, the last two short.** The challenges check what the learner’s code does. A repaired class passes the challenge of Class Components as well as a function does.
- **The guide “Custom Hooks, Render Props or Higher-Order Components”** recommends a hook for nearly all new code. A render prop is right when the shared part also draws something and has to hand over a value, and a wrapper when many classes need the logic.
- **Paths.** Working with Existing Code opens with four lessons and is complete. It is new, and no other path changes, so nobody loses an achievement.
- **Not a change to the app:** `eslint.config.mjs` names two more samples that are old or wrong on purpose.

## D-121 What the twenty-ninth batch rests on
**Accepted, 2026-12-25.** Seen with React 19.3.1, TypeScript 6.0.3, ESLint 10.16.0 and Edge 159. Look at it again after a large update of any of them. The details are in the [plan](superpowers/plans/2026-12-25-phase-40-twenty-ninth-batch.md).
- **Tested each time:** every line of the first three groups in Reading Old React Code; that `defaultProps` are ignored on functions, `memo` and `forwardRef`, and work on classes; that a ref goes through a wrapper that is a function and not through a class; that of two equal props one is lost without an error; and what each way to share a countdown runs each second.
- **Seen by compiling:** TypeScript does not miss a required prop that a function has in its `defaultProps`.
- **Not tried:** any older version of React, Redux’s `connect`, codemods, and React 18.3. What the lessons say about them is from general knowledge of their documentation, and Reading Old React Code says so about older versions.
The lessons were not compared with react.dev, whose pages could not be read from the development session.

## D-122 The thirtieth batch: four steps to a larger app, and the end of the map
**Accepted, 2026-12-25.**
- **Each lesson goes one step further than the one before.** **Plugin Architecture** owns parts that the app does not know. **Modular Frontend Architecture** owns borders between teams in one app. **Monorepos and Packages** owns several packages in one repository. **Micro-Frontends** owns parts that are released apart. Each says when the step before it is enough.
- **All four are situational.** A small app needs none of them, and each lesson has a mistake or a question about using it too early.
- **Plugin Architecture is full, the others are short.** Its challenge checks what a list of plugins does. The other three are about folders, packages and servers, which the playground cannot run.
- **Micro-Frontends shows three ways:** a link, a part and a frame. A package is not one of them, because the page has to be released again before anybody sees it.
- **No new guide.** The comparison between the steps is inside the lessons.
- **Paths.** Scalable React Architecture is complete with nine lessons. A learner who had completed it with five loses the achievement until the four new lessons are done.
- **The lesson map is complete:** 98 lessons, 12 guides and 15 paths.
- **Not a change to the app:** `eslint.config.mjs` names three more lessons whose samples import from other folders.

## D-123 What the thirtieth batch rests on
**Accepted, 2026-12-25.** Seen with React 19.3.1, Next.js 16.5.1, TypeScript 6.0.3, npm 10.9.9, Node 22.23.4, esbuild 0.28.2, Vite 8.4.2 and Edge 159. Look at it again after a large update of any of them. The details are in the [plan](superpowers/plans/2026-12-25-phase-41-thirtieth-batch.md).
- **Tested each time:** plugins in the real sandbox; two modules that import each other, built in both orders; real repositories made by npm without a network; and parts of a page that are built apart and meet in Edge, with one React and with two.
- **Seen once, without a test:** Next.js building the TypeScript source of a linked package with and without `transpilePackages`, and one Next.js app below an address of another.
- **Not tried:** pnpm, Yarn, Turborepo, Nx, Module Federation, single-spa, and browsers other than Edge. The lessons that name them say so.
The lessons were not compared with react.dev, whose pages could not be read from the development session. The documentation of Next.js comes with its package, and was read there.

## D-124 Areas that scroll, and three small repairs
**Accepted, 2026-12-25.** Part A of [Phase 42](superpowers/plans/2026-12-25-phase-42-learner-trial.md), which changes the app.
- **What was wrong.** A search through every section, guide and main screen at 1280 by 760 and 360 by 800 found 51 pages with an area that scrolls and cannot take the focus: the hints of 30 playgrounds, and tables on 21 concept pages. The other panels hold buttons or code that take the focus, so they stay as they are.
- **`ScrollArea`** measures itself, and takes the focus only while it scrolls. An area that always does would give people a stop where nothing happens. It is a `group` and not a `region`, because a lesson can have several tables with the same headings, and regions need names of their own.
- **After it,** the same search found none, once React had started on the page.
- **“Comes from a library”** has a small letter now.
- **The timing check** of Coordinating Async UI has 700 milliseconds in place of 200. A stop of 300 milliseconds, made on purpose, failed it before and does not now. Its wrong solutions still fail for their own reasons.
- **The hints and tables that were shortened** to avoid the fault stay short. They are easier to read that way.
