import type { Guide } from '@/content/schema'

const context = 'Context'
const store = 'External store'

export const guide: Guide = {
  id: 'context-or-store', slug: 'context-or-store', title: 'Context or an external store?',
  summary: 'Both share state between components far apart. Which one depends on how often it changes, and how much of it each part needs.',
  figure: [
    { shape: 'square', box: [8, 10, 48, 48] }, { arrow: [62, 24, 96, 18] }, { arrow: [62, 44, 96, 50] }, { shape: 'circle', box: [102, 4, 26, 26] }, { shape: 'circle', box: [102, 38, 26, 26] },
    { shape: 'ring', box: [8, 74, 48, 48] }, { arrow: [62, 98, 96, 98] }, { shape: 'circle', box: [102, 84, 28, 28] }, { shape: 'circle', box: [150, 84, 28, 28] },
  ],
  reviewed: '2026-12-21',
  cast: { square: ['CurrencyProvider'], ring: ['amounts'], circle: ['Cell'] },

  scenario: [
    { type: 'prose', text: 'A budget is a small spreadsheet of 500 cells. Every cell shows its amount in the currency of the budget. People change the currency once, if at all, and the amounts all the time: while they type, and several people at once.' },
    { type: 'code', sample: 'start.tsx', marks: [7, 12] },
    { type: 'prose', text: 'The first version keeps both in one context. It works, and **each letter typed in one cell runs all 500**. Splitting the context does not help the cells: they all read the `amounts`. Where should each value live?' },
  ],

  approaches: [
    {
      name: context, sample: 'with-context.tsx', marks: [6, 14], lesson: 'context-provider',
      solves: 'Hands one value to every part below, however deep. The state is React’s own, so transitions and the server work as usual.',
      limits: [
        'Every part that reads the context runs at every change, whatever it needs from the value.',
        'Parts can only read what a provider above them gives.',
        'Code outside React can neither read it nor change it.',
      ],
    },
    {
      name: store, sample: 'with-store.tsx', marks: [6, 19], lesson: 'external-stores',
      solves: 'Lets each part read only its piece, with `useSyncExternalStore`. A change runs the parts whose piece has changed. Any code can change it.',
      limits: [
        'Rules to keep: new objects for each change, and the same piece until it changes.',
        'React shows each change at once, also inside a transition.',
        'One store is shared by the whole app, unless you make one for each page and hand it down.',
        'On a server, it would be shared by all visitors. Make a new one for each request.',
      ],
    },
  ],

  differences: [
    { about: 'What runs after a change', values: ['Every part that reads the context', 'Only parts whose piece has changed'] },
    { about: 'Who can change it', values: ['Components below the provider', 'Any code'] },
    { about: 'Two different values on one page', values: ['One provider for each part of the page', 'One store for each, handed down'] },
    { about: 'Transitions', values: ['Work', 'Do not hold it back'] },
    { about: 'What you add', values: ['A provider', 'A store of your own, or a library such as Zustand'] },
  ],

  decide: [
    { id: 'who', ask: 'Who needs the value?', answers: [
      { text: 'One component, or it and its children', choose: 'State in that component', because: 'Nothing has to be shared. Keep it where it is used, and pass it down.', approaches: [] },
      { text: 'Parts far apart', to: 'outside' },
    ] },
    { id: 'outside', ask: 'Does something outside React own or change it, such as a live connection or the browser?', answers: [
      { text: 'Yes', choose: store, because: '`useSyncExternalStore` is made for this. It misses no change, and the whole page shows one value.', approaches: [store] },
      { text: 'No, only my components', to: 'often' },
    ] },
    { id: 'often', ask: 'Does it change often, such as while someone types or drags?', answers: [
      { text: 'No: a theme, a language, the signed-in user', choose: context, because: 'Running every reader now and then costs nothing you would notice, and a context is the simplest way.', approaches: [context] },
      { text: 'Yes', to: 'piece' },
    ] },
    { id: 'piece', ask: 'How much of it does each part need?', answers: [
      { text: 'A small piece: one cell, one row, one shape', choose: store, because: 'Each part chooses its piece, and a change runs only the parts that show it.', approaches: [store] },
      { text: 'All of it', choose: context, because: 'Then every reader has to run anyway, and a store would gain nothing. Keep slow parts from reading it.', approaches: [context] },
    ] },
  ],

  recommendation: [
    { type: 'prose', text: 'The currency belongs in a **context**: every cell shows it, and it hardly ever changes. The amounts belong in a **store**: they change all the time, and each cell needs one. Whether a cell is being edited belongs in **neither**. It is state of that `Cell`.' },
    { type: 'code', sample: 'both.tsx', marks: [6, 16] },
    { type: 'prose', text: 'One amount now runs one cell instead of 500. A change of the currency still runs all 500 amounts, as it must, because each of them shows something new.' },
  ],
  unless: [
    'With 20 cells, one context for everything would be fine. Measure before you add a store.',
    'If the amounts came from a server and were seldom edited, a library for server state would keep them, and give each part its piece.',
    'If a change of an amount started slow work, such as drawing a chart, state in React could follow in a transition. With a store, give the chart a deferred copy.',
  ],

  references: [
    { title: 'React: Passing data deeply with context', url: 'https://react.dev/learn/passing-data-deeply-with-context' },
    { title: 'React: useSyncExternalStore', url: 'https://react.dev/reference/react/useSyncExternalStore' },
    { title: 'Zustand: Initialize state with props', url: 'https://zustand.docs.pmnd.rs/guides/initialize-state-with-props' },
  ],
}
