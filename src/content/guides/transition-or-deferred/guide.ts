import type { Guide } from '@/content/schema'

const transition = 'useTransition'
const deferred = 'useDeferredValue'

export const guide: Guide = {
  id: 'transition-or-deferred', slug: 'transition-or-deferred', title: 'useTransition or useDeferredValue?',
  summary: 'Both keep a field quick while a slow part follows. Which one depends on who sets the value.',
  figure: [
    { shape: 'square', box: [8, 14, 44, 44] }, { arrow: [58, 36, 92, 36] }, { shape: 'circle', box: [98, 14, 44, 44] },
    { shape: 'ring', box: [8, 74, 44, 44] }, { arrow: [58, 96, 92, 96] }, { shape: 'circle', box: [98, 74, 44, 44] },
  ],
  reviewed: '2026-12-18',
  cast: { square: ['startTransition'], ring: ['deferredQuery'], circle: ['SongList'] },

  scenario: [
    { type: 'prose', text: 'A music app has two screens with a slow list of songs. Drawing a row takes 8 ms here, so a key that waits for the list arrives late.' },
    { type: 'code', sample: 'start.tsx', marks: [5, 10] },
    { type: 'prose', text: 'On the first screen, your `SongBrowser` owns its filter and sets it in its own event. On the second, another team’s search bar owns the query, and your `Results` only receive it as a prop. Both lists should follow the field without making it wait.' },
  ],

  approaches: [
    {
      name: transition, sample: 'with-transition.tsx', marks: [9, 12], lesson: 'transitions',
      solves: 'Where you set the state yourself, `startTransition` marks the slow update as not urgent. The field’s own value stays urgent; `isPending` says that the list is behind.',
      limits: [
        'It needs the function that sets the state. A value you receive cannot be wrapped.',
        'Two values instead of one: the field’s, and the list’s.',
        'The slow part still needs `memo`, so that the urgent render skips it.',
      ],
    },
    {
      name: deferred, sample: 'with-deferred.tsx', marks: [10, 13], lesson: 'deferred-values',
      solves: 'Where you receive the value, `useDeferredValue` keeps a copy one step behind for the slow part. The urgent render uses the old copy; the new one follows in the background.',
      limits: [
        'It does not run async functions: for a request to the server in an event, a transition fits.',
        'It knows nothing about the event: what happens is decided where the value is set.',
        'The slow part needs `memo`, and props that stay the same between renders.',
      ],
    },
  ],

  differences: [
    { about: 'Where it goes', values: ['Where the state is set, around the update', 'Where the value is used, next to the slow part'] },
    { about: 'What it needs', values: ['The function that sets the state', 'Only the value'] },
    { about: 'How you know it is behind', values: ['`isPending`', '`value !== deferredValue`'] },
    { about: 'Async functions', values: ['Yes, since React 19', 'No'] },
    { about: 'Old content while new data loads with Suspense', values: ['Kept', 'Kept'] },
  ],

  decide: [
    { id: 'owner', ask: 'Do you call the function that sets the state?', answers: [
      { text: 'No: the value comes as a prop, or from a hook that I do not own', choose: deferred, because: 'You cannot wrap an update that is not yours. Defer the value where you use it.', approaches: [deferred] },
      { text: 'Yes, in an event of my component', to: 'async' },
    ] },
    { id: 'async', ask: 'Is the update an async function, such as a request to the server?', answers: [
      { text: 'Yes', choose: transition, because: 'Since React 19, `startTransition` takes async functions, and `isPending` lasts until they end.', approaches: [transition] },
      { text: 'No, it only sets state', to: 'far' },
    ] },
    { id: 'far', ask: 'Is the slow part in the same component as the event, or close to it?', answers: [
      { text: 'Yes', choose: transition, because: 'One place holds the event and the decision: the field’s value urgent, the slow value in a transition.', approaches: [transition] },
      { text: 'No, it is far away, and receives the value through props', choose: deferred, because: 'The slow part can defer what it receives, without the event knowing about it.', approaches: [deferred] },
    ] },
  ],

  recommendation: [
    { type: 'prose', text: 'On the first screen, **`useTransition`**: `SongBrowser` sets the filter in its own event, so it can mark that update as not urgent and keep the field’s value urgent.' },
    { type: 'prose', text: 'On the second screen, **`useDeferredValue`**: `Results` only receive the query, so they defer it where they use it. Both live in one app without trouble, each where it fits.' },
    { type: 'code', sample: 'both.tsx', marks: [5, 12] },
  ],
  unless: [
    'If the list were quick, neither would be needed: keep one value.',
    'If one long function made the list slow, neither would help: split the work into components, or move it to a web worker.',
    'If the search bar’s team offered a way to set the query in a transition, a transition could be used there instead.',
  ],

  references: [
    { title: 'React: useTransition', url: 'https://react.dev/reference/react/useTransition' },
    { title: 'React: useDeferredValue', url: 'https://react.dev/reference/react/useDeferredValue' },
    { title: 'React: How is deferring a value different from debouncing?', url: 'https://react.dev/reference/react/useDeferredValue#how-is-deferring-a-value-different-from-debouncing-and-throttling' },
  ],
}
