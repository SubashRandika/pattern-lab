import type { Guide } from '@/content/schema'

const hand = 'Memoization by hand'
const compiler = 'React Compiler'

export const guide: Guide = {
  id: 'memoization-or-compiler', slug: 'memoization-or-compiler', title: 'Manual memoization or the React Compiler?',
  summary: 'Both let React skip work that has not changed. The compiler is the better start where you can turn it on, also in an app that is full of memoization by hand.',
  figure: [
    { shape: 'square', box: [8, 40, 48, 48] }, { arrow: [64, 64, 106, 64] },
    { shape: 'circle', box: [116, 12, 28, 28] }, { shape: 'circle', box: [116, 50, 28, 28] }, { shape: 'circle', box: [116, 88, 28, 28] },
  ],
  reviewed: '2026-12-24',
  cast: { square: ['OrdersPage'], circle: ['OrderRow'], ring: ['selectedId'], triangle: ['select'] },

  scenario: [
    { type: 'prose', text: 'A florist sees 300 orders on one page. Above them is a note for the driver. Typing a letter feels slow, and so does selecting an order.' },
    { type: 'code', sample: 'orders-page.tsx', marks: [11, 11] },
    { type: 'prose', text: 'The Profiler shows why: at every letter, all 300 rows run, and each one writes its date again. When we measured it, one letter took about 20 ms. The old tablet in the shop would need longer.' },
    { type: 'prose', text: 'The rows show nothing of the note, so React could skip them. Somebody has to tell it that. Other pages of the app already use `memo` and `useCallback`. Do you add them here too, or turn on the React Compiler?' },
  ],

  approaches: [
    {
      name: hand, sample: 'by-hand.tsx', marks: [25, 27], lesson: 'memoization',
      solves: '`memo` lets a row skip when its props are the same, and `useCallback` keeps `select` the same. A letter now runs no row, and selecting an order runs two at most. Both take less than 1 ms.',
      limits: [
        'One prop that is new each time undoes it: with a function written inside `map`, all 300 rows run again.',
        'Every list of dependencies has to stay right. A missing one leaves an old value in use.',
        'It helps only where somebody has added it.',
      ],
    },
    {
      name: compiler, sample: 'next-config.ts', marks: [5, 5], lesson: 'react-compiler',
      solves: '`OrdersPage` stays as it was, and the build adds the memoization. A letter runs no row. Selecting an order calls all 300, but each keeps its date, and all except two keep all that they show. This takes less than 1 ms too.',
      limits: [
        'The app has to be built with it, and builds take a little longer.',
        'It leaves a component that breaks the Rules of React as written. The build does not stop.',
        'It does not make needed work faster: the first render still writes 300 dates.',
      ],
    },
  ],

  differences: [
    { about: 'Who adds the memoization', values: ['You, for each value and component', 'The build, for each component and hook'] },
    { about: 'What is kept', values: ['What you wrap', 'Each value and each piece of JSX'] },
    { about: 'Rows that run at a letter', values: ['0 of 300', '0 of 300'] },
    { about: 'Rows that run when an order is selected', values: ['2 at most', '300, but nearly all of their work is kept'] },
    { about: 'What makes it fail quietly', values: ['A new function or object in the props, or a missing dependency', 'Code that breaks a Rule of React, or a missing dependency in old memoization'] },
  ],

  decide: [
    { id: 'measured', ask: 'Does the Profiler show parts that run although nothing they show has changed, and is the wait long enough to notice?', answers: [
      { text: 'Yes', to: 'build' },
      { text: 'No, the slow part has to run, because it shows what changed', choose: 'Neither: make the work smaller', because: 'Both ways only skip work that has not changed. Show fewer rows, or make the calculation faster.', approaches: [] },
      { text: 'No, or nobody has measured', choose: 'Plain code', because: 'Add nothing by hand. In a new app you can still turn the compiler on, because it asks for no extra code.', approaches: [] },
    ] },
    { id: 'build', ask: 'Can you build the app with the React Compiler?', answers: [
      { text: 'Yes', to: 'rules' },
      { text: 'No, or not yet', choose: hand, because: 'Add it only where you measured. Measure again afterwards, because one new prop can undo it.', approaches: [hand] },
    ] },
    { id: 'rules', ask: 'Do the lint rules for hooks report something in the slow component?', answers: [
      { text: 'No', choose: compiler, because: 'Leave the component plain. Memoization that is already in the app can stay.', approaches: [compiler] },
      { text: 'Yes, and we can fix it', choose: 'The React Compiler, after the fix', because: 'Until then the compiler leaves that component as written. The fix is worth making in any case.', approaches: [compiler] },
      { text: 'Yes, and it has to stay like that for now', choose: 'The React Compiler, with one memo by hand', because: 'The rest of the app gets the compiler. Wrap the part that it leaves as written in `memo`, and write down why.', approaches: [hand, compiler] },
    ] },
  ],

  recommendation: [
    { type: 'prose', text: 'Turn on the **React Compiler**, and leave `OrdersPage` plain. It is as quick as the version by hand, and there is no list of dependencies to keep right.' },
    { type: 'heading', text: 'The memoization that is already there' },
    { type: 'prose', text: 'Do not take it all out on the same day. It keeps working, and a component that the compiler leaves as written still depends on it. Remove it when you change a component anyway, and measure before and after.' },
    { type: 'prose', text: 'Do not add more “to be safe” either. In new code it saves almost nothing, and it can do harm. On this page, orders can be locked, and `select` is missing that dependency:' },
    { type: 'code', sample: 'locked-page.tsx', marks: [8, 10] },
    { type: 'prose', text: 'After the page is locked, a click still selects an order. The compiler also sees that the list is wrong, so it leaves all of `OrdersPage` as written, and every letter is slower again. The lint rule for hooks reports the missing `locked`. With the compiler on, the best fix is to take `useCallback` out.' },
  ],
  unless: [
    'If the list had 10,000 orders, `memo` on the row would save one or two milliseconds for each selection, even with the compiler on. Creating all those rows would be the larger problem: show fewer at once.',
    'If a calculation is slow and shares its result with something that changes often, keep it apart with `useMemo`, with the compiler on or off.',
    'If the app is large and many components break the rules, start with `compilationMode: \'annotation\'`, and turn the compiler on for one component at a time.',
    'If you write a library, its users may not compile it. Compile it before you publish it, or memoize by hand where it matters.',
  ],

  references: [
    { title: 'React: React Compiler', url: 'https://react.dev/learn/react-compiler/introduction' },
    { title: 'React: memo', url: 'https://react.dev/reference/react/memo' },
    { title: 'Next.js: reactCompiler', url: 'https://nextjs.org/docs/app/api-reference/config/next-config-js/reactCompiler' },
  ],
}
