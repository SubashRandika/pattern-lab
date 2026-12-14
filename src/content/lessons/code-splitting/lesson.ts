import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'code-splitting',
  cast: { square: ['Notes'], circle: ['PdfExport'], triangle: ['Suspense'], ring: ['lazy'], bar: ['Loading'] },

  recap: {
    idea: 'Code that few people use, or that is not on screen at first, can wait. `lazy` downloads a component the first time it is drawn, and `Suspense` says where the page waits for it.',
    sample: 'recap.tsx',
    use: ['Large parts that few visitors open, such as an exporter or an editor', 'Parts that are not on screen at first, such as dialogs and closed tabs'],
    avoid: ['Small parts, such as an icon', 'What every visitor needs as soon as the page opens'],
    remember: [
      'Call `lazy` once, at the top of a file. Never inside a component.',
      'Put the `Suspense` boundary around the part that waits, not around the whole page.',
      'Start the download when the part is likely to be wanted, and open it in a transition.',
      'Next.js already splits code by route. `next/dynamic` is `lazy` and `Suspense` in one.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a notes app. Under the note there is a button to export it as a PDF. The exporter is large, because it brings a whole PDF library with it, and few people ever use it.' },
    { type: 'evolution', steps: [
      { label: '1. Imported at the top', note: 'The exporter is imported like any other component. It works at once, because its code came with the page. But **every visitor downloads it**, also the many who never export.', sample: 'notes-1.tsx', marks: [2, 2] },
      { label: '2. Loaded later, without a boundary', note: 'With `lazy`, the exporter is downloaded the first time it is drawn. But after the click, **nothing happens** until the code arrives. There is no message, and on a slow connection the button seems broken.', sample: 'notes-2.tsx', marks: [3, 3] },
      { label: '3. A boundary around everything', note: 'A `Suspense` at the top shows “Loading…” while the code downloads. Now **the note disappears**, together with the rest of the page, until the exporter has arrived.', sample: 'notes-3.tsx', marks: [9, 9] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Everybody pays for what few use.** Each new feature makes the code of the page larger, and every visitor downloads it before the page is ready.',
      '**Waiting needs a place.** Where the boundary is decides what disappears while the code downloads.',
      '**Late code makes people wait.** If the download starts only at the click, everybody who clicks waits for it.',
    ] },
    { type: 'prose', text: 'The exporter should cost nothing until somebody wants it, and the rest of the page should not notice. How?' },
  ],

  concept: [
    { type: 'prose', text: 'A bundler packs your modules into the files that the browser downloads. A module that is imported at the top goes into the same file as the code that imports it. `import()` is different: it returns a promise, so the bundler puts the module into a **file of its own**, downloaded the first time the promise is asked for.' },
    { type: 'prose', text: '`lazy` turns such a promise into a component. The first time React draws it, `lazy` calls the function, and the component **suspends**: React finds the nearest `Suspense` above it and shows its fallback until the code arrives. From then on, `lazy` keeps the component, and it shows at once.' },
    { type: 'code', sample: 'notes.tsx', marks: [3, 4] },
    { type: 'heading', text: 'Where the boundary goes' },
    { type: 'table', head: ['The boundary is', 'While the code downloads'], rows: [
      ['Around the whole page', 'Everything inside it is hidden, and the fallback is shown instead'],
      ['Around the part that waits', 'Only that part shows the fallback. The rest of the page stays'],
      ['Nowhere, after a click', 'Nothing changes, and nothing says that something is loading'],
    ] },
    { type: 'prose', text: 'Give the fallback `role="status"`, so that screen readers say that something is loading. A spinner alone says nothing.' },
    { type: 'heading', text: 'Starting early' },
    { type: 'prose', text: 'When a part is likely to be wanted, start the download when the pointer reaches its button, or the button gets the focus. Then open it in a transition, with `startTransition`. If the code has arrived by then, React shows the part at once. If not, the new boundary shows its fallback as before.' },
    { type: 'prose', text: 'Without the transition, the fallback appears even when the code is already there. Once React has shown a fallback, it keeps it for a moment, so that the page does not flicker.' },
    { type: 'heading', text: 'What to split' },
    { type: 'list', items: [
      '**Large and rarely used:** exporters, rich text editors, image editors, admin tools.',
      '**Not on screen at first:** dialogs, drawers, closed tabs and panels.',
      '**Not worth it:** small parts, such as an icon, and what every visitor needs at once. A file of their own adds a request and a wait.',
    ] },
    { type: 'heading', text: 'In Next.js' },
    { type: 'prose', text: 'Next.js already splits the code of Client Components by route, so each page downloads the code of what it renders. `lazy` splits within a page. `next/dynamic` is `lazy` and `Suspense` in one, with options for rendering on the server.' },
    { type: 'callout', title: 'Pattern or API?', text: '`lazy` and `Suspense` are part of React, and `import()` is part of JavaScript. Choosing what to split, and where the page waits, is a **performance practice**. Measure how much code each page downloads first, before and after.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Less code to download before the page is ready', 'A wait, the first time the part is used'],
      ['Features that cost only the people who use them', 'A boundary and a message to design'],
      ['A page that stays fast as features are added', 'More files, and more requests'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Measuring Performance** shows how to find out what is slow. Here, it is the code that the page downloads.',
      '**Keys and Identity** shows that a component defined inside another starts again. A `lazy` made inside a component keeps its state in React 19, but React waits for it again.',
      '**Conditional Rendering** decides when a part is drawn, and so when its code is downloaded.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'lazy and Suspense', sample: 'basic.tsx',
      notes: [
        { lines: [3, 3], text: '`lazy` is called once, at the top of the file. It receives a function that returns `import()`, and calls it the first time `PdfExport` is drawn.' },
        { lines: [9, 11], text: 'While the code downloads, the boundary shows its fallback. The heading above it stays.' },
      ],
    },
    {
      stage: 'improved', title: 'Only for those who click', sample: 'on-demand.tsx',
      notes: [
        { lines: [12, 12], text: 'The exporter is drawn only after the click, so it is downloaded only then, and only by those who click.' },
        { lines: [13, 15], text: 'The boundary is around the exporter only. The note stays on the page while the code downloads.' },
      ],
    },
    {
      stage: 'recommended', title: 'Early when it is likely', sample: 'notes.tsx',
      notes: [
        { lines: [3, 4], text: 'One loader, for the early download and for `lazy`. The browser loads a module only once, so a second `import()` does not download it again.' },
        { lines: [12, 12], text: 'Pointing at the button, or moving the focus to it, starts the download. The click changes the state in a transition, so the exporter appears at once if its code has arrived.' },
        { lines: [24, 26], text: 'The fallback is a component of its own, with `role="status"`.' },
      ],
    },
    {
      stage: 'typescript', title: 'A named export', sample: 'named.tsx',
      notes: [
        { lines: [4, 4], text: '`lazy` wants a module with a default export, and TypeScript refuses one without. `.then` picks the export you want and hands it over as `default`.' },
        { lines: [6, 6], text: 'The lazy component keeps the props of `PdfExport`. `ComponentProps` reads them, so a missing `title` does not compile.' },
      ],
    },
    {
      stage: 'real-world', title: 'Settings panels', sample: 'panels.tsx',
      notes: [
        { lines: [4, 7], text: 'Each panel is a file of its own. A person who never opens Billing never downloads it.' },
        { lines: [17, 19], text: 'One boundary for every panel. A panel shows the fallback the first time it is opened, and never again.' },
      ],
    },
  ],

  playground: {
    files: ['notes.tsx', 'pdf-export.tsx'], entry: 'notes.tsx', component: 'Notes',
    tryThis: [
      'Make the network slow: `const loadExport = () => new Promise((resolve) => setTimeout(resolve, 2000)).then(() => import(\'./pdf-export\'))`. Click at once. Then edit anything so that the example starts again, rest the pointer on the button for two seconds, and click.',
      'Remove `startTransition` and keep only `setExporting(true)`. What appears for a moment after the click now?',
      'Move the `Suspense` so that it wraps everything in `Notes`, and remove `startTransition`. What happens to the note?',
      'Move the `lazy` line into `Notes`, open the exporter and type in the note. What comes back while you type?',
    ],
  },

  applications: [
    { title: 'Rare, heavy features', why: 'Exporters, rich text editors and image editors bring large libraries. Most visitors never open them, so they should not download them.' },
    { title: 'Settings and tabs', why: 'Each panel is used by some people only. Split by panel, and the first panel arrives sooner.', sample: 'panels.tsx' },
    { title: 'Dialogs and drawers', why: 'They are closed when the page opens. Their code can wait for the click, and start early when the pointer reaches the button.' },
    { title: 'Charts and maps', why: 'They are large, and often below the first screen. A boundary around each one lets the rest of the dashboard appear first.' },
  ],

  mistakes: [
    { title: 'lazy inside a component', kind: 'implementation', wrong: 'mistake-inside-wrong.tsx', right: 'mistake-inside-right.tsx', why: 'Type in the note, and “Loading the exporter…” comes back for a moment. Each render makes a new lazy component, and React waits for each one, although the code is already there. React 19 sees that it is still `PdfExport` and keeps its paper size, but nothing is gained. Call `lazy` once, at the top of the file. The official lint rules of React report this.' },
    { title: 'Splitting something tiny', kind: 'overengineering', wrong: 'mistake-tiny-wrong.tsx', right: 'mistake-tiny-right.tsx', why: 'The star is a few lines of code. Loading it lazily adds a request of its own, and the title first shows without its icon. Split what is large and rarely used. Small parts belong in the page.' },
    { title: 'Waiting for the click', kind: 'performance', wrong: 'mistake-wait-wrong.tsx', right: 'mistake-wait-right.tsx', why: 'The download starts only at the click, so everybody who clicks waits for it. Start it when the pointer reaches the button or it gets the focus, and open the exporter in a transition. When the code has arrived, the exporter appears at once.' },
    { title: 'A silent spinner', kind: 'accessibility', wrong: 'mistake-silent-wrong.tsx', right: 'mistake-silent-right.tsx', why: 'A spinner says nothing to a screen reader: the person hears nothing until the exporter appears. A line with `role="status"` is read out, and says what is loading.' },
  ],

  assessment: [
    { id: 'boundary', kind: 'predict', objective: 1, prompt: 'The chart’s code is still downloading. What does the page show?', sample: 'question-boundary.tsx', options: [
      { text: '“Sales”, “Loading the chart…” and “Updated today”', correct: true, because: 'Only the chart is inside the boundary. Everything around it stays.' },
      { text: 'Only “Loading the chart…”', correct: false, because: 'The fallback replaces what is inside the boundary, not the whole page.' },
      { text: '“Sales” and “Loading the chart…”, but not “Updated today”', correct: false, because: '“Updated today” is after the boundary, not inside it.' },
      { text: 'Nothing, until the chart arrives', correct: false, because: 'The boundary is around the chart only. Everything else is drawn at once.' },
    ] },
    { id: 'inside', kind: 'spot-bug', objective: 1, prompt: 'Each click on the button brings “Loading the chart…” back for a moment, although the chart was downloaded long ago. Which line causes it?', sample: 'question-inside.tsx', line: 5, because: 'Line 5 makes a new lazy component at every render of `Report`. React has to wait for each new one. Call `lazy` once, at the top of the file.' },
    { id: 'what', kind: 'scenario', objective: 0, prompt: 'Which part of a notes app is the best one to load with `lazy`?', options: [
      { text: 'The PDF exporter, used now and then by a few people', correct: true, because: 'It is large, and most visitors never need it.' },
      { text: 'The note field that everybody types in', correct: false, because: 'Every visitor needs it at once. Loading it later only makes them wait.' },
      { text: 'A small star icon in each title', correct: false, because: 'A file of its own costs a request, and saves almost nothing.' },
      { text: 'The heading of the page', correct: false, because: 'It is on screen at once, for everybody.' },
    ] },
    { id: 'when', kind: 'single', objective: 1, prompt: 'When does `const PdfExport = lazy(() => import(\'./pdf-export\'))` download the exporter?', options: [
      { text: 'The first time `PdfExport` is drawn', correct: true, because: '`lazy` calls the function only when React first needs the component.' },
      { text: 'When the file that contains this line is loaded', correct: false, because: '`lazy` only stores the function. It does not call it yet.' },
      { text: 'As soon as the page has finished loading', correct: false, because: 'Only if something draws it, or calls `import()`, then.' },
      { text: 'At every render of `PdfExport`', correct: false, because: '`lazy` keeps the component after the first download.' },
    ] },
    { id: 'routes', kind: 'boolean', objective: 0, prompt: 'In a Next.js app, every page must use `lazy`, or visitors download the code of every page at once.', answer: false, because: 'Next.js already splits the code of Client Components by route. `lazy` and `next/dynamic` split a page further, for what is not on screen at first.' },
    { id: 'no-boundary', kind: 'boolean', objective: 1, prompt: 'A click draws a lazy component that has no `Suspense` boundary above it. React throws an error.', answer: false, because: 'React keeps the page as it was until the code arrives. Nothing breaks, but nothing says that something is loading, so the click seems to do nothing.' },
    { id: 'likely', kind: 'scenario', objective: 2, prompt: 'A third of the visitors open the chart, and its code is large. What is the best choice?', options: [
      { text: '`lazy`, with the download started when the pointer reaches the button or it gets the focus', correct: true, because: 'Those who never open it download nothing. Those who do mostly find the code already there.' },
      { text: 'Import it at the top, so that it is always there', correct: false, because: 'Two thirds of the visitors download it for nothing, before the page is ready.' },
      { text: '`lazy`, downloaded at the click', correct: false, because: 'It works, but everybody who clicks waits for the whole download.' },
      { text: '`lazy`, downloaded by an effect as soon as the page opens', correct: false, because: 'Every visitor downloads it again, only a little later. The pointer and the focus tell you who is about to open it.' },
    ] },
    { id: 'at-once', kind: 'single', objective: 2, prompt: 'The exporter’s code was downloaded when the pointer reached the button. What makes it appear at the click without the loading message?', options: [
      { text: 'Changing the state with `startTransition`', correct: true, because: 'In a transition, React can wait for code that is already there, and shows the exporter at once.' },
      { text: 'Calling `import()` again in the click', correct: false, because: '`lazy` keeps its own record. Another call to `import()` does not fill it.' },
      { text: 'An empty fallback', correct: false, because: 'React still shows it for a moment, and then nothing says that something is loading.' },
      { text: 'Wrapping `PdfExport` in `memo`', correct: false, because: '`memo` decides when a component runs again. It does not change how its code is loaded.' },
    ] },
  ],

  challenge: {
    title: 'A report whose chart can wait', kind: 'fix', objective: 2,
    brief: 'A sales report has notes and a large chart. The chart works, but the page is clumsy: the notes disappear while it loads, nothing tells a screen reader that it is loading, the download waits for the click, and typing a note downloads the chart again. Load the chart once, only when it is wanted or likely to be, and keep the rest of the page.',
    instructions: [
      'Load nothing at the start.',
      'While the chart loads, an element with `role="status"` says so, and the notes stay on the page.',
      'Start the download when the pointer reaches the button, or the button gets the focus.',
      'Load the chart only once, whatever people click or type.',
      'Keep `createReportPage(loadChart)`, the labels and the buttons as they are. The checks give it a loader of their own.',
    ],
    hints: [
      'Two things are in the wrong place: the `lazy` call and the `Suspense` boundary.',
      'A `lazy` inside `ReportPage` is new at every render, and calls the loader again. Make it once, in `createReportPage`.',
      'For the early download, the button and `lazy` must share one promise. Keep it in a variable, and start it only once.',
      'In `createReportPage`: `let loading`, `const load = () => (loading ??= loadChart())` and `const Chart = lazy(load)`. Call `load()` from `onPointerEnter` and `onFocus`, give the fallback `role="status"`, and put `Suspense` around `<Chart />` only.',
    ],
    starter: ['challenge/starter/report.tsx', 'challenge/starter/app.tsx', 'challenge/starter/chart.tsx'],
    solution: ['challenge/solution/report.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'One promise, kept for good. The early download and `lazy` share it, so the chart is downloaded once, whoever asks first. `lazy` is made once, so typing a note leaves it alone.' },
      { type: 'code', sample: 'challenge/solution/report.tsx', marks: [6, 8] },
      { type: 'prose', text: 'The boundary is around the chart only, so the notes stay. The click opens the chart in a transition: when the early download has finished, the chart appears without the loading message.' },
      { type: 'code', sample: 'challenge/solution/report.tsx', marks: [17, 24] },
    ],
  },

  references: [
    { title: 'React: lazy', url: 'https://react.dev/reference/react/lazy' },
    { title: 'React: Suspense', url: 'https://react.dev/reference/react/Suspense' },
    { title: 'React: startTransition', url: 'https://react.dev/reference/react/startTransition' },
    { title: 'Next.js: Lazy loading', url: 'https://nextjs.org/docs/app/guides/lazy-loading' },
    { title: 'MDN: import()', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import' },
  ],
}
