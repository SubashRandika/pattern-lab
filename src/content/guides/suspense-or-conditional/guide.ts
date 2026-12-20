import type { Guide } from '@/content/schema'

const suspense = 'Suspense'
const conditional = 'Conditional loading'

export const guide: Guide = {
  id: 'suspense-or-conditional', slug: 'suspense-or-conditional', title: 'Suspense or conditional loading?',
  summary: 'Both show something while a part waits. Which one depends on where the data comes from, and on what the part waits for.',
  figure: [
    { shape: 'square', box: [8, 8, 60, 60] }, { shape: 'circle', box: [22, 22, 32, 32] },
    { shape: 'ring', box: [92, 74, 40, 40] }, { arrow: [138, 94, 156, 94] }, { shape: 'circle', box: [160, 76, 36, 36] },
  ],
  reviewed: '2026-12-19',
  cast: { square: ['Suspense'], ring: ['status'], circle: ['BookDetails'] },

  scenario: [
    { type: 'prose', text: 'A bookshop’s book page shows the details of a book, how many are in stock, and the reviews. The details and the stock arrive in 0.4 seconds, the reviews in 1.5. An “Add to basket” button asks the server, which takes 0.6 seconds.' },
    { type: 'code', sample: 'books.ts', marks: [24, 26] },
    { type: 'prose', text: 'The shop’s data module keeps one promise for each piece of data. Three parts read data while the page renders, and one waits for the answer to a click. Each needs something to show while it waits.' },
  ],

  approaches: [
    {
      name: suspense, sample: 'with-suspense.tsx', marks: [19, 25], lesson: 'suspense',
      solves: 'Each part reads its data with `use`, and says nothing about loading. The boundaries decide what shows while the parts wait: the details and the stock together, the reviews later.',
      limits: [
        'It needs a promise that stays the same between renders: from the framework, a data library that supports it, or a cache.',
        'It is for data that a part reads while rendering. The wait for an action, such as Add to basket, is not a boundary’s.',
        'A failed promise is thrown, so an error boundary must catch it.',
      ],
    },
    {
      name: conditional, sample: 'with-status.tsx', marks: [18, 20], lesson: 'conditional-rendering',
      solves: '`BookDetails` keeps one `status` in state, loads in an effect or an event, and returns the right thing for each case: loading, failed or ready.',
      limits: [
        'Every part repeats its cases, and ignores old answers by hand.',
        'What appears together depends on the order in which the answers arrive.',
        'In an effect, the load starts only after the first render.',
      ],
    },
  ],

  differences: [
    { about: 'Where the loading message is', values: ['In a boundary above the part', 'In the part, as a case of its `status`'] },
    { about: 'What the part’s code says', values: ['Only what it needs', 'Every case: loading, failed and ready'] },
    { about: 'What appears together', values: ['What the boundaries group', 'Whatever has arrived'] },
    { about: 'A failure', values: ['Thrown to an error boundary', 'A case that the part shows itself'] },
    { about: 'What it needs', values: ['A promise that stays the same between renders', 'State, and an effect or an event'] },
  ],

  decide: [
    { id: 'action', ask: 'Is the wait the answer to something the person did, such as pressing Add to basket?', answers: [
      { text: 'Yes', choose: `${conditional}, with isPending`, because: 'A boundary waits for what a part reads while rendering. The wait for an action belongs where it started: `isPending` in the button, and the answer as state.', approaches: [conditional] },
      { text: 'No, it is data that the page shows', to: 'source' },
    ] },
    { id: 'source', ask: 'Where does the data come from?', answers: [
      { text: 'An effect that loads it, or a library without Suspense', choose: conditional, because: 'Nothing gives the part a promise that stays the same between renders, so `use` cannot read it. Keep one `status`, and show each case in order.', approaches: [conditional] },
      { text: 'The framework, a data library that supports Suspense, or a promise handed down from where loading starts', to: 'progress' },
    ] },
    { id: 'progress', ask: 'Should the part show how far it has got while it waits, such as “Uploading 3 of 12”?', answers: [
      { text: 'Yes', choose: conditional, because: 'A boundary shows the same fallback until the part is ready. Keep the progress in state, and show it.', approaches: [conditional] },
      { text: 'No, a loading message is enough', choose: suspense, because: 'Each part says only what it needs, and the boundaries decide in one place what appears together.', approaches: [suspense] },
    ] },
  ],

  recommendation: [
    { type: 'prose', text: 'For the book page, **Suspense**: the details, the stock and the reviews come from the shop’s data module, which keeps one promise for each. The details and the stock appear together, and the reviews later, in a boundary of their own.' },
    { type: 'prose', text: 'For Add to basket, **conditional loading**: the wait is the answer to a click, so the button says “Adding…” with `isPending`, and nothing else on the page waits.' },
    { type: 'code', sample: 'both.tsx', marks: [7, 8] },
    { type: 'code', sample: 'basket.tsx', marks: [17, 17] },
  ],
  unless: [
    'If the shop’s data came from an effect, or a library without Suspense, each part would keep a status, until the data layer can give promises.',
    'If the page showed how far an upload had got, that part would keep its progress in state.',
    'If the reviews were needed for the layout, they would share the boundary of the details, and the page would wait for them.',
  ],

  references: [
    { title: 'React: Suspense', url: 'https://react.dev/reference/react/Suspense' },
    { title: 'React: Conditional rendering', url: 'https://react.dev/learn/conditional-rendering' },
    { title: 'React: useTransition', url: 'https://react.dev/reference/react/useTransition' },
    { title: 'React: use', url: 'https://react.dev/reference/react/use' },
  ],
}
