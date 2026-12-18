import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'error-boundaries',
  cast: { square: ['ErrorBoundary'], circle: ['Suggestions'], triangle: ['VanMap'], bar: ['fallback'], ring: ['error'], frame: ['ParcelPage'] },

  recap: {
    idea: 'An error boundary catches an error thrown while the components below it render, and shows its `fallback` instead of them. The rest of the page stays.',
    sample: 'recap.tsx',
    use: ['Around optional parts, such as suggestions, maps and widgets from other companies', 'Once near the top of the app, so that an error never leaves an empty page'],
    avoid: ['Errors in event handlers and timers: catch them there, and keep a message in state', 'Cases you expect, such as a parcel without a van: handle them in the component'],
    remember: [
      'A boundary is a class with `getDerivedStateFromError`. React has no hook for it.',
      'It catches errors from the components below it, never from the one that renders it.',
      'Report from `componentDidCatch`: it runs once, with the component stack.',
      'Try again helps when the cause can go away. A `key` starts the boundary again for other data.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building the tracking page of a delivery company. It shows the parcel’s status, a map with the van, and suggestions from the shop that sent the parcel. One day, the shop answers without its list of suggestions, and `items.map` throws.' },
    { type: 'evolution', steps: [
      { label: '1. No boundary', note: 'An error while rendering that nothing catches makes React remove **the whole page**. People who want to know when their parcel arrives see nothing, because of an advert.', sample: 'parcel-1.tsx', marks: [11, 11] },
      { label: '2. One boundary at the top', note: 'A boundary around the page shows “Something went wrong.” instead of an empty screen. But it replaces **everything inside it**, the status too.', sample: 'parcel-2.tsx', marks: [8, 8] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Some parts matter more than others.** The status must stay, whatever happens to the extras around it.',
      '**More parts, more ways to fail.** Maps, adverts and widgets from other companies each fail now and then.',
      '**Errors happen where nobody looks.** Without a report, the team learns about a broken page from angry messages.',
    ] },
    { type: 'prose', text: 'A failing extra should take only itself off the page, say so, and tell the team. How?' },
  ],

  concept: [
    { type: 'prose', text: 'An **error boundary** is a component that catches errors thrown while the components below it render. It shows its fallback instead of them, and everything outside it stays. Without one, React removes the whole page.' },
    { type: 'code', sample: 'error-boundary.tsx', marks: [13, 19] },
    { type: 'prose', text: '`getDerivedStateFromError` runs while React renders: it keeps the error in state, so that the boundary shows its fallback. `componentDidCatch` runs once the page is on screen: it is the place to report the error. Its second argument holds the component stack, the components the error happened in.' },
    { type: 'callout', title: 'Why a class?', text: 'React has no hook for catching errors. An error boundary is the one place where new code still needs a class component. Write it once, or use a library such as react-error-boundary, which wraps the class in props.' },
    { type: 'heading', text: 'What a boundary catches' },
    { type: 'table', head: ['The error is thrown', 'Caught?'], rows: [
      ['While a component below renders', 'Yes'],
      ['In an effect of a component below', 'Yes'],
      ['By a promise read with `use`, or a function run with `startTransition` from `useTransition`', 'Yes'],
      ['In an event handler, or a timer', 'No: catch it there, and keep a message in state'],
      ['While the component that renders the boundary runs', 'No: that component is above the boundary'],
      ['In the boundary’s own fallback', 'No: the boundary above catches it'],
    ] },
    { type: 'heading', text: 'Where the boundaries go' },
    { type: 'prose', text: 'Put one around each part that the page can live without, such as the map and the suggestions. Give each a fallback that says what is missing, inside `role="alert"`, so that screen readers read it out. Add one near the top of the app as well, so that an error elsewhere never leaves an empty page. In Next.js, an `error.js` file makes a boundary around a route segment.' },
    { type: 'heading', text: 'Starting again' },
    { type: 'prose', text: 'Try again empties the boundary’s state, so it renders its children again. That helps when the cause can go away, such as a server that did not answer. If the data is still wrong, the part fails again at once. When the page shows other data, such as another parcel, a `key` makes new boundaries, with nothing caught.' },
    { type: 'callout', title: 'Pattern or API?', text: 'Error boundaries are a **React API**. Deciding where they go, what each fallback says and what is reported is the error handling of your app.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['A page that loses one part instead of everything', 'A class component, or a library'],
      ['A message that says what is missing', 'A fallback to design for each part'],
      ['A report for each error, with where it happened', 'Errors in event handlers, which you still catch yourself'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Render Props** builds a boundary whose fallback is a function, so that each page draws its own error.',
      '**Dynamic Component Composition** shows how an unknown block breaks a page. A boundary around each block keeps the rest.',
      '**Suspense** waits for promises. A promise that fails is thrown, and the nearest error boundary catches it.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'One boundary', sample: 'basic.tsx',
      notes: [
        { lines: [8, 10], text: '`getDerivedStateFromError` runs when a component below throws while rendering. Its answer becomes the new state.' },
        { lines: [12, 14], text: 'With `failed`, the boundary shows its `fallback` instead of its children.' },
        { lines: [23, 25], text: 'Only the suggestions are inside. The status stays when they fail.' },
      ],
    },
    {
      stage: 'improved', title: 'A boundary for each extra', sample: 'page.tsx',
      notes: [
        { lines: [11, 16], text: 'The map and the suggestions each have their own boundary, so one can fail while the other stays.' },
      ],
    },
    {
      stage: 'recommended', title: 'Reported, and new for each parcel', sample: 'parcel.tsx',
      notes: [
        { lines: [11, 16], text: '`onError={report}` sends each error to the team, from `componentDidCatch`.' },
        { lines: [31, 31], text: '`key={id}`: another parcel gets new boundaries, so the error of the last one does not stay on screen.' },
      ],
    },
    {
      stage: 'typescript', title: 'A typed boundary', sample: 'error-boundary.tsx',
      notes: [
        { lines: [3, 8], text: '`Component<Props, State>` types `this.props` and `this.state`. `fallback` is any `ReactNode`, so a page can show text or a component.' },
        { lines: [13, 15], text: 'It returns the whole new state, typed as `State`.' },
        { lines: [17, 19], text: '`ErrorInfo` holds `componentStack`. `onError` is optional, so a page can leave reporting out.' },
        { lines: [24, 26], text: 'The fallback sits inside `role="alert"`. Try again empties `error`.' },
      ],
    },
    {
      stage: 'real-world', title: 'A route in Next.js', sample: 'route-error.tsx',
      notes: [
        { lines: [1, 1], text: 'Error boundaries run in the browser, so `error.js` must be a Client Component.' },
        { lines: [6, 9], text: 'Next.js puts the route segment inside a boundary and passes this component the `error` and `retry`. Since Next.js 16.3, `retry` loads the segment again and renders it.' },
      ],
    },
  ],

  playground: {
    files: ['parcel.tsx', 'error-boundary.tsx', 'parts.tsx', 'parcels.ts', 'report.ts'], entry: 'parcel.tsx', component: 'ParcelPage',
    tryThis: [
      'Remove the boundary around `<Suggestions parcel={parcel} />`. What happens to the page?',
      'In `parcels.ts`, give PX-1042 a list: `\'{"items":["Labels"]}\'`. Open the console, and see what is reported now.',
      'Remove `key={id}` and choose PX-2210. Which messages stay on the page?',
      'Add a button to `VanMap` whose click throws an error. Does the boundary show its fallback?',
    ],
  },

  applications: [
    { title: 'Widgets from other companies', why: 'Maps, chats, adverts and video players fail now and then, for reasons outside your code. A boundary around each keeps the page.' },
    { title: 'Parts of a dashboard', why: 'One chart with bad data should not remove the others. Each panel gets a boundary, and the report says which one failed.' },
    { title: 'Routes', why: 'Next.js makes a boundary around each route segment with `error.js`, so a failing page keeps the layout and the navigation.', sample: 'route-error.tsx' },
    { title: 'Content that others write', why: 'Comments, rich text and plug-ins render content you have not seen. A boundary around each keeps one bad item from removing the list.' },
  ],

  mistakes: [
    { title: 'A boundary around a click', kind: 'assumption', wrong: 'mistake-click-wrong.tsx', right: 'mistake-click-right.tsx', why: 'When the browser will not store anything, `setItem` throws in the click handler. Boundaries catch errors while rendering, not in event handlers, so nothing happens on the page and nobody is told. Catch the error in the handler, and show a message from state.' },
    { title: 'A boundary for a case you expect', kind: 'maintainability', wrong: 'mistake-expected-wrong.tsx', right: 'mistake-expected-right.tsx', why: 'A delivered parcel has no van, so every delivered parcel shows “The map is not available.” and sends a report. The team drowns in reports about something that is not wrong. Handle the case in the component, and keep boundaries for what you did not expect.' },
    { title: 'A fallback that fails', kind: 'implementation', wrong: 'mistake-fallback-wrong.tsx', right: 'mistake-fallback-right.tsx', why: '`SmallMap` uses the same missing van, so the fallback throws too. A boundary does not catch errors in its own fallback, so the error goes to the boundary above, and the status disappears with it. Keep a fallback simple: text, and perhaps a button.' },
    { title: 'Reporting while rendering', kind: 'implementation', wrong: 'mistake-report-wrong.tsx', right: 'mistake-report-right.tsx', why: '`render` runs whenever the page renders, so the same error is reported again and again: four times for three renders of the page. And `render` has no component stack. Report from `componentDidCatch`, which runs once for each error.' },
  ],

  assessment: [
    { id: 'placement', kind: 'predict', objective: 1, prompt: '`Reviews` throws while rendering. What does the page show?', sample: 'question-placement.tsx', options: [
      { text: 'Nothing: React removes the whole page', correct: true, because: '`Reviews` is outside every boundary. The boundary on the page is around the ticker only.' },
      { text: 'The ticker and the article, without the reviews', correct: false, because: 'Only a boundary above `Reviews` could keep the rest, and there is none.' },
      { text: '“The ticker is not available.” and the article', correct: false, because: 'The ticker did not fail. A boundary catches errors from the components inside it only.' },
      { text: 'The article only', correct: false, because: 'Nothing catches the error, so nothing of the page stays.' },
    ] },
    { id: 'inside', kind: 'spot-bug', objective: 1, prompt: 'Without `reviews`, the whole page disappears, although there is an error boundary. Which line causes it?', sample: 'question-inside.tsx', line: 5, because: 'Line 5 throws while `ReviewList` renders, before the boundary on line 7 exists. A boundary catches errors from the components below it, not from the one that renders it.' },
    { id: 'click', kind: 'boolean', objective: 0, prompt: 'An error thrown in a click handler of a component inside an error boundary makes the boundary show its fallback.', answer: false, because: 'Boundaries catch errors while rendering. An event handler runs later, outside rendering: catch its errors in the handler.' },
    { id: 'hook', kind: 'boolean', objective: 0, prompt: 'Since React 19, an error boundary can be written as a function component with a hook.', answer: false, because: 'React has no hook for catching errors. A boundary is still a class, or a library component that wraps one.' },
    { id: 'report', kind: 'single', objective: 2, prompt: 'Where should a boundary send an error to the error service?', options: [
      { text: 'In `componentDidCatch`', correct: true, because: 'It runs once for each error, after the page is on screen, with the component stack.' },
      { text: 'In `getDerivedStateFromError`', correct: false, because: 'It runs while React renders, and must only return the new state.' },
      { text: 'In `render`, when there is an error', correct: false, because: '`render` runs again whenever the page renders, so the error is reported again and again.' },
      { text: 'In the constructor', correct: false, because: 'The constructor runs before anything has failed.' },
    ] },
    { id: 'news', kind: 'scenario', objective: 1, prompt: 'A news page shows an article, comments from another company’s service, and a share bar. Where should the boundaries go?', options: [
      { text: 'One around the comments, one around the share bar, and one near the top of the app', correct: true, because: 'The extras fail on their own, the article stays, and an error elsewhere still leaves a message instead of an empty page.' },
      { text: 'One around the whole page', correct: false, because: 'Failing comments would take the article with them.' },
      { text: 'One around the article only', correct: false, because: 'The article is what people came for. The extras are the parts that fail, and nothing catches them.' },
      { text: 'None: a try and catch in each component is enough', correct: false, because: 'A component cannot catch errors thrown while its children render. Only a boundary can.' },
    ] },
    { id: 'again', kind: 'single', objective: 2, prompt: 'After Try again, the suggestions fail at once again. Why?', options: [
      { text: 'The shop’s answer is still wrong, so the part throws again', correct: true, because: 'Try again only renders the children again. It helps when the cause can go away, such as a server that did not answer.' },
      { text: 'Try again does not clear the boundary’s state', correct: false, because: 'It does: the children render again, and fail again.' },
      { text: 'A boundary can catch only one error', correct: false, because: 'It catches each error thrown below it while rendering.' },
      { text: 'React remembers the error until the page loads again', correct: false, because: 'The boundary holds the error, and Try again empties it.' },
    ] },
  ],

  challenge: {
    title: 'A tracking page that keeps going', kind: 'build', objective: 1,
    brief: 'The tracking page shows a parcel, its van on a map, and suggestions from a shop. When the map or the suggestions fail, the whole page disappears. Write an error boundary, and use it so that each extra fails on its own, says so, can try again, starts again for another parcel, and tells the team.',
    instructions: [
      'When the map or the suggestions fail, the parcel’s status stays on the page.',
      'Each extra fails on its own, with a message inside `role="alert"` that names it, such as “The suggestions could not be shown.”',
      'The message has a button, “Try again”, that renders the part again.',
      'Choosing another parcel starts the boundaries again.',
      'Each error is reported once, with `report(error, componentStack)`.',
      'Keep `createParcelPage(parts)`, the buttons and the texts as they are. The checks give it parts that fail on purpose.',
    ],
    hints: [
      'A boundary is a class that extends `Component`, with `static getDerivedStateFromError` and `componentDidCatch`.',
      'One class is enough: give it the name of the part, and use it twice.',
      '`componentDidCatch(error, info)` receives `info.componentStack`. Pass both to `report`.',
      'Wrap the two boundaries in `<Fragment key={id}>`, so that another parcel gets new ones.',
    ],
    starter: ['challenge/starter/parcel-page.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/parcel-page.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'One class serves both extras. `getDerivedStateFromError` switches it to its message, and `componentDidCatch` reports the error once, with the component stack. Try again empties the state.' },
      { type: 'code', sample: 'challenge/solution/parcel-page.tsx', marks: [15, 28] },
      { type: 'prose', text: 'Each extra has its own boundary, and the status is outside both. The key makes new boundaries for another parcel, so the error of the last one does not stay.' },
      { type: 'code', sample: 'challenge/solution/parcel-page.tsx', marks: [46, 53] },
    ],
  },

  references: [
    { title: 'React: Catching rendering errors with an error boundary', url: 'https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary' },
    { title: 'React: createRoot, onCaughtError and onUncaughtError', url: 'https://react.dev/reference/react-dom/client/createRoot' },
    { title: 'Next.js: Error handling', url: 'https://nextjs.org/docs/app/getting-started/error-handling' },
    { title: 'Next.js: error.js', url: 'https://nextjs.org/docs/app/api-reference/file-conventions/error' },
    { title: 'react-error-boundary', url: 'https://github.com/bvaughn/react-error-boundary' },
  ],
}
