import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'memoization',
  cast: { square: ['Inbox'], ring: ['selectedId'], triangle: ['select'], circle: ['MessageRow'], bar: ['ReadingPane'] },

  recap: {
    idea: '`memo` skips a component when every prop is the same as last time. Keep functions and objects the same with `useCallback` and `useMemo`, and change state with updater functions, so that nothing goes stale.',
    sample: 'recap.tsx',
    use: ['A measurement shows many components running with the same props', 'The slow part needs a value that changes, so it cannot be passed in from above'],
    avoid: ['Nothing was measured, or the part is quick', 'Moving state, or passing the part as `children`, would do'],
    remember: [
      '`memo` compares each prop with `Object.is`. A new function, object, array or element is never the same.',
      'Setters from `useState` stay the same. Updater functions let `useCallback` keep `[]`.',
      '`memo` does not stop the component’s own state, or a context it reads.',
      'The React Compiler can add this memoization when the app is built.',
    ],
  },

  discover: [
    { type: 'prose', text: 'Your team builds a mail app. The inbox shows 1,000 messages, and the one you select opens beside them. Selecting a message feels slow, and the Profiler says why: **every row runs**, each time.' },
    { type: 'evolution', steps: [
      { label: '1. The list knows the selection', note: 'The list marks the selected message, so `Inbox` keeps `selectedId`, and every row must be told whether it is the one. Selecting a message runs all 1,000 rows. Passing the rows in from above cannot help: each row needs the value that changed.', sample: 'inbox-1.tsx', marks: [18, 19] },
      { label: '2. memo on the row', note: '`memo` skips a component when its props are the same as last time. Nothing changes: **all 1,000 rows still run**. `onSelect` is a new function at every render, so the props are never the same.', sample: 'inbox-2.tsx', marks: [21, 21] },
      { label: '3. Fixed, then broken again', note: 'Passing `setSelectedId` itself fixes it, because React keeps the same setter: selecting runs two rows. Then each row gets a date, formatted by a new `Intl.DateTimeFormat` at every render, and **all 1,000 rows run again**. One new object is enough.', sample: 'inbox-3.tsx', marks: [18, 18] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Some state has to be high.** When every item must know a value, the state sits above all of them, and a change reaches each one.',
      '**Every render makes new things.** Functions, objects and arrays written while rendering are new each time, even when they hold the same.',
      '**One prop undoes it all.** A single new value in the props, added months later, and every row runs again.',
    ] },
    { type: 'prose', text: 'How do you let 998 rows skip, and keep them skipping as the code changes?' },
  ],

  concept: [
    { type: 'prose', text: 'Sometimes the slow part needs the value that changes. The inbox has to tell every row whether it is the selected one, so the rows cannot be made further up. Measure first. If it is slow, memoization lets each row skip when nothing it receives has changed.' },
    { type: 'heading', text: 'What memo does' },
    { type: 'prose', text: '`memo` wraps a component. When its parent runs, React compares each prop with the one from last time, with `Object.is`. If all are the same, React skips the component, and keeps what it showed. If one differs, the component runs as usual.' },
    { type: 'code', sample: 'inbox.tsx', marks: [12, 22] },
    { type: 'prose', text: '`memo` only looks at props. A component wrapped in `memo` still runs when its own state changes, or a context it reads.' },
    { type: 'heading', text: 'Which props are the same next time' },
    { type: 'table', head: ['Prop', 'The same next time?', 'How to keep it'], rows: [
      ['A string, number or boolean', 'Yes, when the value is equal', 'Nothing to do'],
      ['An object from state', 'Yes, until it is replaced', 'Replace only what changed'],
      ['A setter from `useState`', 'Yes, always', 'Nothing to do'],
      ['A function written while rendering', 'No, new each time', '`useCallback`'],
      ['An object or array made while rendering', 'No, new each time', '`useMemo`, or make it outside the component'],
      ['JSX, such as `children`', 'No, a new element each time', 'Put `memo` on the part inside instead'],
    ] },
    { type: 'heading', text: 'Functions that stay the same' },
    { type: 'prose', text: '`useCallback(fn, deps)` gives back the same function while the dependencies are equal. A function that reads state would need that state as a dependency, and would change with it. An updater function avoids that: `setMessages((current) => …)` gets the latest messages from React, so the function needs no dependency, and never goes stale.' },
    { type: 'code', sample: 'inbox.tsx', marks: [33, 37] },
    { type: 'prose', text: '`useMemo(fn, deps)` does the same for a value. Here it keeps the date formatter, and makes a new one only when `locale` changes. A value that never changes belongs outside the component, with no hook at all.' },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**A comparison at every render**, for every prop of every memoized component.',
      '**Dependencies to keep right.** A missing one leaves an old value inside a function. The official lint rule for hooks reports it.',
      '**It is easy to undo.** One new object or function in the props, and every row runs again, with the comparison on top.',
    ] },
    { type: 'callout', title: 'The React Compiler', text: 'React’s compiler can add this memoization when the app is built, to components and hooks that follow the Rules of React, without `memo`, `useMemo` or `useCallback` in the code. Next.js 16 supports it with the `reactCompiler` option, which is not on by default. This project does not use it, so the samples memoize by hand.' },
    { type: 'callout', title: 'Pattern or API?', text: '`memo`, `useMemo` and `useCallback` are **React APIs**. Using them where a measurement shows a slow part, and nowhere else, is a **performance practice**.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Rows that skip when nothing they receive changed', 'A comparison at every render'],
      ['Long lists that stay quick when one item changes', 'Dependencies to keep right, and stale values when one is missing'],
      ['A fix for parts that need the changing value', 'Code that is harder to read, and easy to undo with one new object'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Avoiding Unnecessary Re-renders** comes first: moving state and passing parts in need no memoization.',
      '**Measuring Performance** shows how to find out whether memoization is needed, and whether it helped.',
      '**Derived State** uses `useMemo` for a calculation that a measurement showed to be slow.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Skip a row when its props are the same', sample: 'row.tsx',
      notes: [
        { lines: [6, 6], text: '`memo` wraps the row. A named function keeps its name in React DevTools.' },
        { lines: [19, 19], text: 'The message comes from the list, a boolean says whether it is selected, and the setter is always the same. Selecting runs only the rows whose `selected` changed.' },
      ],
    },
    {
      stage: 'improved', title: 'Handlers that stay the same', sample: 'handlers.tsx',
      notes: [
        { lines: [20, 23], text: '`select` is made once. Its updater copies only the message that becomes read, so every other message stays the same object.' },
        { lines: [24, 26], text: '`archive` filters the latest messages, which React hands to the updater. No dependency, and nothing stale.' },
        { lines: [32, 32], text: 'The same two functions go to every row, at every render.' },
      ],
    },
    {
      stage: 'recommended', title: 'An inbox that stays quick', sample: 'inbox.tsx',
      notes: [
        { lines: [12, 12], text: 'Each row compares five props: the message, `selected`, the formatter and the two handlers.' },
        { lines: [32, 32], text: '`useMemo` keeps one formatter while `locale` stays the same, so the rows see the same object.' },
        { lines: [48, 48], text: '`ReadingPane` has no `memo`. It is one quick component that changes with every selection anyway.' },
      ],
    },
    {
      stage: 'typescript', title: 'Types that follow the row', sample: 'typed.tsx',
      notes: [
        { lines: [6, 6], text: '`memo` keeps the props of the component it wraps, so the row is used exactly like the function inside.' },
        { lines: [15, 15], text: '`ComponentProps<typeof MessageRow>` reads them back, for code that builds or tests rows.' },
        { lines: [19, 21], text: '`useCallback<RowProps[\'onSelect\']>` gives the handler the type the row expects, so `id` is a number without writing it twice. Clicking the selected message again closes it, with an updater.' },
      ],
    },
    {
      stage: 'real-world', title: 'A board with columns', sample: 'board.tsx',
      notes: [
        { lines: [12, 12], text: 'Each column is wrapped in `memo`, and gets its cards straight from state.' },
        { lines: [30, 34], text: 'Moving a card replaces two arrays, and keeps the third. `move` is made once.' },
        { lines: [37, 37], text: 'A column whose array did not change gets the same props, and is skipped.' },
      ],
    },
  ],

  playground: {
    files: ['inbox.tsx', 'messages.ts'], entry: 'inbox.tsx', component: 'App',
    tryThis: [
      'Add `console.log(\'row\', message.id)` at the top of `MessageRow`, then select a message. How many lines appear? Then select another one.',
      'Remove `useMemo`, and write `const dates = new Intl.DateTimeFormat(locale, { day: \'numeric\', month: \'short\' })`. Select a message again.',
      'Change the dependencies of `select` from `[]` to `[messages]`. What runs when you select a message now, and why?',
      'Archive a message, then another. Now write `archive` as `setMessages(messages.filter((m) => m.id !== id))`, keep `[]`, and try again.',
    ],
  },

  applications: [
    { title: 'Long lists and tables', why: 'Mail, orders and files. Selecting or ticking one row runs the list, and `memo` lets the other rows skip. Measure first: a few dozen quick rows do not need it.', sample: 'inbox.tsx' },
    { title: 'Boards and columns', why: 'Moving a card changes two columns. Columns wrapped in `memo` that get their cards from state skip when their array is the same.', sample: 'board.tsx' },
    { title: 'A chart beside a form', why: 'A slow chart next to fields that change often. When the chart cannot be moved out of the way, `memo` on the chart and `useMemo` for its data keep it still.' },
    { title: 'Values given to many children', why: 'Formatters, settings and handlers passed to every row. `useMemo` and `useCallback` keep them the same, so the rows can skip.' },
  ],

  mistakes: [
    { title: 'Dependencies left out', kind: 'implementation', wrong: 'mistake-stale-wrong.tsx', right: 'mistake-stale-right.tsx', why: 'Archive Ada’s message, then Alan’s, and Ada’s comes back. The function was made once, at the first render, and still sees the first `messages`. Adding `messages` to the dependencies would fix it, but make a new function at every change, so every row would run. An updater function gets the latest messages from React, and needs no dependency. The official lint rule for hooks reports the missing one.' },
    { title: 'memo around children', kind: 'assumption', wrong: 'mistake-children-wrong.tsx', right: 'mistake-children-right.tsx', why: 'Type a note, and the chart runs at every letter. `Panel` is wrapped in `memo`, but its `children` is a new element at every render of `Dashboard`, so its props are never the same. Put `memo` on the slow part itself: `sales` stays the same, so the chart is skipped. Moving the note into a component of its own would work too, without `memo`.' },
    { title: 'A comparison of your own', kind: 'maintainability', wrong: 'mistake-compare-wrong.tsx', right: 'mistake-compare-right.tsx', why: 'Click “Mark all as read”, and the messages still say “(new)”. The comparison looks only at the id and `selected`, so a message that changed looks the same, and its row is skipped. Every prop, and every field a row shows, has to be added to such a comparison, and a forgotten one shows old data. Keep the default, which checks every prop, and keep the props the same instead.' },
    { title: 'A new object for every row', kind: 'performance', wrong: 'mistake-objects-wrong.tsx', right: 'row.tsx', why: 'Each row gets a new `row` object at every render. `memo` compares, finds a new object, and runs the row anyway: all 1,000 rows run, and each pays for the comparison too. Pass what you already have: the message from the list, which stays the same, and `selected` as a boolean.' },
    { title: 'useCallback with nothing to skip', kind: 'overengineering', wrong: 'mistake-callback-wrong.tsx', right: 'mistake-callback-right.tsx', why: '`useCallback` keeps a function the same, which helps only a component that compares its props. A `textarea` and a `button` do not. Here it adds two lists of dependencies to keep right, and saves nothing. Use it for functions you pass to `memo` components, or to the dependencies of another hook.' },
    { title: 'A thousand buttons called “Archive”', kind: 'accessibility', wrong: 'mistake-names-wrong.tsx', right: 'mistake-names-right.tsx', why: 'A screen reader can list the buttons of a page by name, and here it finds 1,000 called “Archive”. Which message does each one archive? A name with the sender and the subject says it. It starts with the word on the button, so people who use voice control can still say “Archive”.' },
  ],

  assessment: [
    { id: 'add', kind: 'predict', objective: 1, prompt: 'The user clicks “Add Tea”. Which components run?', sample: 'question-add.tsx', options: [
      { text: '`Shop` and all three `Product`s', correct: true, because: '`add` depends on `basket`, so after the change it is a new function. Every `Product` gets a new `onAdd`, and runs.' },
      { text: '`Shop` and Tea’s `Product`', correct: false, because: 'Tea’s `name` did not change. What changed is `onAdd`, for every product.' },
      { text: 'Only `Shop`', correct: false, because: '`useCallback` makes a new function whenever `basket` changes, and `memo` sees it.' },
      { text: 'Only Tea’s `Product`', correct: false, because: 'The state is in `Shop`, so `Shop` runs first.' },
    ] },
    { id: 'points', kind: 'spot-bug', objective: 1, prompt: '`Chart` is wrapped in `memo`, and still runs at every letter of the note. Which line makes `memo` useless?', sample: 'question-points.tsx', line: 12, because: '`filter` and `map` make a new array at every render, so `points` is never the same. Keep it with `useMemo(() => …, [sales, year])`.' },
    { id: 'compares', kind: 'single', objective: 0, prompt: 'What does `memo` compare before it skips a component?', options: [
      { text: 'Each prop with the last one, with `Object.is`', correct: true, because: 'A number or a string is the same when it is equal. An object, an array or a function is the same only when it is the very same one.' },
      { text: 'The contents of every object, however deep', correct: false, because: 'That would be slow, and React does not do it. An object with the same contents is a different object.' },
      { text: 'What the component returned last time', correct: false, because: 'Finding that out means running the component, which is what `memo` saves.' },
      { text: 'Only the props that are strings or numbers', correct: false, because: 'It compares every prop, functions and objects included.' },
    ] },
    { id: 'context', kind: 'boolean', objective: 0, prompt: 'A component wrapped in `memo` does not run when a context it reads changes, as long as its props are the same.', answer: false, because: '`memo` only looks at props. A new context value, or the component’s own state, still makes it run.' },
    { id: 'updater', kind: 'boolean', objective: 1, prompt: 'A function made with `useCallback(…, [])` can still change state from the latest value, if it passes an updater function to the setter.', answer: true, because: 'React calls the updater with the latest state. The function itself never needs to see it.' },
    { id: 'stable', kind: 'identify', objective: 1, prompt: 'Which of these props stays the same between renders, with no hook around it?', options: [
      { text: 'A setter from `useState`', correct: true, because: 'React gives back the same setter at every render.' },
      { text: '`() => setOpen(true)`', correct: false, because: 'An arrow function written while rendering is new each time.' },
      { text: '`{ day: \'numeric\' }`', correct: false, because: 'An object written while rendering is new each time.' },
      { text: '`<Icon />`', correct: false, because: 'An element is a new object each time the component that writes it runs.' },
    ] },
    { id: 'fast', kind: 'scenario', objective: 2, prompt: 'Selecting a row runs all 40 rows of a list. The Profiler shows that the whole list takes well under a millisecond. What do you do?', options: [
      { text: 'Nothing. It is fast enough', correct: true, because: 'Memoization has a cost of its own, and code to keep right. Use it where a measurement shows a slow part.' },
      { text: 'Wrap every row in `memo`', correct: false, because: 'It would save almost nothing, and add comparisons and props to keep the same.' },
      { text: 'Wrap every handler in `useCallback`', correct: false, because: 'Without `memo` on the rows, nothing compares the functions.' },
      { text: 'Turn on the React Compiler first', correct: false, because: 'It may be worth it for the whole app, but nothing here needs fixing.' },
    ] },
    { id: 'archive', kind: 'scenario', objective: 1, prompt: 'The rows are wrapped in `memo`, and each gets `onArchive={(id) => setMessages(messages.filter((m) => m.id !== id))}`. What is the best fix?', options: [
      { text: '`useCallback` with an updater function, and no dependencies', correct: true, because: 'The function is made once, and the updater filters the latest messages.' },
      { text: '`useCallback` with `[messages]`', correct: false, because: 'It works, but the function is new whenever the messages change, and then every row runs.' },
      { text: '`useCallback` with `[]`, and the same body', correct: false, because: 'The function keeps the messages of the first render, and archived messages come back.' },
      { text: 'A comparison that ignores `onArchive`', correct: false, because: 'The row would keep an old function, which filters old messages.' },
    ] },
  ],

  challenge: {
    title: 'A quick inbox', kind: 'fix', objective: 1,
    brief: 'The inbox shows a list of messages, and a reading pane with a reply box. Every click and every letter runs all the rows. Someone has already tried `useCallback`, without `memo`, and since then, archiving a second message brings the first one back. Make selecting, archiving and typing run only the rows that change, and make every button work on the latest messages.',
    instructions: [
      'Keep `Inbox({ initial })`, the labels and the buttons as they are. The checks give it messages of their own.',
      'Selecting a message runs only the rows that are selected, or stop being selected.',
      'Typing a reply runs no row, and archiving a message runs no other row.',
      'Every button acts on the latest messages: archiving two in a row removes both.',
      '“Mark all as read” still marks every message.',
    ],
    hints: [
      'Without `memo` on `MessageRow`, every row runs whenever `Inbox` runs. Start there.',
      '`select` is a new function at every render, so a row wrapped in `memo` would still run. Make it once, with `useCallback`.',
      '`archive` was made at the first render, and filters the messages of that render. Give `setMessages` an updater function instead, so that it needs no dependency.',
      'Write `const MessageRow = memo(function MessageRow(…) {…})`. For both handlers, use `useCallback(…, [])` with `setMessages((current) => …)`. Copy only a message that was unread, so the others stay the same objects.',
    ],
    starter: ['challenge/starter/inbox.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/inbox.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Three changes. `memo` lets a row skip when its props are the same. `useCallback` makes `select` and `archive` once, so they are the same props at every render. And updater functions let both work on the latest messages, with no dependencies.' },
      { type: 'code', sample: 'challenge/solution/inbox.tsx', marks: [35, 40] },
      { type: 'prose', text: 'Typing a reply still runs `Inbox`, but every row gets the same props, so all of them are skipped. Moving the reply into the reading pane would keep `Inbox` still as well.' },
      { type: 'code', sample: 'challenge/solution/inbox.tsx', marks: [7, 16] },
    ],
  },

  references: [
    { title: 'React: memo', url: 'https://react.dev/reference/react/memo' },
    { title: 'React: useCallback', url: 'https://react.dev/reference/react/useCallback' },
    { title: 'React: useMemo', url: 'https://react.dev/reference/react/useMemo' },
    { title: 'React: React Compiler', url: 'https://react.dev/learn/react-compiler/introduction' },
    { title: 'Next.js: reactCompiler', url: 'https://nextjs.org/docs/app/api-reference/config/next-config-js/reactCompiler' },
  ],
}
