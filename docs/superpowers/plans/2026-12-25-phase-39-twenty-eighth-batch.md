# Phase 39: Twenty-Eighth Batch of Lessons

**Goal:** Publish Component Library Architecture, Design System Architecture, and the guide “Headless or pre-styled components”. They complete the path Component Libraries and Design Systems with nine lessons. PatternLab then has 90 of its 98 lessons, and 11 of its 12 guides.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. This batch was proposed in the Phase 38 report and in CURRICULUM.md section 7. Phase 38 was merged as pull request #34.

**Method:** As in Phases 12 to 38. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Every new screen is looked at in both themes and at every width before the full check.

**Status:** approved by the product owner on 2026-12-25.

## Constraints

- Content only. No change to the app, and no new dependency. esbuild, Vite, ESLint, TypeScript, Storybook and Radix UI are already in the project.
- Existing lessons, addresses and saved progress stay as they are. New addresses: `component-library-architecture`, `design-system-architecture`, and the guide `headless-or-pre-styled`.
- Both lessons are short, for experts and recommended, with the five sections of the other short lessons. The playground builds no packages and runs no lint rules or Storybook, so there is no playground and no challenge. The lessons end at Proficient, and say so.
- Nothing is taught twice. Already taught:
  - names of props, what a component promises, a dangerous new default, and `@deprecated` with two names for a while (Component API Design)
  - named looks (Component Variants), and names for colours and themes (Tokens and Theming)
  - behaviour without a look, and when the browser's own element is enough (Headless Components)
  - what a story is, a story as a test, and comparing pictures (Visual and Accessibility Testing)
  - one entry for each feature, and imports that point one way (Feature-Based Architecture)
  - what makes a bundle large (Bundles and Assets)
- **Component Library Architecture** owns the package: what is in it and what the app brings, its entries, how it is built, and which release number a change needs.
- **Design System Architecture** owns what several teams agree on: what belongs in the system, how a component gets in and out, one page of truth for each component, and rules that a tool can check.
- **The guide** owns the choice of what to build on. It does not explain again how a headless component works.
- Many packages in one repository belong to a later lesson. No text names a planned lesson.
- The lessons say what is a rule of a tool and what is our advice. How a team decides is advice, and the text says so.
- The limits for recaps, tables, code lines and drawings are as in Phase 38.
- Example worlds not used before: a chain of pharmacies, a town hall, and a brewery's shop for the guide.

## Checked before planning

Tried on 2026-12-25 with React 19.3.1, esbuild 0.28.2, Vite 8.4.2, TypeScript 6.0.3 and ESLint 10.16.0, in small packages in a temporary folder outside the project.

**The package**

| How the library was built | What happened in the app |
| --- | --- |
| With React inside it | **The first hook failed**: “Cannot read properties of null (reading 'useState')” |
| With React left to the app | It worked |
| Two entries, each with its own copy of a context | **The reader got the default value**, without any error, although the provider stood above it |
| Two entries that share one file with the context | The reader got the value |
| All in one file, from sources with `'use client'` | **The line was gone** |
| File by file | The line was still there |

- An app used only `Button` from a package that also has a chart, whose file calls a function when it loads. **The chart came along** in both esbuild and Vite. With `"sideEffects": false` in the package, it did not.
- Common advice says that `"sideEffects": false` loses the CSS of a component. **Neither tool did that** when the component was used. The lesson does not repeat the advice as a fact.
- A file that `exports` does not name could not be imported.

**Which change breaks a page**, according to TypeScript

| Change | Result |
| --- | --- |
| A new prop that can be left out | No error |
| Fewer values that a callback gives | No error |
| **A new value that a callback gives** | An error in a page whose function takes only the old ones |
| **A new value that a prop accepts** | An error in a page that has a table with an entry for each value |
| Fewer values that a prop accepts, or a new required prop | An error |

So adding is not always safe: it depends on whether a value goes in or comes out.

**Rules**

- An ESLint rule with `no-restricted-syntax` found colours such as `#ff0000`, also inside a longer text. It **missed** `rgb(1 2 3)` and the word `red`, and it reported the link `/help#fade` by mistake. The lesson shows what such a rule cannot see.

**Not checked:** webpack, Rollup, the pictures and pages of a running Storybook, publishing to a registry, and how npm answers when two versions of React are asked for. The lessons say nothing about these as if it were seen.

**To be checked while writing:** a Client Component from the package in a Next.js build, with and without its `'use client'`; types that the package gives to a page; a list of components made from their stories; and the guide's samples with Radix UI.

## The lessons and the guide

| | The problem | What it shows |
| --- | --- | --- |
| Component Library Architecture (short, expert, recommended) | A chain of pharmacies shares its components between the shop, the till and the app for the staff. The new package works in its own test page. In the till the first hook fails, and in the shop the theme is ignored | What the app brings (`peerDependencies`) and what the package brings. Few entries, and nothing past them. A build file by file, with types and `'use client'`. What the bundler may leave out. Which number a change needs, for values that go in and come out. A test that uses the package as an app does |
| Design System Architecture (short, expert, recommended) | A town hall has a library, and still five kinds of date field. Each office built its own, because nobody knew what there was, or whom to ask | What belongs in the system, and what stays in one office. The way in: used in two places, its states shown, its keyboard tried. A status for each component. One page for each, made from its stories. The way out, with a date. Rules that a tool checks, and their limits. When a system is too much |
| Headless or pre-styled components (guide) | A brewery opens a shop, with an age check, a menu and a choice of delivery day. The team is small, and the brand has a strong look of its own | The same dialog, pre-styled and headless. The questions: does the look have to be your own, who will keep it up, and how many apps there are. Often the answer is headless parts, dressed once in components of your own |

## What could go wrong for a learner

- React inside the package (Component Library Architecture, discover and a mistake).
- A context that exists twice (Component Library Architecture, discover).
- `'use client'` that is lost in the build (Component Library Architecture, a mistake).
- Every file can be imported, so nothing can be moved (Component Library Architecture, a mistake).
- “I only added something, so it is a small release” (Component Library Architecture, a mistake and a question).
- A test page that imports the sources and not the package (Component Library Architecture, a mistake).
- Everything goes into the system, also what one office needs (Design System Architecture, a mistake).
- A list of components written by hand, which is soon wrong (Design System Architecture, a mistake).
- A rule that is trusted to see everything (Design System Architecture, a mistake).
- A component that is removed without a way to its successor (Design System Architecture, a mistake).
- A pre-styled library, overruled in every place (guide).
- Headless parts, dressed again on every page (guide).

## Paths

- **Component Libraries and Design Systems** is complete with nine lessons. The two new ones come last, after Component API Design. A learner who has completed its seven lessons has to do two more, as with every path that grows.
- Related lessons: Component Library Architecture with Component API Design, Bundles and Assets and Server and Client Components; Design System Architecture with Component Library Architecture, Tokens and Theming and Visual and Accessibility Testing. The nearest of them link back. The guide links to Headless Components and Component Library Architecture.

## Changes during the work

- **Component Library Architecture.** The shared value is the region, which decides the currency, and not the theme: Tokens and Theming advises against a theme in a context.
- The recommended build is TypeScript alone, without a bundler. It writes one file for each source, so it keeps `'use client'`, has each context once, and writes the types.
- **A Next.js build** with the lesson's own files, in a folder that is removed again: the package built file by file worked, with its provider in a server layout. The package in one file stopped the build with “createContext is not a function”. The tests of the lesson do not repeat this build.
- That `files` keeps the sources at home was tried once with `npm pack --dry-run`. How npm answers to two versions of React was not tried.
- A new value that goes in is, by our advice, the second number, with a word in the notes. The lesson says that this is a decision.
- TypeScript takes two packages with the same name and version for one, so each package in the tests has a version of its own.
- **Design System Architecture.** Its samples stand in real folders (`samples/system`, `samples/offices`), and import by relative path. Our own rule against `../` imports is off for them in `eslint.config.mjs`, as for the three lessons of Phase 36.
- The colour rule of the lesson asks for a space or an end around the colour, so it no longer reports `/help#fade`. It still reports a link to `#cafe`, and the lesson says so.
- The list of components was tried with `import.meta.glob` in Vitest, which uses Vite. Storybook itself was not started: that it can show stories as pages is from its documentation, as far as known, and was not seen.
- **The guide.** The pre-styled library in it is a small one of our own, `ready-ui.tsx`, which stands for any. It is built on Radix UI, so the tests can compare the two dialogs with the same checks.
- The questions also ask whether the browser has an element for the work, as Headless Components teaches. The delivery day then needs no library. The menu is the one for the account, because a list of links is not a menu with arrow keys.

## Left for later

- Monorepos and Packages, and the other three lessons that complete Scalable React Architecture.
- Higher-Order Components and the other lessons of the path Working with Existing Code. The last guide needs them.
- The folder tree block, and `.css` files in the playground.

## Tasks

- [x] **1. Component Library Architecture**, with small packages in its tests that are built and used as an app would
- [x] **2. Design System Architecture**, with its rules run by ESLint, and its list of components made from real stories
- [x] **3. The guide “Headless or pre-styled components”**
- [ ] **4. Finish.** The path, related lessons, every new screen looked at in both themes and at every width, the full check, documents (PROGRESS, DECISIONS, CURRICULUM, README, and ADDING_A_LESSON when a new trap is found).
