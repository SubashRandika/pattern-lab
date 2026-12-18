import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'deferred-values',
  cast: { square: ['useDeferredValue'], ring: ['deferredQuery'], circle: ['EntryList'], bar: ['Entry'], frame: ['DictionaryPage'] },

  recap: {
    idea: '`useDeferredValue` gives a component a copy of a value that stays one step behind. The urgent render uses the old copy; React then renders again in the background with the new one, and drops that render when a newer value comes.',
    sample: 'recap.tsx',
    use: ['A slow part that receives a value it does not set itself', 'Keeping old results on screen while new ones load'],
    avoid: ['A slow part that is not wrapped in `memo`, or that receives new objects at every render', 'Expecting fewer requests: it is not a pause before a search'],
    remember: [
      'Give the deferred copy to the slow part only.',
      'Wrap the slow part in `memo`, and pass it values that stay the same.',
      '`query !== deferredQuery` says that the screen is behind.',
      'A second argument, the initial value, makes the first render quick too (React 19).',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a dictionary. Its page has a search box from the design system, which owns the query: you receive it as a prop in `Entries`, your part of the page, and cannot change how it is set. Laying out an entry is slow: here, 8 ms each.' },
    { type: 'evolution', steps: [
      { label: '1. The entries follow the query', note: '`Entries` renders the list with `query`. Each key waits for the list of the new query: the letters appear late, and in bursts.', sample: 'dictionary-1.tsx', marks: [6, 8] },
      { label: '2. Three letters first', note: 'Waiting for three letters makes the first keys quick. From the third, **each key waits for the list again**, and nothing helps the person who knows only the first letter.', sample: 'dictionary-2.tsx', marks: [6, 9] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The update is not yours.** The search box sets the query; you cannot put its update in a transition.',
      '**Most of the work is wasted.** The list for “b” is laid out, and replaced a moment later by the list for “be”.',
      '**Rules about letters help no one.** The person wants results while typing.',
    ] },
    { type: 'prose', text: 'Your list should follow the query when it can, without making the field wait. How?' },
  ],

  concept: [
    { type: 'prose', text: '`useDeferredValue(query)` returns a copy of `query` that may be behind. When `query` changes, React first renders with the **old** copy: an urgent render, quick, because the slow part sees nothing new. Then it renders again in the **background** with the new copy, in small pieces, and drops that render when a newer value comes. Until it is done, the screen keeps the old list.' },
    { type: 'code', sample: 'basic.tsx', marks: [6, 9] },
    { type: 'list', items: [
      'The field shows `query`, so each letter appears at once.',
      'The list receives `deferredQuery`. Type “b” and then “e” quickly: the list for “b” is never shown.',
      '`EntryList` is wrapped in `memo`. In the urgent render it gets the same `query` as before, so it is skipped.',
    ] },
    { type: 'heading', text: 'Showing that the list is behind' },
    { type: 'prose', text: 'While the copy is behind, `query !== deferredQuery`. Dim the old list, mark it `aria-busy`, and say in a status line that it is being looked up.' },
    { type: 'code', sample: 'behind.tsx', marks: [7, 13] },
    { type: 'heading', text: 'The first render' },
    { type: 'prose', text: 'Since React 19, a second argument gives the value for the first render: `useDeferredValue(query, \'\')`. A page opened with a query from its address shows the field at once, and the list follows in the background, as it does for a key.' },
    { type: 'heading', text: 'With Suspense' },
    { type: 'prose', text: 'When the list reads its words from a server with `use`, each new query would suspend, and `Suspense` would replace the list with its loading message. With the deferred copy, the background render waits for the words instead, and the old list stays until they arrive.' },
    { type: 'code', sample: 'server.tsx', marks: [10, 18] },
    { type: 'heading', text: 'Transitions or deferred values' },
    { type: 'table', head: ['You…', 'Use'], rows: [
      ['set the state yourself, in an event', '`startTransition`, around the slow update'],
      ['receive the value, as a prop or from a hook you do not own', '`useDeferredValue`, in the component that is slow'],
    ] },
    { type: 'prose', text: 'Both make the same promise: the urgent update shows at once, the slow one follows and can be dropped. Neither makes the slow part faster, and neither waits for a pause: a deferred value is not a debounce, and it does not send fewer requests by itself.' },
    { type: 'callout', title: 'Pattern or API?', text: '`useDeferredValue` is a **React API**, from React 18; its initial value came in React 19. Keeping a slow part one step behind is a **rendering technique**.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['A field that answers at once, whoever owns its state', 'A slow part wrapped in `memo`'],
      ['Old results instead of a loading message', 'A moment where the list is behind, to show'],
      ['No work wasted on lists nobody will see', 'Props for the slow part that must stay the same between renders'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Transitions** does the same when you set the state yourself.',
      '**Memoization** explains why the slow part needs `memo`, and props that stay the same.',
      '**Suspense** explains what happens while the words load.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'A copy one step behind', sample: 'basic.tsx',
      notes: [
        { lines: [7, 7], text: 'The deferred copy of `query`, for the slow list only.' },
        { lines: [8, 8], text: '`EntryList` comes from `entry-list.tsx`, wrapped in `memo`, so the urgent render skips it.' },
      ],
    },
    {
      stage: 'improved', title: 'Say that the list is behind', sample: 'behind.tsx',
      notes: [
        { lines: [8, 8], text: 'The copy is behind while it differs from `query`.' },
        { lines: [11, 13], text: 'The old list stays, dimmed and marked busy, and a status line says why.' },
      ],
    },
    {
      stage: 'recommended', title: 'Entries, with a quick first render', sample: 'entries.tsx',
      notes: [
        { lines: [6, 6], text: 'The initial value `\'\'` matches no words, so the first render lays out nothing. The list for the page’s query follows in the background.' },
        { lines: [11, 14], text: 'The status line and the busy list, as in the improved version.' },
      ],
    },
    {
      stage: 'typescript', title: 'A typed, memoised list', sample: 'entry-list.tsx',
      notes: [
        { lines: [4, 7], text: 'Each entry is a component of its own, so React can stop between two of them.' },
        { lines: [9, 9], text: '`memo` keeps the props’ type. `list` and `query` must stay the same between renders for it to skip.' },
      ],
    },
    {
      stage: 'real-world', title: 'Words from the server', sample: 'server.tsx',
      notes: [
        { lines: [6, 6], text: 'The words come from a cached promise, read with `use`.' },
        { lines: [11, 18], text: 'With the deferred query, the background render waits for the words, and the old list stays instead of “Loading words…”.' },
      ],
    },
  ],

  playground: {
    files: ['dictionary.tsx', 'entries.tsx', 'entry-list.tsx', 'search-box.tsx', 'words.ts'], entry: 'dictionary.tsx', component: 'DictionaryPage',
    tryThis: [
      'Type “bea” quickly. Then, in `entries.tsx`, give `EntryList` the `query` instead of `deferredQuery`, and type again.',
      'In `entry-list.tsx`, remove `memo(` and its closing `)`. Type “b”, then “e”. Does the field still answer at once?',
      'In `dictionary.tsx`, change `initial = \'\'` to `initial = \'b\'`. What appears first?',
      'In `words.ts`, change `ms = 8` to `ms = 30`. What changes, and what does not?',
    ],
  },

  applications: [
    { title: 'Search boxes you do not own', why: 'A field from a design system or a library sets the query. The results list defers it.' },
    { title: 'Results from a server', why: 'With `use` and `Suspense`, the old results stay while new ones load, instead of a loading message at each key.', sample: 'server.tsx' },
    { title: 'Charts from a slider', why: 'The slider moves smoothly; the chart, which receives the value, follows one step behind.' },
    { title: 'Previews', why: 'A markdown editor shows the text at once, and the preview, which is slow to render, defers it.' },
  ],

  mistakes: [
    { title: 'A slow part without memo', kind: 'performance', wrong: 'mistake-memo-wrong.tsx', right: 'mistake-memo-right.tsx', why: 'Once a list is on screen, the urgent render for each key renders it again with the old value, because nothing tells React to skip it. Each key waits for the list, and the list is drawn twice. Wrap the slow part in `memo`.' },
    { title: 'A new object at every render', kind: 'performance', wrong: 'mistake-object-wrong.tsx', right: 'mistake-object-right.tsx', why: '`{ query: deferredQuery }` is a new object at every render, so `memo` sees new props and never skips. The key waits for the list, as if there were no `memo`. Pass the string itself, or a value that stays the same.' },
    { title: 'A loading message at each key', kind: 'implementation', wrong: 'mistake-fallback-wrong.tsx', right: 'mistake-fallback-right.tsx', why: 'The list reads the words with `use`. Each new query suspends, and `Suspense` replaces the list with “Loading words…” at every key. Read the words for the deferred query: the background render waits, and the old list stays.' },
  ],

  assessment: [
    { id: 'first', kind: 'predict', objective: 0, prompt: 'The list shows the words for “b”. Right after the key “c”, what do the field and the list show?', sample: 'question-first.tsx', options: [
      { text: 'The field says “c”; the list still shows the words for “b”', correct: true, because: 'The urgent render uses the old deferred value. The list for “c” follows in the background.' },
      { text: 'Both show “c”', correct: false, because: 'That would make the key wait for the list.' },
      { text: 'The field still says “b”', correct: false, because: 'The field shows `query`, which is urgent.' },
      { text: 'The list is empty until the words for “c” are ready', correct: false, because: 'The old list stays until the new one is ready.' },
    ] },
    { id: 'object', kind: 'spot-bug', objective: 2, prompt: 'Once a list is shown, each key waits for it again, although `EntryList` is wrapped in `memo`. Which line causes it?', sample: 'question-object.tsx', line: 8, because: 'Line 8 makes a new array at every render, so `memo` sees a new `list` and never skips. Pass `words` itself.' },
    { id: 'owner', kind: 'single', objective: 1, prompt: 'The slow list receives `query` from a component you cannot change. What fits?', options: [
      { text: '`useDeferredValue(query)` in the list’s component', correct: true, because: 'You do not set the state, so you cannot wrap its update. You can defer the value you receive.' },
      { text: '`startTransition` around the list’s render', correct: false, because: '`startTransition` wraps a state update, and the update is not yours.' },
      { text: 'An effect that copies `query` into state', correct: false, because: 'That renders twice for each key, and both renders are urgent.' },
      { text: 'Rendering the list only from three letters', correct: false, because: 'From the third letter, each key waits again.' },
    ] },
    { id: 'debounce', kind: 'boolean', objective: 2, prompt: '`useDeferredValue` waits for the person to stop typing before it updates.', answer: false, because: 'It does not wait for a pause. It renders in the background as soon as it can, and drops that render when a newer value comes.' },
    { id: 'suspense', kind: 'scenario', objective: 1, prompt: 'Search results are read with `use` inside `Suspense`. At every key, the results disappear behind “Loading…”. What keeps them on screen?', options: [
      { text: 'Reading the results for a deferred copy of the query', correct: true, because: 'The background render waits for the new results, and the old ones stay until they arrive.' },
      { text: 'Removing `Suspense`', correct: false, because: 'Something must show while the first results load. Without a boundary, the page waits with nothing.' },
      { text: 'A second `Suspense` around the first', correct: false, because: 'The inner boundary still shows its loading message at each key.' },
      { text: 'Making the server faster', correct: false, because: 'Even a fast server gives the boundary a moment to show its message.' },
    ] },
    { id: 'initial', kind: 'single', objective: 0, prompt: 'What does the second argument of `useDeferredValue(query, \'\')` do?', options: [
      { text: 'It is used for the first render, so the slow part starts with something quick', correct: true, because: 'Since React 19, the first render uses the initial value, and the real one follows in the background.' },
      { text: 'It is shown while the person types', correct: false, because: 'While typing, the old value is shown, not the initial one.' },
      { text: 'It is a fallback for errors', correct: false, because: 'It has nothing to do with errors.' },
      { text: 'It sets how long to wait, in milliseconds', correct: false, because: '`useDeferredValue` does not wait for a time.' },
    ] },
    { id: 'behind', kind: 'boolean', objective: 1, prompt: 'While `query !== deferredQuery`, the list on screen is behind the field.', answer: true, because: 'The list shows the deferred copy. Use this to dim it and say that it is being updated.' },
  ],

  challenge: {
    title: 'A dictionary that keeps up', kind: 'fix', objective: 0,
    brief: 'The dictionary page owns the query, and its search box sets it. Your `Entries` renders the list with the query itself, so each key waits for the list, every list is drawn, and a page opened with a query draws everything before it shows anything. Make the list follow one step behind.',
    instructions: [
      'A key does not wait for the list, and a newer key drops the list for the last one.',
      'When the list is done, it shows the words for the last query.',
      'While the list is behind, keep it on screen inside an element with `aria-busy="true"`, and say so in `role="status"`.',
      'A page opened with a query shows its field at once, and the list after.',
      'Change `Entries` and `EntryList` only. Keep `createDictionary(words, Entry)`, the search box and the page as they are.',
    ],
    hints: [
      '`useDeferredValue(query)` in `Entries`, and give the list the deferred copy.',
      'Wrap `EntryList` in `memo`, so that the urgent render skips it.',
      '`query !== deferredQuery` says that the list is behind.',
      'For the first render, pass an initial value: `useDeferredValue(query, \'\')`.',
    ],
    starter: ['challenge/starter/dictionary.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/dictionary.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: '`memo` lets the urgent render skip the list, and the deferred copy, with `\'\'` for the first render, makes the list follow in the background.' },
      { type: 'code', sample: 'challenge/solution/dictionary.tsx', marks: [12, 15] },
      { type: 'prose', text: 'While the copy is behind, the old list stays, marked busy, and a status line says why.' },
      { type: 'code', sample: 'challenge/solution/dictionary.tsx', marks: [18, 28] },
    ],
  },

  references: [
    { title: 'React: useDeferredValue', url: 'https://react.dev/reference/react/useDeferredValue' },
    { title: 'React: memo', url: 'https://react.dev/reference/react/memo' },
    { title: 'React 19', url: 'https://react.dev/blog/2024/12/05/react-19' },
  ],
}
