# Phase 36: Twenty-Fifth Batch of Lessons

**Goal:** Open the path Scalable React Architecture with three lessons: Feature-Based Architecture, Layers and Data Access, and Routes and App Shell. Publish the guide “Feature-based or layered architecture”. PatternLab then has 83 of its 98 lessons and 9 of its 12 guides.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. This batch was proposed in the Phase 35 report and in CURRICULUM.md section 7. Phase 35 was merged as pull request #31.

**Method:** As in Phases 12 to 35. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Every new screen is looked at in both themes and at every width before the full check.

**Status:** approved by the product owner on 2026-12-24, without the folder tree block, which comes later. Folders are shown in tables of two columns, and the phase is content only.

## Decision for the product owner (answered: not now)

**A new kind of text block: a folder tree.** These lessons are about folders and the files in them, and so are most later lessons of this path. Today a lesson can only show folders in a table or a list, which loses what is inside what.

- **With it (recommended):** one small block, with a name, a short note and a depth for each line. It is a change to the app: the content model, `src/features/lesson/blocks.tsx`, the design system page and their tests. It needs no new package.
- **Without it:** the folders are shown in tables of two columns, and the phase stays content only.

## Constraints

- Content only. No change to the app, and no new dependency. ESLint, Zod and Next.js are already in the project.
- Existing lessons, addresses and saved progress stay as they are. New addresses: `feature-based-architecture`, `layers-and-data-access`, `routes-and-app-shell`, and the guide `features-or-layers`.
- All three lessons are short, with the five sections of the other short lessons. The playground has no folders with rules, no server and no routes, so there is no playground and no challenge. The lessons end at Proficient, and say so.
- Nothing is taught twice. Already taught:
  - `server-only`, keys, and choosing fields for the browser (The Server-Client Boundary)
  - asking where the data is shown, `cache`, and starting together (Fetching Data)
  - checking who asks inside a Server Function (Server Functions)
  - checking an answer with one schema, against a real server (Testing Strategy)
  - copies of server data (Server State and Client State)
  - what a layout that waits does to a page (Streaming), and `error.tsx` as a boundary (Error Boundaries)
  - loading code when it is wanted (Code Splitting)
- **Feature-Based Architecture** owns what belongs together: folders by subject, one entry for each feature, which way imports may point, and a rule that checks it.
- **Layers and Data Access** owns what a component should not know: addresses, the names the server uses, and what an answer like 409 means. One change on the server is then one change in the app.
- **Routes and App Shell** owns what stays while the address changes: which layout holds what, thin pages, the marked link, and the limits of a shell.
- **The guide** owns the choice, and how both work together. Its answer depends on the size of the app and on what changes most often.
- The lessons say what is a convention of ours and what is a rule of Next.js. Next.js does not prescribe how files are organised. Every sample names its folder in a comment on its first line, because the code view shows only the name of the file.
- No text names a planned lesson. The limits for recaps, tables, code lines and drawings are as in Phase 35.
- Example worlds not used before: a boat rental, a lost property office, a climbing hall, and a choir for the guide.

## Checked before planning

Tried on 2026-12-24 with Next.js 16.5.1, React 19.3.1, ESLint and Edge, in small apps and files that are removed again.

**One entry for each feature**

| What a client file imports | What happened |
| --- | --- |
| A small function, through `index.ts` of a feature with a list and a chart | The page also downloaded **the list**, which it never shows. The unused chart was left out |
| The same function, from its own file | Only the function was downloaded |
| Anything through an `index.ts` that also exports a `server-only` file | **The build stopped**, although the page did not use that file |
| The same, with the server part in a second entry, `server.ts` | The build worked |

- The ESLint rule `no-restricted-imports` with `@/features/*/*` reported a deep import, also of a type or in an `export … from`. **It missed the same file through a relative path (`../features/…`) and through `import()`.** So relative paths out of a folder need a rule of their own.
- Two files that import each other failed or worked **depending on which one was loaded first**: “Cannot access 'rentalKinds' before initialization”, or no error at all.

**Routes and shells**

- Moving between pages of one layout kept what was typed in it, and **the layout did not run again on the server**. A check of who is signed in that is only in a layout is therefore skipped at such a step. Each page or data function has to check for itself.
- A layout around some of the pages lost its state when the visitor left them. The layout above it kept its own.
- A `template.tsx` started again when the first part of the address below it changed, but not from `/boats` to `/boats/7`.
- `useSelectedLayoutSegments` also gives the name of a group: `(staff)`, `office`. `usePathname` does not.
- **Two root layouts** made the browser load the whole page again, and everything typed was lost. With them, an address that nobody knows showed the plain 404 page without a shell.
- `not-found.tsx` and `error.tsx` appeared inside the shell, which kept its state. Opened directly, those pages answered 404 and 500.

**Not checked:** a build with webpack, Cache Components, the Pages Router, other tools that check imports (such as `eslint-plugin-boundaries` or dependency-cruiser), React Router, and a large code base. The lessons say nothing about these as if it were seen.

**To be checked while writing:** the shell in a second build with exactly the lesson's files, the rules of the lesson run by ESLint against its own samples, and a renamed field in the data layer.

## The lessons and the guide

| | The problem | What it shows |
| --- | --- | --- |
| Feature-Based Architecture (short, advanced, recommended) | A boat rental's app has folders for components, hooks and utils. Adding a deposit to a booking touches files in six folders, and removing the old price list breaks the crew page | Folders by subject, one entry for each feature, a second entry for the server, imports that point one way, and an ESLint rule. What two features share, and when to repeat code instead |
| Layers and Data Access (short, advanced, recommended) | In a lost property office, nine components call `fetch`. The server renames `found_at`, and four of them show “Invalid Date” | One file for each kind of data that knows addresses and names, and gives the app its own type. Errors that say what happened. A rule as a plain function. When a layer is only a passage, and should go |
| Routes and App Shell (short, advanced, recommended) | A climbing hall's app draws its menu in every page. The search is emptied at every click, and the marked link is wrong | A shell in the layout, groups for the desk and for visitors, thin pages, a link that marks itself, errors inside the shell, and why the check of who is signed in does not belong in the layout |
| Feature-based or layered architecture (guide) | A choir's app with four screens grows to forty, and a second team joins | The same change in both. The questions: how many screens, who changes what, what changes most often, and whether the server's data is far from what the app needs. Often both: layers inside each feature |

## What could go wrong for a learner

- One `index.ts` that exports everything (Features, a mistake).
- A `shared` folder that everything ends up in (Features, a mistake).
- Two features that import each other (Features, a mistake).
- A layer that only passes calls on (Layers, a mistake).
- The names of the server in every component (Layers, discover).
- `catch` that turns every failure into an empty list (Layers, a mistake).
- The check of who is signed in, only in the layout (Routes, a mistake).
- A second root layout for a page that only looks a little different (Routes, a mistake).
- All the work of a screen inside `page.tsx` (Routes, a mistake).
- Folders for forty screens in an app with four (guide).

## Paths

- **Scalable React Architecture** opens with these three lessons of its nine. Provider Composition and Dependency Injection are next in it.
- The lessons stand in this order: Feature-Based Architecture, Layers and Data Access, Routes and App Shell.
- Related lessons: Feature-Based Architecture with Component API Design and Code Splitting; Layers and Data Access with Fetching Data, The Server-Client Boundary and Testing Strategy; Routes and App Shell with Children Composition, Streaming and Error Boundaries. The guide links to the first two lessons.

## Tasks

- **1. The folder tree block:** left for later, as the product owner decided.
- [x] **2. Feature-Based Architecture**
- [x] **3. Layers and Data Access**
- [x] **4. Routes and App Shell**
- [x] **5. The guide “Feature-based or layered architecture”**
- [ ] **6. Finish.** The path, related lessons, every new screen looked at in both themes and at every width, the full check, documents (PROGRESS, DECISIONS, CURRICULUM, README, and ADDING_A_LESSON when a new trap is found).

## Changes during the work

- **Feature-Based Architecture.** Its samples stand in real folders (`samples/app`, `samples/features`, `samples/shared`), with imports by relative path, because `@/` means this project here. The lint rules of the lesson also report relative paths past an entry, which the usual rule missed, and `rules.test.ts` runs them with ESLint over the lesson's own files. They do not see `import()`, nor two features that import each other through their entries; the lesson says both. Our own rule against `../` imports is off for these samples (`eslint.config.mjs`).
- **Layers and Data Access.** The world has a second fault beside the renamed date: a claim button that says “It is yours.” when the server answers 500. The third mistake is a data layer that returns sentences for the screen; the server's names in components are in the discover section. The rename was tried by changing `found_at` in `data/items.ts` alone: the app's items are then the same as before. `no-restricted-globals` with `fetch` reports the two old components and none of the new ones. The alias “Data Access Layer” stays with The Server-Client Boundary.
- **Routes and App Shell.** A Next.js build with the lesson's own files showed: the old pages emptied the search and marked “Members” on the classes page; the shell kept the search between its pages, at `/members/7` and around `error.tsx`, and lost it on the way to the prices. An unknown address showed the plain 404 page without the shell of the desk.
- **The check in the layout only is worse than planned for.** After signing out, a click still brought the page. And opened directly without a session, the answer was a redirect (307) with the names of the members in it, in 7 of 7 requests. With the check in the page, none of 4 had them. The lesson says so, and recommends the check in the function that gets the data. That last form was tested in a unit test, not in the build.
- Exporting a component from `page.tsx` does **not** stop the build in Next.js 16.5.1, so the lesson does not say it does.
- The address of a sample may not have brackets, so the folder `(desk)` is `desk` in the samples, and the first line of each file names the real folder.
- **The guide.** The same change is written in both structures, and a test follows the imports: three files in three folders, or the same three in one, with one file for the server in both. Apart from the imports, the code is the same. The guide page has a fixed heading, “Choose for your own component”, which fits a guide about a whole app less well. Changing it would be a change to the app, so it stays.
