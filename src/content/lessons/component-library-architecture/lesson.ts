import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'component-library-architecture',
  cast: { frame: ['TillApp', 'ShopPage', 'StaffPage'], square: ['@corner/ui'], circle: ['react'], triangle: ['RegionProvider'], bar: ['PriceTag'], ring: ['RegionContext'] },

  recap: {
    idea: 'A library is half a program: the app brings the other half. Say what the app must bring, open a few entries, build file by file, and try the package as an app would.',
    sample: 'recap.ts',
    use: ['Several apps with their own releases need the same components', 'You cannot change all the pages yourself'],
    avoid: ['One app uses the components. A folder with one entry is enough'],
    remember: [
      '`react` is a peer dependency. A second copy breaks the first hook.',
      'A context may exist only once, also when there are several entries.',
      '`exports` names what apps may import. The rest is yours.',
      'A new value can break a page, whether it goes in or comes out.',
      'Test the package, and not its sources.',
    ],
  },

  discover: [
    { type: 'prose', text: 'Corner Pharmacy has three apps: a till, a shop and an app for the staff. All of them need prices, a counter for tablets, and a choice between the counter and the courier. So you put these components into a package, `@corner/ui`. On its own test page, everything works.' },
    { type: 'evolution', steps: [
      { label: '1. The till shows nothing', note: '`TillApp` installs the package, and fails at the first hook: “Cannot read properties of null”. The build put **a second `react` into the package**. The app draws the page with its own copy, and the components ask the other one, which knows nothing about this page.', sample: 'build-1.ts', marks: [5, 6] },
      { label: '2. The shop shows the wrong money', note: 'With `external`, `react` stays outside, and the till works. But `ShopPage` in Zurich shows **4.50 EUR**, although `RegionProvider` says Switzerland. The build made two files, and each has **its own `RegionContext`**. There is no error.', sample: 'build-2.ts', marks: [5, 7] },
      { label: '3. A small release stops the staff', note: 'You add lockers as a third place to collect a medicine, and call it version 2.1. `StaffPage` no longer builds: it has never heard of lockers. **You only added something.**', sample: 'staff-page.tsx', marks: [6, 9] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**You do not build the app.** Its bundler, its `react` and its settings meet your package for the first time there.',
      '**You do not see the pages.** They may use anything that they can reach.',
      '**Each app takes a new version when it wants to.** A mistake stays out there for weeks.',
    ] },
    { type: 'prose', text: 'None of the components has a mistake. The mistakes are in the box they came in.' },
  ],

  concept: [
    { type: 'prose', text: 'A component library is a program without its other half. The app has the other half: `react`, a bundler and the pages. The **architecture of a library** is what you decide about the border: what the app brings, what it may import, what you send, and what a new version may change.' },
    { type: 'heading', text: 'What the app brings' },
    { type: 'table', head: ['In package.json', 'It means'], rows: [
      ['`peerDependencies`', 'The app brings it, and there is only one. For `react`, and for everything that shares a context with the app'],
      ['`dependencies`', 'It is installed with the library. For small helpers of your own'],
      ['`devDependencies`', 'Only you need it, to build and to test'],
    ] },
    { type: 'prose', text: 'Hooks work only when the component and the renderer share one `react`. Name a wide range, such as every version 19: a narrow one forces the apps to update when you do.' },
    { type: 'heading', text: 'What the app may import' },
    { type: 'prose', text: 'The field `exports` lists the entries. A file that is not listed cannot be imported, so you can rename, split or remove it at any time.' },
    { type: 'code', sample: 'package-json.ts', marks: [7, 10] },
    { type: 'prose', text: 'Start with one entry. Add another for something that few pages need, or that belongs in another place, as `RegionProvider` belongs in the layout. Whatever an entry exports is a promise. **Component API Design** is about making such a promise.' },
    { type: 'heading', text: 'What you send' },
    { type: 'prose', text: 'An app has a bundler already, so a library seldom needs one. TypeScript alone can turn each source into one JavaScript file and one file of types. That solves three problems at once:' },
    { type: 'list', items: [
      '**One context.** Both entries import the same `region.js`, so there is only one `RegionContext`.',
      '**`\'use client\'` stays where it was.** When our tests put everything into one file, the line was gone, and a Next.js build stopped with “createContext is not a function”.',
      '**The app can leave out the rest.** It takes the files it needs.',
    ] },
    { type: 'prose', text: 'The last point needs your help. The file of `StockChart` splits a text into days as soon as it is loaded. A bundler cannot know whether that matters, so in our tests a page that wanted only `PriceTag` got the chart too. `sideEffects: false` is your word that loading a file does nothing else. Then the chart stayed out. Do not give it if a file changes something outside itself when it is loaded.' },
    { type: 'heading', text: 'Which number a change needs' },
    { type: 'prose', text: 'A version has three numbers. The first says that pages may break, the second that something is new, and the third that something is repaired. To choose, ask which way a value travels:' },
    { type: 'table', head: ['Change', 'What a page may notice', 'Number'], rows: [
      ['A new prop that can be left out', 'Nothing', 'Second'],
      ['A new value that **comes out** of a callback', 'A function that knows only the old ones no longer fits', 'First'],
      ['A new value that **goes in** through a prop', 'A table with an entry for each value has a gap', 'Second, and say it in the notes'],
      ['Fewer values that go in, or a new required prop', 'An error at each use', 'First'],
      ['`react` 19 becomes the oldest version', 'An app with 18 no longer fits', 'First'],
    ] },
    { type: 'prose', text: 'The third row is a decision, and not a fact. Most pages only give the prop a value, and nothing happens to them. Write down what your library promises, so that nobody has to guess.' },
    { type: 'heading', text: 'Try it as an app would' },
    { type: 'prose', text: 'Your own test page imports the sources, so it cannot see any of these mistakes. Keep a tiny app beside the library that **installs** the package, and run it before each release.' },
    { type: 'heading', text: 'When is this worth it?' },
    { type: 'table', head: ['A package', 'A folder with one entry'], rows: [
      ['Several apps, with releases of their own', 'One app, however large'],
      ['Another team depends on you', 'You can change every page yourself'],
      ['Someone looks after it', 'Nobody has time for releases and questions'],
    ] },
    { type: 'callout', title: 'Pattern or tool?', text: 'This is an **architecture approach**. `exports` and `peerDependencies` belong to Node.js and npm, and `sideEffects` is an agreement between bundlers. React adds two rules: one copy of `react`, and `\'use client\'` at the top of a file.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Component API Design** is about the promise that each component makes.',
      '**Feature-Based Architecture** uses entries inside one app.',
      '**Bundles and Assets** shows how to see what a page downloads.',
      '**Server and Client Components** explains what `\'use client\'` does.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'The entry', sample: 'ui/src/index.ts',
      notes: [
        { lines: [2, 5], text: 'Each name is listed. With `export *`, a helper could slip out, and become a promise.' },
        { lines: [2, 2], text: 'The file is `dose-counter.tsx`, but the import ends in `.js`: that is its name after the build. With `nodenext`, TypeScript insists on the ending.' },
        { lines: [3, 3], text: 'The type goes out too, so that a page can name the places.' },
      ],
    },
    {
      stage: 'improved', title: 'The package', sample: 'package-json.ts',
      notes: [
        { lines: [6, 6], text: 'Only the built files are sent. The sources and the tests stay with you.' },
        { lines: [7, 10], text: 'Two entries. TypeScript finds the types beside each file, because they have the same name.' },
        { lines: [11, 11], text: 'Your word that no file does anything but export. Only then can a bundler leave files out.' },
        { lines: [12, 13], text: 'The app brings `react`. You need it as well, to build and to test, so it stands in both places.' },
      ],
    },
    {
      stage: 'recommended', title: 'The build', sample: 'tsconfig-json.ts',
      notes: [
        { lines: [4, 5], text: 'One file goes in, one comes out. There is no bundler, so nothing is copied twice, and `\'use client\'` stays at the top.' },
        { lines: [6, 6], text: 'The rules of Node.js, which are strict about names of files. In our tests, the result also worked in esbuild, Vite and Next.js.' },
        { lines: [9, 9], text: 'Writes the types as `.d.ts` files. CSS files are not copied: that needs one more command.' },
      ],
    },
    {
      stage: 'real-world', title: 'A check before each release', sample: 'check-package.tsx',
      notes: [
        { lines: [3, 4], text: 'The names of the package, as in every app. `npm pack` makes the file that would be published, and the small app installs it.' },
        { lines: [6, 11], text: 'A hook, and a context across two entries: the two things that broke. With the first build of this lesson, it fails here.' },
        { lines: [12, 12], text: 'With the second one, it fails here. The components were right both times.' },
      ],
    },
  ],

  mistakes: [
    { title: 'Everything in one file', kind: 'implementation', wrong: 'mistake-one-file-wrong.ts', right: 'tsconfig-json.ts', why: 'One file looks tidy, and in an app without Server Components it works. But the build drops `\'use client\'`, and the file cannot say it for some components only. In our test, a Next.js page that imported it no longer built. Build file by file.' },
    { title: 'Every file can be imported', kind: 'maintainability', wrong: 'mistake-open-wrong.ts', right: 'mistake-open-right.ts', why: 'Without `exports`, a page can import `dist/region.js` and use `useRegion`, which you never meant to give away. Rename the file, and the page breaks in a release that repaired something. With `exports`, the page gets an error on the first day, and asks you.' },
    { title: '“I only added something”', kind: 'assumption', wrong: 'mistake-added-wrong.tsx', right: 'mistake-added-right.tsx', why: 'The new place comes out of `onChoose`, and `StaffPage` has no answer to it. TypeScript finds it. In a page without types, the plan would get `undefined` minutes. Let pages ask for the new thing: without `onLocker`, there is no locker, and nothing changes for them.' },
    { title: 'A test page that uses the sources', kind: 'assumption', wrong: 'ui/mistake-source-wrong.tsx', right: 'mistake-source-right.tsx', why: 'Both pages use the same components. But the first never touches the package: with the second build of this lesson, it showed francs, and the shop showed euros. A test of the sources says that the components are right. Only an installed package says that the box is right.' },
  ],

  assessment: [
    { id: 'react', kind: 'spot-bug', objective: 0, prompt: 'Apps that use this library sometimes fail at the first hook. Which line is the reason?', sample: 'question-spot.ts', line: 7, because: 'As a dependency with one exact version, `react` is installed a second time when the app has another version. It belongs in `peerDependencies`, with a wide range. `date-names` is a helper, and is right here.' },
    { id: 'import', kind: 'predict', objective: 0, prompt: 'The package has the two entries of this lesson. What happens when an app is built with this file?', sample: 'question-import.ts', options: [
      { text: 'The build stops at `@corner/ui/dist/region.js`', correct: true, because: 'The file is there, but `exports` does not name it. The other import is fine.' },
      { text: 'Everything works, because the file exists', correct: false, because: 'It would without `exports`. With it, only the listed entries can be imported.' },
      { text: 'The build stops at both imports', correct: false, because: '`@corner/ui` is the first entry, written as a dot.' },
      { text: 'It builds, and `useRegion` is `undefined`', correct: false, because: 'A file that cannot be found is an error while building, and not an empty value.' },
    ] },
    { id: 'euros', kind: 'single', objective: 1, prompt: 'Why did the shop show euros, although `RegionProvider` said Switzerland?', options: [
      { text: 'The build copied the context into both entries, so the provider and the price used different ones', correct: true, because: 'A reader looks for its own context. It finds no provider for it, and takes the default.' },
      { text: 'There were two copies of React', correct: false, because: 'Then the first hook would have failed. Here nothing failed.' },
      { text: 'The provider stood below the price', correct: false, because: 'It stood above it, as it should.' },
      { text: 'A context does not work across packages', correct: false, because: 'It does, as long as both sides import the same file.' },
    ] },
    { id: 'number', kind: 'scenario', objective: 2, prompt: 'A `Rating` calls `onRate` with a number from 1 to 5. From now on it can also call it with `null`, when someone takes the stars back. Which number changes?', options: [
      { text: 'The first: a value comes out that no page expects', correct: true, because: 'A page that adds up ratings now meets `null`. Or let pages ask for it with a new prop, and change the second number.' },
      { text: 'The second: it is something new', correct: false, because: 'It is new, but it reaches pages that did not ask for it.' },
      { text: 'The third: the stars could not be taken back before, so it is a repair', correct: false, because: 'Even a repair can break a page. What counts is what the page notices.' },
      { text: 'None: no prop has changed its name', correct: false, because: 'The type of the value is part of the promise too.' },
    ] },
    { id: 'chart', kind: 'single', objective: 1, prompt: 'A page uses only `PriceTag`, but downloads the chart as well. The chart splits a text as soon as its file is loaded. What helps?', options: [
      { text: '`sideEffects: false` in the package, because loading the file changes nothing outside it', correct: true, because: 'Now the bundler knows that it may leave the file out. In our tests, esbuild and Vite both did.' },
      { text: 'Putting all components into one file', correct: false, because: 'The work at the start is still in that file, and the bundler still cannot judge it.' },
      { text: 'Making React a peer dependency', correct: false, because: 'That is right for another reason. It says nothing about the chart.' },
      { text: 'Loading the page with `lazy`', correct: false, because: 'Then the chart comes later, but it still comes.' },
    ] },
    { id: 'tests', kind: 'boolean', objective: 1, prompt: 'If all tests of the components pass, the package works in an app.', answer: false, because: 'Those tests use the sources. A second React, a doubled context and a lost `\'use client\'` appear only in the package that an app installs.' },
    { id: 'folder', kind: 'identify', objective: 0, prompt: 'Which of these should not become a package yet?', options: [
      { text: 'The buttons of one app with two hundred screens', correct: true, because: 'One app can change all its pages at once. A folder with one entry gives the same order, without releases.' },
      { text: 'The form fields that three apps share, each with its own releases', correct: false, because: 'This is what a package is for: each app takes a new version when it is ready.' },
      { text: 'A date field that another company installs', correct: false, because: 'They cannot reach your folder, so they need a package.' },
      { text: 'A menu for two apps of two teams', correct: false, because: 'Two teams need a border that both can rely on.' },
    ] },
  ],

  references: [
    { title: 'Node.js: Package entry points', url: 'https://nodejs.org/api/packages.html#package-entry-points' },
    { title: 'npm: package.json', url: 'https://docs.npmjs.com/cli/configuring-npm/package-json' },
    { title: 'React: Rules of Hooks and duplicate React', url: 'https://react.dev/warnings/invalid-hook-call-warning' },
    { title: 'React: ‘use client’', url: 'https://react.dev/reference/rsc/use-client' },
    { title: 'Semantic Versioning', url: 'https://semver.org/' },
  ],
}
