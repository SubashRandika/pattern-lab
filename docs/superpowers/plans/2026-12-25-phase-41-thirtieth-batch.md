# Phase 41: Thirtieth Batch of Lessons

**Goal:** Publish Plugin Architecture, Modular Frontend Architecture, Monorepos and Packages, and Micro-Frontends. They complete the path Scalable React Architecture, and with it the lesson map: 98 of 98 lessons, 12 of 12 guides, and 15 of 15 paths.

**Spec:** CLAUDE.md sections 5, 6 and 14, and the definition of done in CURRICULUM.md. This batch was proposed in the Phase 40 report and in CURRICULUM.md section 7. Phase 40 was merged as pull request #36.

**Method:** As in Phases 12 to 40. One lesson after another: samples first, then tests of every claim, then the text, and a commit for each. Every new screen is looked at in both themes and at every width before the full check.

**Status:** approved by the product owner on 2026-12-25. All tasks are done, the full check passed, and the phase was merged as pull request #37.

## Constraints

- Content only. No change to the app, and no new dependency. esbuild, Vite, TypeScript, ESLint and Playwright are already in the project, and npm comes with Node.js.
- Existing lessons, addresses and saved progress stay as they are. New addresses: `plugin-architecture`, `modular-frontend-architecture`, `monorepos-and-packages`, `micro-frontends`.
- All four lessons are for **experts**, so the trade-offs matter more than the code. Each says when the answer is “not yet” or “not at all”.
- **Plugin Architecture** is a full lesson with all nine sections. Its challenge checks what the learner's code does.
- **The other three** are short, with the five sections of the other short lessons. The playground has no packages, no separate builds and no second app. They end at Proficient, and say so.
- Their standing: Plugin Architecture and Micro-Frontends are **situational**. Modular Frontend Architecture and Monorepos and Packages are situational too, since a small app needs neither.
- Tests of npm run **offline**, always. The invented package names of a sample must never be asked for on the public registry.
- Nothing is taught twice. Already taught:
  - folders by subject, one entry for each, and a lint rule for imports (Feature-Based Architecture)
  - what a component may know about the server (Layers and Data Access)
  - choosing one service from above (Dependency Injection), and telling without knowing who listens (Observer and Pub/Sub)
  - choosing a component by a value (Dynamic Component Composition), and an error boundary (Error Boundaries)
  - a store outside React (External Stores), and loading code later (Code Splitting)
  - `exports`, peer dependencies, the build of a package and its versions (Component Library Architecture)
  - something foreign in an element of its own (Third-Party Widgets)
- **Plugin Architecture** owns an app that others extend without changing it: the contract, the registry, the places, and what happens when a plugin is bad.
- **Modular Frontend Architecture** owns a large app that is still **one** app: where one module ends, what modules promise each other, how the app is put together from them, and how to see that the borders hold.
- **Monorepos and Packages** owns several packages in **one repository**: what a workspace does, what it hides, and the order of the work.
- **Micro-Frontends** owns parts that are **released separately** and meet in the browser: what that costs, and the simpler ways to get most of it.
- Module Federation, Turborepo, Nx and pnpm are named as tools for an idea that is shown without them. They are not installed, so nothing is claimed about them that was not tried.
- No text names a planned lesson. The limits for recaps, tables, code lines and drawings are as in Phase 40.
- Example worlds not used before: a greenhouse, a theme park, a winery, and a cruise ship.

## Checked before planning

Tried on 2026-12-25 with React 19.3.1, TypeScript 6.0.3, esbuild 0.28.2, npm 10.9.9, Node.js 22.23.4 and Edge, in temporary files that are removed again.

**Plugins**

| What | What happened |
| --- | --- |
| One plugin throws while rendering, without a boundary | The whole page is gone |
| One boundary around all plugins | All plugins are gone |
| **A boundary for each plugin** | Only the bad one is gone. The same for an error in an effect, and for a file that does not load |
| An error in a click | The boundary does not see it, and the plugin stays |
| **`plugin.render()` called as a function**, then one plugin more | “Rendered more hooks than during the previous render” |
| A plugin pushed into an ordinary array | The page did not change, without a word |
| A list that is copied in `getSnapshot` | “Maximum update depth exceeded” |
| A plugin registered in an effect without a cleanup, in Strict Mode | It was there twice |
| Two plugins with the same name | Both were drawn, with an error about equal keys |

**Modules**

- Two modules that import each other gave “North lift takes **undefined**”, without an error. Which of the two was wrong depended on **which one the app imported first**.

**npm workspaces**

| What | What happened |
| --- | --- |
| `npm install` | A link to each package. A change in a package was seen at once, without a build or a release |
| **The shop uses `tiny`, which only another package names** | It worked. When that package stopped using it, the shop broke: “Cannot find package 'tiny'” |
| **`npm run build --workspaces`** | **The shop was built before the package that it needs.** npm does not sort them |
| `npm test --workspaces`, with a package that has no tests | An error. `--if-present` leaves it out |
| **The shop wants version 1, and the package is now version 2** | **npm asked the public registry for the package** |
| `tsc -b`, with references | The package first, then the shop. The second time, nothing was built. A breaking change was an error in the shop |

The registry question is also a matter of security: whoever owns that name on the registry decides what is installed.

**Micro-frontends**, as two bundles that meet in Edge

| What | What happened |
| --- | --- |
| Each with a React of its own, and the host renders the other's component | “Cannot read properties of null (reading 'useState')” |
| Each with a React of its own, and the host calls `mount(element, props)` | It worked, and new props kept its state |
| One React for both, through an import map | The component worked, and saw the host's context |
| One React, but `mount` | It worked. **The context did not go through**, because it is another root |
| Size of the small part, compressed | **68 KB with a React of its own, 0.3 KB without** |
| The other server is down | `import()` fails. When it was back, a second try worked without a reload |
| Two `.btn` rules | The later one won in both parts. In a shadow root, neither arrived |

**Not checked:** Module Federation, single-spa, Next.js Multi-Zones, Turborepo, Nx, pnpm, Yarn, and other browsers. What the lessons say about them comes from documentation as far as known, and they say so where it matters.

**To be checked while writing:** plugins that load later and their order; types for the places of a plugin; a lint rule for modules that import each other; `transpilePackages` in a small Next.js build outside the project; one lockfile and two versions of a library; an `<iframe>` as the strongest border.

## The lessons

| | The problem | What it shows |
| --- | --- | --- |
| Plugin Architecture (full, expert, situational) | A greenhouse has a control panel, and each maker of a sensor wants a tile on it. The panel has a `switch` with 14 cases, and a new maker has to wait for the next release. Then one maker's tile throws, and nobody can close the roof | The contract: what a plugin gives, and what it gets. A registry that React follows. Named places. A boundary for each plugin. A plugin is a component, never a function that you call. Trust: a plugin runs with all rights of the page. When a list in the code is enough. **Visualization:** a plugin joins, is drawn, fails and leaves, and what React runs each time. **Challenge:** build the registry and the place, so that bad, late and leaving plugins do no harm |
| Modular Frontend Architecture (short, expert, situational) | A theme park has one app for tickets, rides and restaurants. All of them share the type `Visitor`, which has 41 fields by now. A change for the restaurants stops the ticket desk | Where a border belongs: where a word changes its meaning. A module gives a small description of itself, with its routes, menu entry and contract, and the app is a list of modules. Small types of its own in place of one shared type. Modules that import each other. How to see the borders in numbers: what changes together, and who imports whom. When a feature folder is enough |
| Monorepos and Packages (short, expert, situational) | A winery has a shop, an app for the cellar and a tablet for tastings, in three repositories. A repaired price needs three pull requests and two releases, and the tablet still shows the old one | What a workspace does. One change in one pull request. What it hides: a library that you use and do not name, the order of the work, and a version that goes out to the registry. References in TypeScript. Building only what changed, and why larger tools exist. A repository is not a border: packages still need an entry each. When several repositories are right |
| Micro-Frontends (short, expert, situational) | A cruise company has four teams, and one release a week for all of them. A team wants to release its restaurant page alone. The first try loads four copies of React, and the cabin page dies with an error about `useState` | What “released separately” costs. Four ways, from the simplest: a link to another app, a package, a part that is loaded in the browser, a frame. The contract `mount`, `update` and `unmount`. One React or several. What does not go through: context, styles, and errors. What the page shows when a part is missing. The first question: is it the code that slows the teams down, or the release? |

## What could go wrong for a learner

- A plugin called as a function, or made while rendering (Plugin Architecture, a mistake).
- One boundary around everything (Plugin Architecture, discover and a mistake).
- A plugin system for three parts of one's own (Plugin Architecture, a mistake).
- A plugin taken for safe because it has a boundary (Plugin Architecture, a mistake and a question).
- One type for the whole company (Modular Frontend Architecture, discover and a mistake).
- Modules that import each other, and `undefined` far away (Modular Frontend Architecture, a mistake).
- Modules cut by kind of file, or one for each screen (Modular Frontend Architecture, a mistake).
- A library used and not named (Monorepos and Packages, a mistake).
- A build in the order of the folders (Monorepos and Packages, a mistake).
- A monorepo taken for one app, with imports into the inside of a package (Monorepos and Packages, a mistake).
- Micro-frontends for one team (Micro-Frontends, a mistake).
- Rendering a foreign component with another React (Micro-Frontends, discover and a mistake).
- A page that fails because one part does not load (Micro-Frontends, a mistake).

## Paths

- **Scalable React Architecture** is complete with nine lessons, in the order of the lesson map. A learner who had completed its five has four more to do, and the achievement “Learning path completed” can go until then. This is a known issue of the app.
- Related lessons: Plugin Architecture with Dependency Injection, Dynamic Component Composition, External Stores and Error Boundaries; Modular Frontend Architecture with Feature-Based Architecture and Layers and Data Access; Monorepos and Packages with Component Library Architecture and Modular Frontend Architecture; Micro-Frontends with Third-Party Widgets, Routes and App Shell and Monorepos and Packages. The nearest of them link back.
- No new guide. The four approaches to a large app are compared inside Micro-Frontends, since each lesson is one step further than the one before.

## Changes during the work

- **Plugin Architecture.** When a tile throws, React tries it several times before it asks the boundary, so that step of the visualization makes no claim about what runs. Its test checks the result.
- The panel does not register its plugins. The first version did, and the text beside it said that the panel names no maker. A second file, `desk.tsx`, does it now, and simulates the sensors.
- The registry refuses a second plugin with the same id, and sorts by name. Both were open in the plan (what happens with equal keys, and the order of plugins that load later).
- The hints of a playground have to fit into a window of 760 pixels. If they do not, their panel scrolls, and nobody can reach it with the keyboard. This lesson has shorter hints. The app could make the panel focusable, which is a change for the product owner to decide.
- **Modular Frontend Architecture.** Feature-Based Architecture already teaches two folders that import each other, with the error that plain modules give. This lesson adds what a build does with the same code: with esbuild and Vite it runs, and prints `undefined`. A test builds it in both orders. The way out is new too: a module says what it needs, and the app gives it.
- The lint rule for modules that import each other became a short script that finds a circle, because the rule for imports is taught in Feature-Based Architecture.
- The lesson is in the exception for `../` in `eslint.config.mjs`, like the other lessons whose samples have folders.
- **Monorepos and Packages.** The winery has four repositories and not three, since the package for the prices has one too.
- npm runs the work of `--workspaces` in the order of the list, and inside a folder by the alphabet. It never looks at the dependencies.
- Next.js 16 built the TypeScript source of a linked package with and without `transpilePackages`. The lesson names the option only as a way out.
- A library that is not named can also be there in another version: the shop got version 2, which only the cellar had asked for.
- The tests make real repositories in a temporary folder, with npm offline and a registry address where nobody answers. They remove the `npm_*` variables of the npm that started them, or the inner npm works in the wrong folder. Their time limit is three minutes, because npm is slow on a busy computer.
- pnpm, Yarn, Turborepo and Nx are named and were not tried. The lesson says so.
- This lesson is in the exception for `../` in `eslint.config.mjs` as well.
- **Micro-Frontends.** The page has three teams and not four. A package is not one of the ways, because the page has to be released again before anybody sees it. So the lesson shows three: a link, a part and a frame.
- The contract got a third argument, `onError`. A part has a root of its own, and an error boundary of the page does not catch what it throws while it draws.
- Next.js ships its documentation in `node_modules/next/dist/docs`. It can be read without the internet, and it covers Multi-Zones and `transpilePackages`.
- Multi-Zones were tried once with two small Next.js apps: one rule in the main app and `basePath` in the other. The page loaded anew and its script worked. There is no lasting test for this.
- Playwright adds the header for other addresses to every answer that it makes up. The test for a server that does not allow the page uses a real server.
- The small part is 68 KB with a React of its own and 0.4 KB without, since it also reports errors. Module Federation is named and was not tried.
- This lesson is in the exception for `../` too.

## Left for later

- The folder tree block. It would help Modular Frontend Architecture and Monorepos and Packages most, but it is a change to the app, and the product owner has put it off. The lessons show folders as text and file names in comments, as those of Phase 36.
- What comes after the lesson map is complete. The recommendations in DELIVERY.md, such as trying the app with a few learners, are the place to begin. The report of this phase makes a proposal.

## Tasks

- [x] **1. Plugin Architecture**, with its visualization, playground and challenge
- [x] **2. Modular Frontend Architecture**
- [x] **3. Monorepos and Packages**, with tests that run npm offline
- [x] **4. Micro-Frontends**, with a browser test of two apps that are built separately
- [x] **5. Finish.** The path, related lessons, every new screen looked at in both themes and at every width, the full check, documents (PROGRESS, DECISIONS, CURRICULUM, README, and ADDING_A_LESSON when a new trap is found).
