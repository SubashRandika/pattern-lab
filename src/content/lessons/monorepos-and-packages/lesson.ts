import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'monorepos-and-packages',
  cast: { frame: ['workspaces'], square: ['wine'], circle: ['shop'], triangle: ['cellar'], bar: ['labels'], ring: ['exports'] },

  recap: {
    idea: 'Several packages in one repository: a change and everything that depends on it are one pull request. Each package still says what it needs and what it shows.',
    sample: 'recap.ts',
    use: ['A change often has to go through several repositories', 'Several apps share code that your own teams write'],
    avoid: ['There is one app. Folders are enough', 'People outside need the package on their own schedule'],
    remember: [
      'Name everything that you import, or it works only by chance.',
      '`*` and `private` for your own packages, so that npm takes the folder.',
      'npm does not sort the work. References in TypeScript do.',
      'A repository is not a border. Each package needs an entry.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A winery sells its wine in an online `shop`. An app for the `cellar` prints the labels, and a tablet stands beside the bottles at tastings. All three show prices, and the sum with its discount is in a package, `@hillside/wine`. Each of the four has a repository of its own.' },
    { type: 'evolution', steps: [
      { label: '1. Four repositories', note: 'The discount has a mistake. The repair is **one line**, and it takes a release and four pull requests: one for the package, and one for each app. The cellar is a whole version behind, and the tablet was forgotten. On Saturday, it still shows the old price.', sample: 'before.ts', marks: [16, 16] },
      { label: '2. One repository', note: 'Everything moves into one repository, with a folder for each. Now the repair and its three apps are one pull request. For some months, everybody is happy.', sample: 'root-package.ts', marks: [5, 5] },
      { label: '3. The shop stops', note: 'One Monday, the shop does not start: “Cannot find package tiny-dates”. **Nobody has changed the shop.** The cellar app had stopped using this library. The shop had imported it all the time, and never named it.', sample: 'apps/shop/src/opening.tsx', marks: [1, 1] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Between repositories, a change is slow.** Each step waits for a release, and somebody forgets the last one.',
      '**Inside one repository, everything is near.** A package can use what it never asked for, and nobody notices.',
      '**The work has an order now.** What needs the wine has to wait for the wine.',
    ] },
    { type: 'prose', text: 'One repository makes a change easy. What do you have to add, so that the packages stay packages?' },
  ],

  concept: [
    { type: 'prose', text: 'A **monorepo** is one repository with several packages and apps. It is not one app: the shop and the tablet are still built and released on their own. It only means that they share one history, and that one pull request can change all of them.' },
    { type: 'heading', text: 'What a workspace does' },
    { type: 'prose', text: 'npm calls each of these folders a **workspace**. The file at the top lists them, and one `npm install` does it for all:' },
    { type: 'list', items: [
      '**It links your packages.** `node_modules/@hillside/wine` is a link to the folder. A change in it is in the shop at once, without a release.',
      '**It writes one lock file.** Everybody who installs gets exactly the same files.',
      '**It puts libraries at the top**, where all packages find them. Also those that did not ask.',
    ] },
    { type: 'prose', text: 'A package for your own apps can stay simple. Its entry points to the TypeScript source, and each app builds it along with its own code:' },
    { type: 'code', sample: 'packages/wine/package-json.ts', marks: [5, 7] },
    { type: 'prose', text: 'So there is no build of the package that somebody could forget. This worked in our tests with Vite, esbuild, and Next.js 16. If a build of Next.js does not accept such a package, name it in `transpilePackages`.' },
    { type: 'heading', text: 'What it hides' },
    { type: 'table', head: ['What happens', 'Why nobody sees it'], rows: [
      ['You use a library that you did not name', 'Another app named it, and it is at the top'],
      ['You get another version than you think', 'You get the one that npm put at the top'],
      ['Your version does not fit your own package', 'npm looks for it on the internet'],
      ['Work runs in the wrong order', 'The result of last time is still there'],
    ] },
    { type: 'prose', text: 'The first two have one cure: **each package names everything that it imports**. One lock file does not mean one version. In our test, two apps asked for two versions of a library, and got both. With `react`, this ends in two copies, and hooks that fail. So agree on one version for the whole repository.' },
    { type: 'heading', text: 'The order of the work' },
    { type: 'prose', text: '`npm run build --workspaces` goes through the folders as they are listed, and inside `packages/*` by the alphabet. It does not ask who needs whom. TypeScript does, when you tell it with `references`. Then `tsc -b` checks the wine first and the shop second, and skips what has not changed:' },
    { type: 'code', sample: 'tsconfigs.ts', marks: [15, 23] },
    { type: 'heading', text: 'Do only what is needed' },
    { type: 'prose', text: 'With twenty packages, nobody wants to test all of them for each change. The question is always the same: **who needs what I changed?** The answer is in the `package.json` files, if they are honest:' },
    { type: 'code', sample: 'affected.ts', marks: [4, 12] },
    { type: 'prose', text: 'Tools such as Turborepo and Nx are built on this idea. They also keep the results of work that was done before. You need them when waiting becomes a problem, and not on the first day.' },
    { type: 'heading', text: 'A repository is not a border' },
    { type: 'prose', text: 'All files are there, so anybody can import any of them with enough dots. `exports` closes the name: `@hillside/wine/src/price` is an error. The path with dots stays open, and needs a lint rule. The rules are those of any package, also when its only users sit in the next room.' },
    { type: 'heading', text: 'One repository or several?' },
    { type: 'table', head: ['One', 'Several'], rows: [
      ['A change often reaches several packages', 'They hardly ever change together'],
      ['Your own teams use the packages', 'People outside use them'],
      ['Everybody may see all the code', 'Some may not'],
      ['Somebody looks after the common tools', 'Each team wants tools of its own'],
    ] },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**You cannot stay behind.** Who changes a package has to repair all apps in the same pull request. That is the point, and it is work.',
      '**The checks get slower** with each package, until you run only what is needed.',
      '**A mistake in the common setup stops everybody.**',
    ] },
    { type: 'callout', title: 'Pattern or tool?', text: 'A monorepo is an **architecture approach**, a decision about where code lives. Workspaces belong to npm, and pnpm and Yarn have them too. References belong to TypeScript. React has no part in this, except that there should be one copy of it. We tried npm 10, and none of the other tools.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Component Library Architecture** is about a package that goes out to others: its build, its versions, and what the app brings.',
      '**Modular Frontend Architecture** draws borders inside one app. Do this first: a package is a module that is hard to move.',
      '**Feature-Based Architecture** explains entries, and a lint rule for imports.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'The top of the repository', sample: 'root-package.ts',
      notes: [
        { lines: [4, 4], text: 'npm wants this for the file at the top. It is no package, and should never be published.' },
        { lines: [5, 5], text: 'Two folders: what others use, and what is released.' },
        { lines: [8, 8], text: '`--if-present` leaves out packages without tests. Otherwise the first of them is an error.' },
      ],
    },
    {
      stage: 'improved', title: 'A package for your own apps', sample: 'packages/wine/package-json.ts',
      notes: [
        { lines: [4, 5], text: 'The version can stay for ever. `private` keeps npm from publishing the package by accident.' },
        { lines: [7, 7], text: 'One entry, and nothing else has a name. It points to the source, so there is nothing to build.' },
      ],
    },
    {
      stage: 'recommended', title: 'An app that names what it uses', sample: 'apps/shop/package-json.ts',
      notes: [
        { lines: [7, 7], text: 'A star fits every finished version, so npm takes the folder. pnpm and Yarn write `workspace:*`, which fails when there is no such folder. npm 10 does not know it.' },
        { lines: [8, 8], text: 'The cellar uses it too. It does not matter: the shop imports it, so the shop names it.' },
      ],
    },
    {
      stage: 'typescript', title: 'One check for all', sample: 'tsconfigs.ts',
      notes: [
        { lines: [2, 4], text: 'Each package writes only its types, and a note of what it has checked. The apps make the JavaScript.' },
        { lines: [19, 19], text: 'The shop needs the wine. When `priceOf` gets a new parameter, `tsc -b` shows the error in the shop, in the same pull request.' },
      ],
    },
    {
      stage: 'real-world', title: 'Who needs what I changed?', sample: 'affected.ts',
      notes: [
        { lines: [6, 6], text: 'A `Set` also visits what you add while you walk through it. So a change of the wine reaches `labels`, and then the `cellar`.' },
        { lines: [8, 8], text: 'It believes the `package.json`. If the shop does not name the wine, nobody tests the shop.' },
      ],
    },
  ],

  mistakes: [
    { title: 'Using what you did not name', kind: 'implementation', wrong: 'mistake-unnamed-wrong.ts', right: 'mistake-unnamed-right.ts', why: 'The shop finds `tiny-dates` at the top, because the cellar asked for it. In our test it even got version 2, which it had never seen. When the cellar stops using it, the shop breaks. This is called a **phantom dependency**. Name what you import.' },
    { title: 'Trusting the order of the folders', kind: 'assumption', wrong: 'mistake-order-wrong.ts', right: 'mistake-order-right.ts', why: 'With `apps/*` first, the shop is built before the wine. On your computer it works, because the wine is still there from yesterday. On a fresh one it fails. For a few packages, write the order down. Better still, use sources that need no build, and let `tsc -b` find the order.' },
    { title: 'A version that does not fit', kind: 'assumption', wrong: 'mistake-version-wrong.ts', right: 'mistake-version-right.ts', why: 'The wine is version 2, and the shop asks for 1. npm does not say so. **It asks the public registry** for a package with this name. At best, there is none. But whoever owns the name there decides what you install. A slip in the name does the same. Use a star, and a scope such as `@hillside` that belongs to you on the registry.' },
    { title: 'Reaching into a package', kind: 'maintainability', wrong: 'apps/shop/src/mistake-inside-wrong.ts', right: 'apps/shop/src/mistake-inside-right.ts', why: 'It works, and no `package.json` knows about it. Move `price.ts`, and the shop breaks. The script that looks for affected packages does not find it either. Import by the name, and let a lint rule forbid paths that lead into `packages`.' },
  ],

  assessment: [
    { id: 'what', kind: 'single', objective: 0, prompt: 'What does a monorepo change?', options: [
      { text: 'One pull request can change a package and all apps that use it', correct: true, because: 'They share a repository and its history. Nothing has to be released in between.' },
      { text: 'All apps are released together', correct: false, because: 'They can be, but nobody has to. Each app has its own build.' },
      { text: 'All packages use the same version of every library', correct: false, because: 'Two apps can ask for two versions, and npm installs both.' },
      { text: 'The apps become smaller', correct: false, because: 'What a visitor downloads depends on the build, not on the repository.' },
    ] },
    { id: 'phantom', kind: 'scenario', objective: 1, prompt: 'The shop imports a library that is not in its `package.json`. All tests pass. What do you do?', options: [
      { text: 'Name it in the `package.json` of the shop', correct: true, because: 'It works only as long as somebody else asks for it, and in the version that they want.' },
      { text: 'Nothing. npm has found it', correct: false, because: 'It has found it by chance. The next change in another app can take it away.' },
      { text: 'Name it in the `package.json` at the top', correct: false, because: 'Then it stays, but nobody knows who needs it. When the shop moves, it is missing again.' },
      { text: 'Import it with the path into `node_modules`', correct: false, because: 'It breaks as soon as npm puts it somewhere else.' },
    ] },
    { id: 'version', kind: 'spot-bug', objective: 1, prompt: 'On a new computer, `npm install` asks the public registry for `@hillside/wine`, although the folder is there. Which line is the reason?', sample: 'question-spot.ts', line: 6, because: 'The folder has version 2.0.0, and `^1.4.0` allows no version 2. So npm looks for one that fits, on the internet. `*` always takes the folder.' },
    { id: 'affected', kind: 'predict', objective: 2, prompt: 'Somebody changes `labels`. What is `answer`?', sample: 'question-affected.ts', options: [
      { text: '`labels` and `cellar`', correct: true, because: 'Only the cellar needs the labels, and nobody needs the cellar.' },
      { text: '`labels` and `wine`', correct: false, because: 'The labels need the wine, not the other way round. The wine has not changed.' },
      { text: '`labels`, `cellar` and `printer`', correct: false, because: 'The cellar needs the printer too. But the printer does not need anything.' },
      { text: 'All five', correct: false, because: 'The shop, the wine and the printer do not use the labels.' },
    ] },
    { id: 'order', kind: 'boolean', objective: 2, prompt: '`npm run build --workspaces` builds a package before the packages that need it.', answer: false, because: 'npm takes them as they are listed, and by the alphabet inside a folder. If it works, it is luck, or a result of last time.' },
    { id: 'border', kind: 'scenario', objective: 1, prompt: 'The tablet needs the function `discount`. It is in `packages/wine/src/price.ts`, and the entry does not export it. What do you do?', options: [
      { text: 'Ask whether others should have it. If so, export it from the entry', correct: true, because: 'It becomes a promise that the team knows about, and the import has a name.' },
      { text: 'Import it with a relative path. It is the same repository', correct: false, because: 'It works, and no `package.json` says that the tablet needs the wine.' },
      { text: 'Copy the function', correct: false, because: 'Then there are two discounts. One of them will be wrong at a tasting.' },
      { text: 'Take the `exports` out of the package', correct: false, because: 'Then every file is open to everybody.' },
    ] },
    { id: 'several', kind: 'scenario', objective: 0, prompt: 'Your team has written a small date library. Forty companies use it, and none of your apps does. Where does it live?', options: [
      { text: 'In a repository of its own', correct: true, because: 'It never changes together with your apps, and people outside want to see it and report problems.' },
      { text: 'In the monorepo, so that everything is in one place', correct: false, because: 'It would wait for the checks of apps that do not use it, and others could not see it alone.' },
      { text: 'In the folder of one app', correct: false, because: 'Then it cannot be released.' },
      { text: 'As a copy in each of the forty companies', correct: false, because: 'A repair would never reach them.' },
    ] },
  ],

  references: [
    { title: 'npm: Workspaces', url: 'https://docs.npmjs.com/cli/using-npm/workspaces' },
    { title: 'TypeScript: Project references', url: 'https://www.typescriptlang.org/docs/handbook/project-references.html' },
    { title: 'Next.js: transpilePackages', url: 'https://nextjs.org/docs/app/api-reference/config/next-config-js/transpilePackages' },
    { title: 'Node.js: Package entry points', url: 'https://nodejs.org/api/packages.html#package-entry-points' },
  ],
}
