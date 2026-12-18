import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'suspense',
  cast: { square: ['Suspense'], circle: ['Route'], triangle: ['Reports'], bar: ['Loading'], ring: ['walks'], frame: ['WalkPage'] },

  recap: {
    idea: 'A part reads its data with `use`, and while the data is on its way, the nearest `Suspense` above it shows its fallback. The boundaries decide what appears together.',
    sample: 'recap.tsx',
    use: ['Pages whose parts load at different speeds', 'Parts that should appear together, or in a planned order'],
    avoid: ['Promises made while rendering: take them from a cache, a library or the framework', 'A boundary around every small part'],
    remember: [
      'Parts in one boundary appear together, when the slowest is ready.',
      'A boundary inside another lets the outer parts appear first.',
      'Start the loads of a page together, where the person asks for it.',
      'In a transition, React keeps what is on screen. `key` gives another page a boundary of its own.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a page for a mountain walk. It shows the route, the weather on top, and reports from walkers. Each comes from the server at its own speed: the route after 0.6 seconds, the weather after 0.9, the reports after 2.' },
    { type: 'evolution', steps: [
      { label: '1. Each part loads itself', note: 'Each part loads its data in an effect, with a loading message of its own. **Three messages** at first, then the parts appear one by one, and the page moves under the reader each time.', sample: 'walk-1.tsx', marks: [6, 10] },
      { label: '2. One load for the whole page', note: 'The page loads all three at once, with one flag. The parts now appear together, but **nothing** appears until the reports have arrived, 2 seconds later, although the route was there after 0.6.', sample: 'walk-2.tsx', marks: [10, 12] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Every part needs its own flag.** Each loading state is code that every component repeats, with old answers to ignore.',
      '**What appears together is left to chance.** It follows the order in which answers arrive, not what the reader should see.',
      '**One flag makes everything wait.** The fast parts are held back for the slowest.',
    ] },
    { type: 'prose', text: 'The parts should say what they need, and the page should decide what appears together. How?' },
  ],

  concept: [
    { type: 'prose', text: 'A component can read a promise with `use`, which React 19 added. If the promise has arrived, `use` returns its value. If not, the component **suspends**: React stops rendering it, shows the fallback of the nearest `Suspense` above it, and tries again when the promise settles. **Code Splitting** showed the same with code: `lazy` suspends too.' },
    { type: 'code', sample: 'parts.tsx', marks: [4, 7] },
    { type: 'heading', text: 'The same promise at every render' },
    { type: 'prose', text: 'React may render a part several times while it waits, so `use` needs the same promise each time. A promise made at every render never counts as arrived. The data module `walks` keeps one promise for each walk and part, made the first time it is asked for.' },
    { type: 'code', sample: 'cache.ts', marks: [4, 11] },
    { type: 'prose', text: 'In an app, this cache is usually a library, such as TanStack Query with `useSuspenseQuery`, or the framework: in Next.js, a Server Component can start a load and pass the promise to a Client Component, which reads it with `use`.' },
    { type: 'heading', text: 'What appears together' },
    { type: 'table', head: ['The parts are', 'They appear'], rows: [
      ['In one boundary', 'Together, when the slowest of them is ready'],
      ['In a boundary inside another', 'After the outer parts, never before them'],
      ['In boundaries side by side', 'Each on its own, in the order their data arrives'],
    ] },
    { type: 'prose', text: 'Choose the boundaries by what the reader should see together, not by component. The route and the weather describe the walk, so they share a boundary. The reports are slow and can come later, so they get one of their own, inside it. The title needs no data, so it stays outside every boundary.' },
    { type: 'heading', text: 'Starting loads together' },
    { type: 'prose', text: 'When a part suspends, React stops rendering the rest of its boundary and shows the fallback. The first time, React 19 then renders the rest in the background, so their loads start too. Do not count on it. In this page, after a click on another walk, React rendered the parts one at a time, and each load started only when the one before had arrived. Start every load of the new walk in the click, and let each part read its own promise.' },
    { type: 'heading', text: 'Another walk' },
    { type: 'prose', text: 'Choosing a walk changes the state in a transition, as routers do. In a transition, React keeps what is on screen until the new content is ready, so the page would go on showing Ben Nevis, and the click would seem to do nothing. `key={walk}` makes the boundary new for each walk, and a new boundary shows its fallback at once. A walk seen before has its promises already, so it appears without the fallback.' },
    { type: 'callout', title: 'Pattern or API?', text: '`Suspense` and `use` are part of React. Placing the boundaries is a **rendering technique**: it decides what the reader sees while data loads. The cache belongs to your data layer, a library or the framework.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Parts that say what they need, without loading flags', 'A cache that keeps one promise for each piece of data'],
      ['Boundaries that decide in one place what appears together', 'Boundaries and loading messages to design'],
      ['Loading messages that React shows and removes', 'A promise that fails is thrown, and an error boundary must catch it'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Code Splitting** waits for code with the same boundaries.',
      '**Effects** loads data in an effect, and shows how to ignore old answers. A part that reads the promise for its own walk cannot show another walk’s answer.',
      '**Keys and Identity** explains why a new key makes a new boundary.',
      '**Error Boundaries** catches a promise that fails: `use` throws its error, and the nearest boundary shows its fallback.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'use and one boundary', sample: 'basic.tsx',
      notes: [
        { lines: [5, 5], text: '`use` reads the promise from `getRoute`. While it has not arrived, `Route` suspends.' },
        { lines: [13, 15], text: 'The boundary shows its fallback in place of `Route`. The title is outside it, so it shows at once.' },
      ],
    },
    {
      stage: 'improved', title: 'Parts that appear together', sample: 'nested.tsx',
      notes: [
        { lines: [8, 10], text: '`Route` and `Weather` share a boundary, so they appear together, when the weather arrives.' },
        { lines: [11, 13], text: '`Reports` has a boundary of its own, inside the first. The route and the weather do not wait for the reports, and the reports never appear before them.' },
      ],
    },
    {
      stage: 'recommended', title: 'Another walk', sample: 'walk.tsx',
      notes: [
        { lines: [7, 10], text: 'The click starts all three loads, then changes the walk in a transition, as a router would.' },
        { lines: [20, 20], text: 'The title is outside every boundary, so it changes at the click.' },
        { lines: [21, 21], text: '`key={walk}` gives each walk a boundary of its own. Another walk shows its loading message instead of the last walk.' },
      ],
    },
    {
      stage: 'typescript', title: 'A typed data module', sample: 'walks.ts',
      notes: [
        { lines: [28, 30], text: '`fetchRoute` asks the server at every call. It is never handed to `use` directly.' },
        { lines: [33, 35], text: '`once` keeps the promise. `getRoute` returns a `Promise<Route>`, so `use(getRoute(walk))` is a `Route`, and a typo in a field does not compile.' },
        { lines: [38, 42], text: '`loadWalk` starts the three loads without waiting for them. The parts read the same promises later.' },
      ],
    },
    {
      stage: 'real-world', title: 'A mailbox', sample: 'mail.tsx',
      notes: [
        { lines: [22, 24], text: 'Each pane has its own place on the screen, so each gets a boundary of its own: the folders, the list and the open message appear as they arrive, and none moves the others.' },
      ],
    },
  ],

  playground: {
    files: ['walk.tsx', 'parts.tsx', 'walks.ts', 'cache.ts'], entry: 'walk.tsx', component: 'WalkPage',
    tryThis: [
      'Move `<Weather walk={walk} />` into the inner boundary, next to the reports. What appears first now?',
      'Remove `key={walk}` and choose a walk you have not opened. What does the page show while it loads?',
      'Remove `loadWalk(name)` from `choose`, and choose a walk you have not opened. How long do the reports take now?',
      'In `parts.tsx`, replace `getRoute` with `fetchRoute`. What happens to the page?',
    ],
  },

  applications: [
    { title: 'Pages made of parts', why: 'Product pages, profiles and articles load parts at different speeds. What belongs together appears together, and slow extras such as reviews follow.' },
    { title: 'Layouts with panes', why: 'Mail, chat and file managers. Each pane has a boundary of its own and keeps its place while it loads.', sample: 'mail.tsx' },
    { title: 'Moving between pages', why: 'Routers, such as the Next.js App Router, change pages in a transition. React keeps the last page until the new one is ready, and a key on the boundary shows a loading message instead.' },
    { title: 'Code and data together', why: 'A `lazy` component and the data it reads can wait in the same boundary, and appear together.' },
  ],

  mistakes: [
    { title: 'A promise made while rendering', kind: 'implementation', wrong: 'mistake-promise-wrong.tsx', right: 'mistake-promise-right.tsx', why: '`fetchRoute` makes a new promise each time `Route` runs. When it arrives, React renders `Route` again, which asks for yet another one, so the page says “Loading the route…” for ever. `use` needs the same promise at every render: take it from a cache such as `walks`, a library or the framework.' },
    { title: 'A boundary inside the part that waits', kind: 'assumption', wrong: 'mistake-inside-wrong.tsx', right: 'mistake-inside-right.tsx', why: 'The `Suspense` in `Reports` is below the `use` that suspends. React looks for a boundary above the part that waits, so the one around the whole walk shows its fallback, and the route and the weather wait 2 seconds for the reports. Put the boundary in the parent, around `<Reports />`.' },
    { title: 'Loads that wait for each other', kind: 'performance', wrong: 'mistake-wait-wrong.tsx', right: 'mistake-wait-right.tsx', why: 'Choose another walk. React renders the parts one at a time: while `Route` waits, `Weather` has not asked for its data yet. Each load starts when the one before has arrived, and the reports come after 3.5 seconds instead of 2. Start all three in the click with `loadWalk`, and let each part read its own promise.' },
    { title: 'A boundary for every part', kind: 'overengineering', wrong: 'mistake-every-wrong.tsx', right: 'mistake-every-right.tsx', why: 'Three loading messages, and the page changes three times as the parts arrive. Boundaries side by side suit parts with places of their own, such as the panes of a mailbox. The route and the weather describe one walk: let them appear together.' },
  ],

  assessment: [
    { id: 'nested', kind: 'predict', objective: 1, prompt: 'What does the page show one second after it opens?', sample: 'question-nested.tsx', options: [
      { text: '“Lairig Hut” and “Loading the hut…”', correct: true, because: '`Beds` takes 1.5 seconds, and `Info` waits with it in the same boundary. The reviews have arrived, but their boundary is inside one that still waits.' },
      { text: '“Lairig Hut”, “Open all year” and “Loading the hut…”', correct: false, because: 'Parts in one boundary appear together. `Info` waits for `Beds`.' },
      { text: '“Lairig Hut”, “Loading the hut…” and “Reviews: 4.5 stars”', correct: false, because: 'The reviews are inside the outer boundary, which still shows its fallback instead of everything in it.' },
      { text: 'Only “Loading the hut…”', correct: false, because: 'The title is outside every boundary, so it shows at once.' },
    ] },
    { id: 'promise', kind: 'spot-bug', objective: 0, prompt: 'The page says “Loading the forecast…” for ever. Which line causes it?', sample: 'question-promise.tsx', line: 5, because: 'Line 5 makes a new promise at every render of `Days`. When one arrives, React renders again, and the new promise starts waiting again. Keep one promise for each place, outside the component.' },
    { id: 'together', kind: 'boolean', objective: 1, prompt: 'Two components inside one `Suspense` boundary appear one by one, each as soon as its own data arrives.', answer: false, because: 'They appear together, when the slower one is ready. A part that should appear on its own needs a boundary of its own.' },
    { id: 'where', kind: 'single', objective: 0, prompt: 'Where should a promise that a component reads with `use` come from?', options: [
      { text: 'From a cache, a library or the framework, so that every render gets the same one', correct: true, because: 'React may render the part several times while it waits. Each time, it must find the same promise.' },
      { text: 'From a call in the component, such as `use(fetchRoute(walk))`', correct: false, because: 'Each render makes a new promise, and the page never stops waiting.' },
      { text: 'From state that an effect sets', correct: false, because: 'The effect runs after the first render, so the part has no promise to read. The loading flags come back.' },
      { text: 'From the `Suspense` boundary, which loads the data', correct: false, because: '`Suspense` loads nothing. It only shows its fallback while a part inside it waits.' },
    ] },
    { id: 'product', kind: 'scenario', objective: 1, prompt: 'A product page has a name and price (fast), photos (0.5 seconds) and reviews (3 seconds). The name and price should never appear without the photos. Which boundaries fit?', options: [
      { text: 'One around the name, price and photos, and one around the reviews inside it', correct: true, because: 'The first three appear together after half a second. The reviews follow, and never appear before them.' },
      { text: 'One boundary around everything', correct: false, because: 'The reviews hold the whole page back for 3 seconds.' },
      { text: 'A boundary around each part', correct: false, because: 'The name and price could appear before the photos.' },
      { text: 'No boundary, and a loading flag in each part', correct: false, because: 'Each part appears when its answer arrives, in any order.' },
    ] },
    { id: 'transition', kind: 'boolean', objective: 2, prompt: 'A walk is chosen in a transition. Even without a key, React hides the walk on screen and shows the boundary’s fallback at once.', answer: false, because: 'In a transition, React keeps what is on screen until the new content is ready. A key makes the boundary new, and a new boundary shows its fallback.' },
    { id: 'slow', kind: 'single', objective: 2, prompt: 'After a click on another walk, its reports take 3.5 seconds, although the slowest load takes 2. Why?', options: [
      { text: 'React renders the parts one at a time, so each load starts when the one before has arrived', correct: true, because: 'While `Route` waits, `Weather` and `Reports` have not asked for their data. Start all the loads in the click.' },
      { text: 'The cache loads one promise at a time', correct: false, because: 'Each call to `getRoute`, `getWeather` or `getReports` starts its own load at once.' },
      { text: '`Suspense` pauses for a second between parts', correct: false, because: 'React may hold a reveal for a moment so that the page does not flicker, but that is far less than 1.5 seconds.' },
      { text: 'The key throws away the promises', correct: false, because: 'The promises are kept by `walks`, outside React. A key only makes a new boundary.' },
    ] },
  ],

  challenge: {
    title: 'A walk page that appears in order', kind: 'fix', objective: 1,
    brief: 'The walk page reads its route, weather and reports with `use`, but one boundary around everything decides badly: the title waits for the data, a spinner says nothing to a screen reader, the reports hold back the route and the weather, and choosing another walk seems to do nothing. Place the boundaries so that the page appears in a sensible order.',
    instructions: [
      'Show the title at once, before any data.',
      'While the route and the weather load, an element with `role="status"` says so. They appear together, never one without the other.',
      'The reports get a loading message of their own, and do not hold back the route and the weather.',
      'Choosing another walk shows its loading message instead of the last walk. A walk seen before appears at once.',
      'Keep `createWalkPage(data)`, the buttons and the texts as they are. The checks give it data of their own.',
    ],
    hints: [
      'Three things need changing: where the boundary is, what its fallback says, and how many boundaries there are.',
      'The title and the buttons need no data, so they can stay outside every boundary.',
      'Put `Route` and `Weather` in one boundary, and wrap `Reports` in a second boundary inside it.',
      'Give the outer boundary `key={walk}`. Choosing a walk happens in a transition, and only a new boundary shows its fallback then.',
    ],
    starter: ['challenge/starter/walk-page.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/walk-page.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The title and the buttons are outside every boundary, so they show at once. `Route` and `Weather` share a boundary, and the reports wait in one of their own inside it, with a message that a screen reader reads out.' },
      { type: 'code', sample: 'challenge/solution/walk-page.tsx', marks: [32, 39] },
      { type: 'prose', text: 'The key makes a new boundary for each walk. Without it, the transition would keep the last walk on screen. A walk seen before reads promises that have arrived, so nothing suspends.' },
      { type: 'code', sample: 'challenge/solution/walk-page.tsx', marks: [33, 33] },
    ],
  },

  references: [
    { title: 'React: Suspense', url: 'https://react.dev/reference/react/Suspense' },
    { title: 'React: use', url: 'https://react.dev/reference/react/use' },
    { title: 'React: startTransition', url: 'https://react.dev/reference/react/startTransition' },
    { title: 'React 19', url: 'https://react.dev/blog/2024/12/05/react-19' },
    { title: 'Next.js: Fetching data', url: 'https://nextjs.org/docs/app/getting-started/fetching-data' },
    { title: 'TanStack Query: Suspense', url: 'https://tanstack.com/query/latest/docs/framework/react/guides/suspense' },
  ],
}
