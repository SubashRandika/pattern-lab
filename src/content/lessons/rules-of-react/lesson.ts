import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'rules-of-react',
  cast: { frame: ['App'], square: ['OrderList'], circle: ['orders'], triangle: ['PackingList'], ring: ['lineNumber'] },

  recap: {
    idea: 'React decides when `OrderList` runs, and how often. With the same `orders` it must always give the same result, and change nothing outside itself.',
    sample: 'recap.tsx',
    use: ['You write any component or hook, without exception', 'Something goes wrong only after a second render'],
    avoid: ['The code is in an event handler or an effect. Changes belong there', 'The component made the value in this render. Then it may change it'],
    remember: [
      'Props and state are read only. Copy before you sort or change.',
      'Call hooks at the top, before any early return.',
      'Write `<Row />`, not `Row()`.',
      'Sending, saving and moving the focus belong in an event handler, or in an effect when no event causes them.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You build the orders page for a small warehouse. `OrderList` shows the `orders`, with a number on each line. Below it is a box for notes.' },
    { type: 'prose', text: 'You open the page, and it looks right. Work through what happens next.' },
    { type: 'evolution', steps: [
      { label: '1. It works', note: '`OrderList` counts its lines in `lineNumber`, a variable outside the component. The page shows 1, 2, 3.', sample: 'orders-numbered.tsx', marks: [4, 4] },
      { label: '2. Someone types a note', note: 'Typing makes `App` render again, and `OrderList` with it. `lineNumber` still holds 3, so the lines now say **4, 5, 6**.', sample: 'orders-numbered.tsx', marks: [10, 11] },
      { label: '3. Newest first', note: 'The newest order should be on top, so you add `sort`. It also changes the order for `PackingList`. At the next letter someone types, the warehouse is told to pack **the wrong order first**.', sample: 'orders-sorted.tsx', marks: [9, 9] },
      { label: '4. Nothing to show', note: 'With no `orders`, the list should say so. An early return looks harmless. When the first orders arrive, **the whole page crashes**.', sample: 'orders-early.tsx', marks: [6, 7] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Each version looks right at first.** It goes wrong at a later render, when you have stopped looking.',
      '**You do not decide when that is.** React renders again when state changes, and when a parent renders. It can also start a render and throw it away.',
      '**The cause is far from the damage.** `PackingList` shows the wrong name because of one line in `OrderList`.',
      '**More components make it worse.** Anything that shares the same data or the same variable can be the next to break.',
    ] },
    { type: 'prose', text: 'These look like three different bugs. They have one cause: React expects something of every component, and `OrderList` does not keep to it. What does React expect?' },
  ],

  concept: [
    { type: 'prose', text: 'You never call your components. **React does**, when it wants and as often as it needs. That only works if every component keeps to a few agreements. They are called the **Rules of React**.' },
    { type: 'heading', text: 'Rule 1: rendering is a calculation' },
    { type: 'prose', text: 'While it renders, a component works like a sum: the same input gives the same answer, and doing the sum changes nothing. This is called being **pure**.' },
    { type: 'list', items: [
      '**Same input, same result.** With the same props, state and context, it returns the same thing. Random numbers and the current time break this.',
      '**Nothing outside changes.** No requests, no saving, no changes to variables that were there before this render.',
      '**Props and state are read only.** So are values you have already given to JSX or to a hook. Make a copy, and change that.',
    ] },
    { type: 'callout', title: 'What you may change', text: 'Anything the component made **in this render** belongs to it. Filling a new array with a loop is fine, because nobody else has seen that array yet.' },
    { type: 'heading', text: 'Rule 2: React calls components and hooks' },
    { type: 'prose', text: 'Write `<OrderList />` and let React make the call. If you call `OrderList()` yourself, React does not know that there is a component, so it cannot give it state of its own.' },
    { type: 'heading', text: 'Rule 3: hooks come first, and always all of them' },
    { type: 'prose', text: 'React has no names for your hooks. It knows them by their **order**: the first `useState`, the second, and so on. If one is skipped, the others get the wrong state, or React stops with an error.' },
    { type: 'list', items: [
      'Call hooks at the top level of a component, before any early return.',
      'Never call them in a condition, a loop, an event handler or an ordinary function.',
      'Call them only from a component, or from another hook.',
    ] },
    { type: 'prose', text: 'There is one exception. `use`, which reads a context or a promise, may be called in a condition or a loop.' },
    { type: 'heading', text: 'So where do changes go?' },
    { type: 'table', head: ['You want to', 'Put it in'], rows: [
      ['React to a click, typing or a submit', 'An event handler. This is nearly always the right place'],
      ['Stay connected to something outside React while the component is on the page', 'An effect'],
      ['Work out something to show', 'The render itself, with no state at all'],
    ] },
    { type: 'heading', text: 'What checks the rules for you' },
    { type: 'table', head: ['Tool', 'What it does'], rows: [
      ['Strict Mode', 'During development, it runs every component twice and shows the second result. A pure component looks the same. It does nothing in production'],
      ['The official lint rules for hooks', 'Find most broken rules while you type'],
      ['The React Compiler', 'Speeds up components that keep to the rules. One that visibly breaks them is left as it is'],
    ] },
    { type: 'callout', title: 'Is this a pattern?', text: 'No. A pattern is a choice, and you can leave it out. These rules are an **engineering practice** that every React pattern depends on.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Components that work however often React runs them', 'Quick fixes, such as a variable outside the component'],
      ['Bugs that stay in the component that has them', 'A little more code, for copies and handlers'],
      ['Features that depend on it, such as transitions and the compiler', 'Hooks exactly where you need them'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**State Reducer** uses a reducer, and reducers have to be pure too.',
      '**Render Props** pass a function that React does not know as a component, so it cannot contain hooks.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'Three rules broken', sample: 'list-broken.tsx',
      notes: [
        { lines: [4, 4], text: 'This variable is shared by every render, and by every `OrderList` on the page.' },
        { lines: [7, 7], text: '`sort` changes the array it is called on. That array belongs to the parent.' },
        { lines: [8, 9], text: 'The hook comes after an early return. React does not even complain here. When the list has been empty for a moment, every “Packed” mark is gone.' },
      ],
    },
    {
      stage: 'improved', title: 'Work it out from the props', sample: 'list-pure.tsx',
      notes: [
        { lines: [4, 4], text: 'The three dots make a new array, and only the copy is sorted. The parent keeps its own order.' },
        { lines: [8, 9], text: '`map` already knows the position of each line. There is nothing to count and nothing to remember.' },
      ],
    },
    {
      stage: 'recommended', title: 'Hooks first, changes in handlers', sample: 'list-hooks.tsx',
      notes: [
        { lines: [7, 8], text: 'The hook comes before the early return, so React finds it at every render.' },
        { lines: [10, 13], text: 'Clicking is an event, so the handler changes the state and tells the parent. It runs once for each click, however often React renders.' },
      ],
    },
    {
      stage: 'typescript', title: 'Let TypeScript protect the props', sample: 'list-readonly.tsx',
      notes: [
        { lines: [1, 3], text: '`readonly` says that the list only looks. Sorting the props is now an error in your editor. The lint rules do not notice that one.' },
        { lines: [5, 5], text: '`toSorted` returns a new array, so it does not need a copy first.' },
      ],
    },
    {
      stage: 'real-world', title: 'Find mistakes early', sample: 'strict-root.tsx',
      notes: [
        { lines: [7, 9], text: 'Put `StrictMode` around the whole app. In development it renders twice, so the line numbers would have said 4, 5, 6 the first time you opened the page. Next.js does this for you.' },
      ],
    },
  ],

  playground: {
    files: ['playground.tsx'], entry: 'playground.tsx', component: 'App',
    tryThis: [
      'There are three orders. Why does the list not start at 1?',
      'Type a note, and watch the numbers.',
      'Remove `StrictMode` and run it again. What does the page hide from you now?',
      'Put `StrictMode` back and repair `OrderList`. `map` can give you the position: `(order, index)`.',
    ],
  },

  mistakes: [
    { title: 'A hook inside a condition', kind: 'implementation', wrong: 'mistake-hook-wrong.tsx', right: 'mistake-hook-right.tsx', why: 'When `canEdit` becomes true, React meets a hook that was not there before, and the page crashes. Give the editor a component of its own. Then you can put the **component** in the condition.' },
    { title: 'Calling a component like a function', kind: 'assumption', wrong: 'mistake-call-wrong.tsx', right: 'mistake-call-right.tsx', why: 'It looks shorter, and it works until the list grows. The hooks of every row now belong to `OrderRows`, so one more order means one more hook, and React stops with an error.' },
    { title: 'Sending while rendering', kind: 'maintainability', wrong: 'mistake-send-wrong.tsx', right: 'mistake-send-right.tsx', why: 'The order is sent at every render after the click. Any parent that renders sends it again, and nobody reading the parent would expect that. In the handler it is sent once, because someone clicked once.' },
    { title: 'A new key at every render', kind: 'performance', wrong: 'mistake-random-wrong.tsx', right: 'mistake-random-right.tsx', why: 'A key tells React which item is which. With a random key every item seems new, so React builds the whole list again, and **what people typed is lost**. Use an id that stays with the order.' },
    { title: 'Moving the focus while rendering', kind: 'accessibility', wrong: 'mistake-focus-wrong.tsx', right: 'mistake-focus-right.tsx', why: 'After one failed try, every letter typed in City throws the person back to Street. With a keyboard or a screen reader, the form cannot be filled in. Move the focus once, when they press Save.' },
    { title: 'Copying what you have just made', kind: 'overengineering', wrong: 'mistake-copy-wrong.tsx', right: 'mistake-copy-right.tsx', why: 'The rule protects values from outside. `counts` was made in this render, so you may change it. Copying it for every order is slower and harder to read.' },
  ],

  assessment: [
    { id: 'pure', kind: 'identify', objective: 0, prompt: 'Which of these components is pure?', options: [
      { text: 'It sorts a copy of its `orders` and shows them', correct: true, because: 'The copy was made in this render, and the props stay as they were.' },
      { text: 'It adds one to a counter outside the component, to number its lines', correct: false, because: 'The counter keeps its value between renders, so the same props give other numbers.' },
      { text: 'It reads the clock while rendering, to show how old an order is', correct: false, because: 'The result depends on when React renders, not only on the props.' },
      { text: 'It sets the title of the page while rendering', correct: false, because: 'The page title is outside the component. Rendering must not change it.' },
    ] },
    { id: 'numbers', kind: 'predict', objective: 0, prompt: 'The page shows 1, 2 and 3. Then someone types one letter in the note. Which numbers does the list show?', sample: 'orders-numbered.tsx', options: [
      { text: '4, 5 and 6', correct: true, because: 'The variable lives outside the component, so it still holds 3 when the list runs again.' },
      { text: '1, 2 and 3', correct: false, because: 'That would need the variable to start at 0 for each render, and nothing resets it.' },
      { text: '2, 3 and 4', correct: false, because: 'The list adds one for each order, not one for each render.' },
      { text: 'None, because the list is not shown any more', correct: false, because: 'The list renders again without an error. Only its numbers are wrong.' },
    ] },
    { id: 'where', kind: 'scenario', objective: 1, prompt: 'When someone clicks “Pack”, the order must be sent to the warehouse, once. Where do you send it?', options: [
      { text: 'In the click handler', correct: true, because: 'The click is the reason for sending, and the handler runs once for each click.' },
      { text: 'In the component, when its state says packed', correct: false, because: 'Then it is sent again at every render after the click.' },
      { text: 'In an effect that watches the state', correct: false, because: 'It might work, but it hides the reason. Anything else that sets the state would also send.' },
      { text: 'In `useMemo`, so that it runs only once', correct: false, because: '`useMemo` is for calculations. React may run it again, and it has to be pure too.' },
    ] },
    { id: 'local', kind: 'boolean', objective: 0, prompt: 'A component may use `push` on an array that it created during the same render.', answer: true, because: 'Nobody else has seen that array yet, so nothing outside the component changes.' },
    { id: 'early', kind: 'spot-bug', objective: 2, prompt: '`amount` is `null` while the total is loading. When it arrives, the page crashes. Which line breaks the rules?', sample: 'question-hooks.tsx', line: 9, because: 'This hook is skipped while the total is loading, so React suddenly finds one hook more than before. Move it above the early return.' },
    { id: 'strict', kind: 'single', objective: 1, prompt: 'During development, your list shows every order twice. Without Strict Mode it looks right. What do you do?', options: [
      { text: 'Look for something the component changes while it renders', correct: true, because: 'Strict Mode runs the component twice. The list is only doubled if the first run left something behind.' },
      { text: 'Remove Strict Mode, because it doubles the list', correct: false, because: 'It only showed you the mistake. The same thing will happen at the next render in production.' },
      { text: 'Filter out the orders that appear twice', correct: false, because: 'That hides the result and leaves the cause. Something still changes at every render.' },
      { text: 'Nothing, because it cannot happen in production', correct: false, because: 'Strict Mode does nothing in production, but components still render more than once there.' },
    ] },
    { id: 'production', kind: 'boolean', objective: 1, prompt: 'In production, Strict Mode also runs every component twice.', answer: false, because: 'The extra checks happen only during development, so your users do not wait for them.' },
    { id: 'use', kind: 'single', objective: 2, prompt: 'Which of these may you call inside an `if`?', options: [
      { text: '`use`', correct: true, because: 'React does not track it by its order, so a condition or a loop is allowed.' },
      { text: '`useState`', correct: false, because: 'React finds each state by the order of the hooks, and a skipped one moves the others.' },
      { text: '`useEffect`', correct: false, because: 'Put the condition inside the effect instead.' },
      { text: 'A custom hook of your own', correct: false, because: 'A custom hook calls other hooks, so it follows the same rule.' },
    ] },
  ],

  references: [
    { title: 'React: Components and Hooks must be pure', url: 'https://react.dev/reference/rules/components-and-hooks-must-be-pure' },
    { title: 'React: Rules of React', url: 'https://react.dev/reference/rules' },
    { title: 'React: StrictMode', url: 'https://react.dev/reference/react/StrictMode' },
  ],
}
