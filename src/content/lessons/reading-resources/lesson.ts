import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'reading-resources',
  cast: { frame: ['Podcast'], circle: ['loadTranscript'], ring: ['transcript'], square: ['Transcript'], triangle: ['TextSizeContext'] },

  recap: {
    idea: '`use` reads a promise or a context while a component renders, also in a condition or after an early return. A promise on its way suspends the part. A promise that failed throws its error.',
    sample: 'recap.tsx',
    use: ['A part needs data only in some cases, such as when it is open', 'A promise handed down from a click, a router or a Server Component', 'A context read in a condition'],
    avoid: ['Event handlers, effects and `try`/`catch`: `use` works only while a component renders', 'Promises made in the component that reads them'],
    remember: [
      'Turn an answer you expect, such as “not found”, into a value with `.catch` where the promise is made.',
      'Start loading where the need begins, do not wait, and hand the promise down.',
      'A promise read for the first time suspends, even when it has arrived. A transition keeps the screen instead.',
      'Client Components cannot be async. Read the promise with `use`.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a podcast app. When a listener opens an episode, the app starts loading its transcript, so that it is ready when they want it, and hands the promise to `Transcript`. The transcript stays closed until the listener opens it, and it uses the text size they chose.' },
    { type: 'evolution', steps: [
      { label: '1. Read at the top, with the hooks', note: '`Transcript` reads the promise first, where hooks go. Until the transcript arrives, a second later, the page shows **“Loading the transcript…” instead of the button**. It does so at every episode, also for listeners who never open a transcript.', sample: 'episode-1.tsx', marks: [6, 8] },
      { label: '2. Read after the early return', note: 'Below the early return, the button shows at once, and the page works. Is that allowed? And “Live from the allotment” was recorded live and has no transcript. The server says so, the promise fails, `use` throws, and **the error boundary replaces the whole episode**, the player too.', sample: 'episode-2.tsx', marks: [7, 8] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Hooks go at the top.** `use` looks like a hook, so it seems that the part must wait for its data before it can show anything.',
      '**A failure is thrown.** When the promise fails, `use` throws its error, and the nearest error boundary may be around the whole page.',
      '**“No transcript” is not a fault.** It is an answer, and the listener should read it like any other.',
    ] },
    { type: 'prose', text: 'Where may `use` go? And how does a part show an answer such as “there is none”, without an error boundary?' },
  ],

  concept: [
    { type: 'prose', text: '`use` reads a **resource** while a component renders: a promise, or a context. It came with React 19. What it does depends on what you pass it.' },
    { type: 'table', head: ['You pass', '`use`'], rows: [
      ['A context', 'Returns the value of the nearest provider above, as `useContext` does'],
      ['A promise that has arrived', 'Returns its value'],
      ['A promise still on its way', 'Suspends the component. The nearest `Suspense` shows its fallback until the promise settles'],
      ['A promise that failed', 'Throws its error. The nearest error boundary shows its fallback'],
    ] },
    { type: 'heading', text: 'Where it may go' },
    { type: 'prose', text: 'Other hooks must run at the top of a component, in the same order at every render. `use` is the exception: it may be called in a condition, in a loop and after an early return. So `Transcript` returns the button first, and reads the `transcript` only once it is open.' },
    { type: 'code', sample: 'basic.tsx', marks: [6, 8] },
    { type: 'prose', text: 'It must still run while the component renders. Anywhere else, it fails:' },
    { type: 'table', head: ['Where', 'What happens'], rows: [
      ['In a component or a custom hook, while it renders', 'It works, also in a condition, a loop or after an early return'],
      ['In an event handler or an effect', 'React throws: “Context can only be read while React is rendering”, or for a promise a “Suspense Exception”. In a handler, wait for a promise with `await`'],
      ['Inside `try`/`catch`', 'The `catch` receives React’s signal to suspend, not the promise’s error. The linter forbids it'],
      ['In an async component in the browser', 'Only Server Components can be async. React logs an error when a Client Component is'],
    ] },
    { type: 'heading', text: 'A promise read for the first time' },
    { type: 'prose', text: 'React learns what a promise holds by waiting for it. So the first time a part reads a promise, it suspends, even if the promise arrived long ago, and the fallback shows for a moment. A listener who opens the transcript a minute after the episode still sees “Loading the transcript…” flash by.' },
    { type: 'prose', text: 'Open it in a transition instead. React then keeps the button on screen until the transcript can be shown. A transcript that has arrived appears at once, and one still on its way keeps the button, which says so with `isPending`.' },
    { type: 'code', sample: 'transcript.tsx', marks: [11, 17] },
    { type: 'heading', text: 'Where the promise comes from' },
    { type: 'prose', text: '`use` reads a promise. It does not start one. Start loading where the need begins, do not wait for it, and hand the promise down to the part that reads it.' },
    { type: 'table', head: ['Loading starts', 'The promise comes from'], rows: [
      ['When the listener opens an episode', 'The click handler, which keeps it in state, as `Podcast` does'],
      ['When a page opens', 'The router, if it loads data for its routes'],
      ['On the server', 'A Server Component, which passes it as a prop. React sends the value to the browser when it arrives'],
      ['Wherever the data is needed', 'A cache or a data library, which keeps one promise for each piece of data'],
    ] },
    { type: 'prose', text: 'Never from the part that reads it: a promise made while rendering is new at every render.' },
    { type: 'heading', text: 'An answer, not a failure' },
    { type: 'prose', text: 'When the server says that an episode has no transcript, that is an answer. Turn it into a value **where the promise is made**: `loadTranscript` catches `NotFound` and gives `null`. Every other failure stays a failure, and reaches an error boundary, which says that the transcript could not be loaded.' },
    { type: 'code', sample: 'podcast-data.ts', marks: [40, 46] },
    { type: 'prose', text: 'Do not call `.catch` or `.then` in the component that reads. That makes a new promise at every render, which React does not support, and it warns: “A component was suspended by an uncached promise.”' },
    { type: 'callout', title: 'Pattern or API?', text: '`use` is a **React API**, part of React 19. Starting loads where they begin, and turning the answers you expect into values, are ways to use it well.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['A part reads only what it shows, when it shows it', 'A `Suspense` boundary above it, for the moment it waits'],
      ['A context or a promise read in a condition or after an early return', 'Every failure thrown, unless you turn it into a value where the promise is made'],
      ['No loading flags or effects in the part', 'A promise that stays the same between renders: from a parent, a router or a cache'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Suspense** places the boundaries, and keeps one promise for each piece of data.',
      '**Context Provider** provides the values that `use` reads from a context.',
      '**Error Boundaries** catches the failures that a part does not turn into values.',
      '**Transitions** keeps what is on screen while the next render waits.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'Read it when it is shown', sample: 'basic.tsx',
      notes: [
        { lines: [6, 6], text: 'The early return shows the button. Until the listener clicks it, nothing reads the `transcript`.' },
        { lines: [8, 8], text: '`use` comes after the early return. While the transcript is on its way, `Transcript` suspends.' },
        { lines: [16, 18], text: 'The boundary is in the parent, above the part that waits.' },
      ],
    },
    {
      stage: 'improved', title: 'A context, and an answer that there is none', sample: 'missing.tsx',
      notes: [
        { lines: [11, 11], text: '`use` reads the context after the early return too, where `useContext` must not be called.' },
        { lines: [12, 12], text: 'For an episode without a transcript, the promise gives `null`, and the part shows the answer like any other.' },
      ],
    },
    {
      stage: 'recommended', title: 'Opening in a transition', sample: 'transcript.tsx',
      notes: [
        { lines: [13, 13], text: 'The click opens the transcript in a transition. React keeps the button until the transcript can be shown, so one that has arrived appears without the fallback.' },
        { lines: [14, 14], text: 'While it waits, `isPending` changes the text of the button.' },
        { lines: [19, 21], text: 'Both resources are read after the early return: the `transcript`, and the size from `TextSizeContext`.' },
      ],
    },
    {
      stage: 'typescript', title: 'A typed data module', sample: 'podcast-data.ts',
      notes: [
        { lines: [19, 20], text: 'The server’s “there is none” gets a class of its own, so the code can tell it from other failures.' },
        { lines: [31, 38], text: '`fetchTranscript` asks the server at every call, and throws `NotFound` for an episode without a transcript.' },
        { lines: [40, 46], text: '`loadTranscript` returns `Promise<Line[] | null>`. `use` then gives `Line[] | null`, and TypeScript makes the part check for `null` before it reads the lines.' },
      ],
    },
    {
      stage: 'real-world', title: 'A Server Component in Next.js', sample: 'episode-page.tsx',
      notes: [
        { lines: [8, 8], text: 'The page waits for the episode, which it needs for the title.' },
        { lines: [9, 9], text: '`loadTranscript` starts loading without `await`. The `.catch` in it runs on the server, where the error is still a `NotFound`.' },
        { lines: [13, 15], text: 'The promise goes to `Transcript`, a Client Component, as a prop. React sends its value to the browser when it arrives, so it must be something React can send: here, a list of lines or `null`.' },
      ],
    },
  ],

  playground: {
    files: ['podcast.tsx', 'transcript.tsx', 'podcast-data.ts', 'parts.tsx'], entry: 'podcast.tsx', component: 'Podcast',
    tryThis: [
      'Open “Live from the allotment”, then its transcript. Which line turns the server’s answer into “No transcript for this episode.”?',
      'In `transcript.tsx`, move the two `use` lines above `if (!open)`. What does an episode show before you open its transcript?',
      'Open an episode, wait two seconds, and open its transcript. Then replace `startTransition(() => setOpen(true))` with `setOpen(true)`, and do it again. What shows for a moment?',
      'In `podcast-data.ts`, set `server.down` to `true`, and open a transcript. Which message appears, and what stays on the page?',
    ],
  },

  mistakes: [
    { title: 'A try around the read', kind: 'implementation', wrong: 'mistake-try-wrong.tsx', right: 'mistake-try-right.tsx', why: 'Every episode says “No transcript for this episode.”, also those that have one, and it stays so after the transcript arrives. While the promise is on its way, `use` throws React’s signal to suspend, and the `catch` takes it for a failure. React logs that `use` was called inside a try/catch block. Turn the answer into a value where the promise is made, and keep `use` out of any `try`.' },
    { title: 'An async component in the browser', kind: 'assumption', wrong: 'mistake-async-wrong.tsx', right: 'mistake-async-right.tsx', why: 'Server Components may be async, Client Components may not. React logs that `TranscriptText` “is an async Client Component”, and each render returns a new promise: every time the text gets larger, the transcript disappears behind “Loading the transcript…” for a moment. Read the promise with `use` in an ordinary component.' },
    { title: 'Every failure taken for an answer', kind: 'maintainability', wrong: 'mistake-every-wrong.tsx', right: 'mistake-every-right.tsx', why: 'When the server is down, every episode says “No transcript for this episode.” Listeners believe it and do not come back for it, and no error boundary sees the failure. Turn only the answer you expect, `NotFound`, into `null`, and let the rest reach the boundary, which says that the transcript could not be loaded.' },
    { title: 'Waiting before showing the episode', kind: 'performance', wrong: 'mistake-await-wrong.tsx', right: 'mistake-await-right.tsx', why: 'The click waits for the transcript, so the episode opens a second late, although most listeners never read it. Start loading, keep the promise, and show the episode at once: `Transcript` reads the promise when it is opened. In a Server Component, an `await` holds back the page in the same way.' },
  ],

  assessment: [
    { id: 'first', kind: 'predict', objective: 2, prompt: 'The transcript arrived a minute ago, and nothing has read the promise yet. The listener clicks “Show transcript”. What do they see?', sample: 'basic.tsx', options: [
      { text: '“Loading the transcript…” for a moment, then the transcript', correct: true, because: 'React learns what a promise holds by waiting for it, so the first read suspends, even when the promise has arrived. A transition would keep the button instead.' },
      { text: 'The transcript at once', correct: false, because: 'That needs a transition. Here the click sets the state directly, and the first read suspends.' },
      { text: '“Loading the transcript…” for a second, as long as the server takes', correct: false, because: 'The server answered a minute ago. React waits only to learn what the promise holds.' },
      { text: 'Nothing, until the page renders again for another reason', correct: false, because: 'When the promise settles, React tries the part again by itself.' },
    ] },
    { id: 'early', kind: 'boolean', objective: 0, prompt: 'Like other hooks, `use` must be called before any early return.', answer: false, because: '`use` may be called in a condition, in a loop and after an early return. It must still be called while the component renders.' },
    { id: 'failed', kind: 'single', objective: 0, prompt: 'A promise that a component reads with `use` fails. What happens?', options: [
      { text: '`use` throws the error, and the nearest error boundary shows its fallback', correct: true, because: 'A failed promise is thrown like an error while rendering. Turn the failures you expect into values where the promise is made.' },
      { text: '`use` returns `undefined`', correct: false, because: '`use` never returns for a failed promise. It throws.' },
      { text: 'The nearest `Suspense` shows its fallback for ever', correct: false, because: '`Suspense` waits only while the promise is on its way. A failed promise has settled.' },
      { text: '`use` returns the error, for the component to show', correct: false, because: 'It throws the error. To get a value instead, add a `.catch` where the promise is made.' },
    ] },
    { id: 'copy', kind: 'spot-bug', objective: 2, prompt: 'Clicking the button copies nothing, and an error appears in the console. Which line causes it?', sample: 'question-copy.tsx', line: 7, because: 'Line 7 calls `use` in a click handler. `use` works only while React renders, so it throws. In a handler, wait for the promise with `await`, or read it with `use` while rendering and copy the lines you have.' },
    { id: 'where', kind: 'single', objective: 1, prompt: 'The server answers 404 when an episode has no transcript. Where should that become `null`?', options: [
      { text: 'Where the promise is made, with a `.catch` that turns only the 404 into `null`', correct: true, because: 'Every render reads the same promise, and other failures still reach an error boundary.' },
      { text: 'In the component, with `try`/`catch` around `use`', correct: false, because: 'The `catch` also receives React’s signal to suspend, so the part says “No transcript” for every episode.' },
      { text: 'In the component, with `use(transcript.catch(() => null))`', correct: false, because: 'Each render makes a new promise, and React warns about an uncached promise.' },
      { text: 'In an error boundary whose fallback says “No transcript for this episode.”', correct: false, because: 'Then every failure says that there is no transcript, and an answer you expect is treated as an error.' },
    ] },
    { id: 'server', kind: 'scenario', objective: 1, prompt: 'A Server Component shows a recipe and its comments. The comments take 2 seconds, and the recipe should not wait for them. What do you write?', options: [
      { text: 'Start loading the comments without `await`, and pass the promise to a Client Component that reads it with `use` inside `Suspense`', correct: true, because: 'The recipe shows at once. React sends the comments to the browser when they arrive, and the boundary shows its fallback until then.' },
      { text: '`await` the comments in the page, then pass them on', correct: false, because: 'The whole page waits 2 seconds for the comments.' },
      { text: 'An async Client Component that awaits the comments', correct: false, because: 'Client Components cannot be async. React logs an error, and every render waits again.' },
      { text: 'Load the comments in an effect in a Client Component', correct: false, because: 'It works, but the load starts only when the page runs in the browser, and the component needs flags for loading and failure.' },
    ] },
    { id: 'context', kind: 'identify', objective: 0, prompt: 'Which of these reads `TextSizeContext` correctly?', options: [
      { text: '`if (open) { const size = use(TextSizeContext) }`, while the component renders', correct: true, because: '`use` may read a context in a condition, while the component renders.' },
      { text: '`if (open) { const size = useContext(TextSizeContext) }`, while the component renders', correct: false, because: '`useContext` is a hook like the others, and must not be called in a condition.' },
      { text: '`onClick={() => setSize(use(TextSizeContext))}`', correct: false, because: 'A click handler runs after rendering. React throws: “Context can only be read while React is rendering.”' },
      { text: '`useEffect(() => setSize(use(TextSizeContext)), [])`', correct: false, because: 'An effect runs after rendering too, so React throws in the same way.' },
    ] },
  ],

  references: [
    { title: 'React: use', url: 'https://react.dev/reference/react/use' },
    { title: 'React: Suspense', url: 'https://react.dev/reference/react/Suspense' },
    { title: 'React: useTransition', url: 'https://react.dev/reference/react/useTransition' },
    { title: 'React 19', url: 'https://react.dev/blog/2024/12/05/react-19' },
    { title: 'Next.js: Fetching data', url: 'https://nextjs.org/docs/app/getting-started/fetching-data' },
  ],
}
