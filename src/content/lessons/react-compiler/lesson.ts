import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'react-compiler',
  cast: { square: ['Dashboard'], circle: ['SalesChart'] },

  recap: {
    idea: 'The React Compiler memoizes components and hooks when the app is built, so plain code skips what has not changed. It works only on code that follows the Rules of React, and it cannot make slow work, long lists or large downloads small.',
    sample: 'dashboard.tsx',
    use: ['Many components run with the same props, and hand-written memoization is hard to keep right', 'A new project on Next.js 16 or React 19'],
    avoid: ['The slow part depends on the value that changes. Measure, and change the work itself', 'Code that breaks the Rules of React. Fix it first, or the compiler leaves it as it is'],
    remember: [
      'Turn it on with `reactCompiler: true`, after installing `babel-plugin-react-compiler`. It is off by default.',
      'It caches values and JSX inside each component, so React finds the same elements and skips them.',
      'A component that breaks a rule, such as reading a ref while rendering, is left as written. The lint rules report it.',
      'Hand-written `memo`, `useMemo` and `useCallback` keep working. New code can leave them out.',
    ],
  },

  discover: [
    { type: 'prose', text: 'Your team has followed every performance lesson. The code is full of `memo`, `useMemo` and `useCallback`, each with a list of dependencies to keep right. Now the app moves to Next.js 16, and someone asks: should we turn on the React Compiler, and what happens to all of this?' },
    { type: 'evolution', steps: [
      { label: '1. Memoized by hand', note: 'The chart is wrapped in `memo`, its points in `useMemo` and the handler in `useCallback`. Typing a note runs only `Dashboard`. It works, as long as every dependency stays right.', sample: 'dashboard-memo.tsx', marks: [10, 11] },
      { label: '2. Plain, and compiled', note: 'The same dashboard with no memoization at all. With the compiler on, typing a note also runs only `Dashboard`: **`SalesChart` is skipped**, and nobody wrote a dependency list.', sample: 'dashboard.tsx', marks: [8, 12] },
      { label: '3. One line, and the compiler is gone', note: 'Someone counts the renders in a ref. Reading a ref while rendering breaks a Rule of React, so the compiler **leaves this component as written**. The build gives no error, and the chart runs at every letter again.', sample: 'dashboard-ref.tsx', marks: [6, 7] },
    ] },
    { type: 'heading', text: 'What to find out' },
    { type: 'list', items: [
      '**What it does.** Which work it saves, and how.',
      '**What it needs.** Which code it can compile, and what happens to the rest.',
      '**What it does not do.** Which slow pages stay slow with the compiler on.',
    ] },
  ],

  concept: [
    { type: 'prose', text: 'The React Compiler is a build tool from the React team, stable since version 1.0. It reads each component and hook, finds which values depend on which props and state, and rewrites the function to keep those values in a cache. When the inputs of a value are the same as last time, the function reuses it instead of making it again.' },
    { type: 'prose', text: 'That includes JSX. In the compiled `Dashboard`, the `<SalesChart />` element depends only on the points, so typing a note reuses the same element. React finds the same element as last time and skips it, as **Avoiding Unnecessary Re-renders** showed for `children`. The effect is that of `memo`, `useMemo` and `useCallback` everywhere, and finer: one value at a time.' },
    { type: 'heading', text: 'Turning it on' },
    { type: 'prose', text: 'Install `babel-plugin-react-compiler`, and set `reactCompiler: true` in `next.config.ts`. Next.js 16 supports it as a stable option, but it is not on by default, and builds take a little longer. To introduce it slowly, `compilationMode: \'annotation\'` compiles only the components that start with `\'use memo\'`.' },
    { type: 'code', sample: 'next-config.ts', marks: [5, 5] },
    { type: 'heading', text: 'What it needs: the Rules of React' },
    { type: 'prose', text: 'The compiler assumes that components are pure while rendering: they read props, state and context, and change nothing outside. When it finds code that breaks a rule, such as reading or writing `ref.current` while rendering, it does not stop the build. It leaves that component as written, without any memoization. The official lint rules for hooks report the same code, with the same message.' },
    { type: 'heading', text: 'What it does not do' },
    { type: 'table', head: ['Problem', 'With the compiler'], rows: [
      ['A slow part runs when something unrelated changes', 'Solved: the part is skipped'],
      ['Hand-written dependency lists that can go wrong', 'Not needed in new code'],
      ['A slow calculation that depends on what changed', 'Still slow. The compiler keeps it with the other work of that change'],
      ['A list of 10,000 rows', 'Still 10,000 rows on the page'],
      ['A large library in the download', 'Still downloaded'],
    ] },
    { type: 'prose', text: 'When the orders are added up and filtered by name in one line, the compiler keeps the result of both together, and repeats both at every letter. `useMemo` around the slow part keeps it apart, with the compiler on or off.' },
    { type: 'heading', text: 'Existing code' },
    { type: 'prose', text: 'Hand-written `memo`, `useMemo` and `useCallback` keep working, and are compiled with the rest. New code can leave them out. Remove old ones one at a time, with tests, and measure before and after, as for any change made for speed.' },
    { type: 'callout', title: 'Pattern or API?', text: 'The React Compiler is a **build tool** from the React team, with `\'use memo\'` and `\'use no memo\'` as its directives. Turning it on, and keeping code within the Rules of React so that it can work, is a **performance practice**.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Memoization** is what the compiler writes for you, and still the tool for a slow calculation.',
      '**Rules of React** lists the rules the compiler relies on.',
      '**Measuring Performance** shows whether turning it on helped.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'Turn it on', sample: 'next-config.ts',
      notes: [
        { lines: [3, 3], text: 'The compiler runs through this package, so it has to be installed first.' },
        { lines: [5, 5], text: 'Every component and hook of the app is compiled when it is built.' },
      ],
    },
    {
      stage: 'improved', title: 'Write plain code', sample: 'dashboard.tsx',
      notes: [
        { lines: [8, 8], text: 'A new array at every render, written as if nobody cared. The compiler keeps it until `sales` or `year` change.' },
        { lines: [12, 12], text: 'The setter is always the same, and the points are kept, so the compiler reuses the whole element. Typing a note skips the chart.' },
      ],
    },
    {
      stage: 'recommended', title: 'Keep a slow calculation apart', sample: 'report.tsx',
      notes: [
        { lines: [6, 6], text: '`useMemo` makes adding up the orders a value of its own, which depends only on `orders`. The compiler keeps it as it is.' },
        { lines: [7, 7], text: 'The quick filter by name runs at every letter.' },
      ],
    },
    {
      stage: 'real-world', title: 'One component at a time', sample: 'opt-in.tsx',
      notes: [
        { lines: [1, 1], text: 'In a large app, annotation mode compiles only the components that ask for it.' },
        { lines: [7, 7], text: '`\'use memo\'` asks for it. `Help` has no directive, so it stays as written. When every team is ready, remove the mode and the directives.' },
      ],
    },
  ],

  mistakes: [
    { title: 'Expecting a slow calculation to become fast', kind: 'assumption', wrong: 'mistake-slow-wrong.tsx', right: 'report.tsx', why: 'Type a name, and all the orders are added up again at every letter. The compiler caches the result of a change, not each step of it, and adding up and filtering happen together. Make the slow part a value of its own with `useMemo`, and measure.' },
    { title: 'Expecting a long list to become short', kind: 'performance', wrong: 'mistake-list-wrong.tsx', right: 'mistake-list-right.tsx', why: 'Compiled or not, 10,000 lines put 10,000 elements on the page, and the browser has to lay out every one. The compiler saves work that is repeated, not work that is needed. Show fewer lines at once.' },
    { title: 'Opting out to be safe', kind: 'maintainability', wrong: 'mistake-opt-out-wrong.tsx', right: 'dashboard.tsx', why: 'The component breaks no rule, and `\'use no memo\'` keeps the compiler out for good: the chart runs at every letter, and nobody remembers why. Use the directive only for a component that cannot follow the rules yet, with a note that says why, and remove it when it can.' },
  ],

  assessment: [
    { id: 'default', kind: 'boolean', objective: 0, prompt: 'In Next.js 16, the React Compiler is on by default.', answer: false, because: 'It is a stable option, but it is off by default. Install `babel-plugin-react-compiler` and set `reactCompiler: true`.' },
    { id: 'does', kind: 'single', objective: 0, prompt: 'What does the compiler do to a component?', options: [
      { text: 'It caches the values and the JSX inside it, and reuses them while their inputs are the same', correct: true, because: 'Reused elements are skipped by React, as with `memo`.' },
      { text: 'It wraps the component in `memo`', correct: false, because: 'It works inside the component, one value at a time, and does more than `memo` would.' },
      { text: 'It runs the component on the server', correct: false, because: 'Where a component runs does not change.' },
      { text: 'It removes components that never change', correct: false, because: 'Every component stays. Only work that would be repeated is saved.' },
    ] },
    { id: 'type', kind: 'predict', objective: 0, prompt: 'The compiler is on. The user types one letter. Which components run?', sample: 'question-type.tsx', options: [
      { text: '`Page` and `Counter`', correct: true, because: 'The count depends on the note, so `Counter` gets a new element. The header does not, so its element is reused and skipped.' },
      { text: '`Page`, `Header` and `Counter`', correct: false, because: 'That is what happens without the compiler. With it, the `<Header />` element is kept.' },
      { text: 'Only `Page`', correct: false, because: '`Counter` shows the length of the note, which changed.' },
      { text: 'Only `Counter`', correct: false, because: 'The state is in `Page`, so `Page` runs first.' },
    ] },
    { id: 'rule', kind: 'spot-bug', objective: 1, prompt: 'With the compiler on, this component runs without any memoization. Which line makes the compiler leave it as written?', sample: 'question-rule.tsx', line: 6, because: 'Writing `ref.current` while rendering breaks a Rule of React. The compiler cannot be sure what is safe to reuse, so it does not compile the component. Write refs in event handlers or effects.' },
    { id: 'broken', kind: 'scenario', objective: 1, prompt: 'A component changes a variable outside itself while rendering. The compiler is on. What happens when the app is built?', options: [
      { text: 'The build works, and that component is left as written, without memoization', correct: true, because: 'The compiler skips what it cannot compile safely. The lint rules for hooks report it.' },
      { text: 'The build stops with an error', correct: false, because: 'By default, the compiler skips the component and goes on.' },
      { text: 'The compiler fixes the code', correct: false, because: 'It does not rewrite what your code means. It only saves work that would be repeated.' },
      { text: 'The whole app is left uncompiled', correct: false, because: 'Only that component is skipped.' },
    ] },
    { id: 'helps', kind: 'identify', objective: 2, prompt: 'Which of these problems does the compiler solve by itself?', options: [
      { text: 'A chart runs at every letter of a note it does not show', correct: true, because: 'The chart’s element does not depend on the note, so it is reused and skipped.' },
      { text: 'Filtering 50,000 products is slow at every letter', correct: false, because: 'The filter depends on the text, so it has to run again.' },
      { text: 'A table puts 10,000 rows on the page', correct: false, because: 'The rows are still needed. Show fewer at once.' },
      { text: 'A page downloads a large date library', correct: false, because: 'The compiler does not change what is downloaded.' },
    ] },
    { id: 'existing', kind: 'boolean', objective: 2, prompt: 'With the compiler on, existing `useMemo` and `useCallback` must be removed.', answer: false, because: 'They keep working, and are compiled with the rest. Remove them one at a time, with tests, if you want to.' },
  ],

  references: [
    { title: 'React: React Compiler', url: 'https://react.dev/learn/react-compiler/introduction' },
    { title: 'React: Rules of React', url: 'https://react.dev/reference/rules' },
    { title: 'Next.js: reactCompiler', url: 'https://nextjs.org/docs/app/api-reference/config/next-config-js/reactCompiler' },
  ],
}
