import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'efficient-context',
  cast: { frame: ['Shop'], square: ['BasketProvider'], ring: ['basket'], triangle: ['BasketBadge'], circle: ['ProductCard'], bar: ['add'] },

  recap: {
    idea: 'Every component that reads a context runs when its value changes, whatever part of it the component uses. So give each value that changes on its own a context of its own, give the functions that change it a context of their own, and keep each value the same while nothing in it changes.',
    sample: 'recap.tsx',
    use: ['Many components read a context, and most need only a part of it', 'A change in one part makes readers of other parts run'],
    avoid: ['A few readers that are quick. One context is simpler', 'Values that always change together, read by the same components'],
    remember: [
      'A reader runs when the value is a different one, compared with `Object.is`. Not when “its” field changes.',
      'Split by what changes together: the user, the theme, the basket.',
      'Put the functions that change state in their own context, made once with `useCallback` or taken from `useReducer`.',
      'Read a context in the component that shows it, not higher up.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A shop keeps everything that many components need in one context: the user, dark mode, the basket, and the functions that change them. The provider gets its readers as `children`, as **Context Provider** showed. Still, adding a product to the basket feels slow on a page with many products.' },
    { type: 'evolution', steps: [
      { label: '1. One value for everything', note: 'Adding Tea gives the context a new value. **Every reader runs**: the header that shows the user, the dark mode button, the badge, and every product card, which only needs `add`.', sample: 'shop-1.tsx', marks: [11, 11] },
      { label: '2. memo on the cards', note: 'Someone wraps the cards in `memo`. Nothing changes: `memo` compares props, and a context the card reads still makes it run.', sample: 'shop-2.tsx', marks: [28, 28] },
      { label: '3. useMemo on the value', note: 'Now the value is the same object while nothing changes. But adding Tea changes the basket, which is part of the value, so it is a new value, and **every reader still runs**.', sample: 'shop-3.tsx', marks: [11, 14] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**A context has one value.** Whatever changes in it, every reader hears about it.',
      '**Shared contexts grow.** Each team adds “just one more thing”, and each makes every reader run more often.',
      '**Most readers only act.** A hundred buttons that add to the basket do not show it, and still run when it changes.',
    ] },
    { type: 'prose', text: 'How do you let each component hear only about the changes it needs?' },
  ],

  concept: [
    { type: 'prose', text: 'When a provider gets a new value, React runs every component that reads that context, and compares the value with `Object.is`. It does not look at which field a component uses. There is no way to read only a part of a context.' },
    { type: 'heading', text: 'Four ways to make fewer readers run' },
    { type: 'table', head: ['Way', 'When', 'In the shop'], rows: [
      ['Split by what changes together', 'Parts of the value change at different times', 'The user, dark mode and the basket each get a context'],
      ['Put the actions apart', 'Many components only change state', '`add` has its own context, and never changes'],
      ['Keep the value the same object', 'The value is an object made while rendering', 'Each provider owns only its state, or `useMemo` keeps the object'],
      ['Read where it is shown', 'A component reads a value only to pass it on', '`BasketBadge` reads the basket itself'],
    ] },
    { type: 'code', sample: 'shop.tsx', marks: [18, 26] },
    { type: 'prose', text: '`BasketProvider` gives two values. The basket changes at every addition, and only the badge reads it. `add` is made once with `useCallback`, and changes state with an updater function, so it is the same function for good: the cards that read it never run because of the basket.' },
    { type: 'heading', text: 'A provider for each part' },
    { type: 'prose', text: 'When each provider owns only its own state, it runs only when that state changes. Then even a new object as its value is fine: it is new exactly when something in it changed. The trouble starts when one provider owns several states, and an object for one part is made again when another part changes.' },
    { type: 'heading', text: 'With a reducer' },
    { type: 'prose', text: '`useReducer` gives a `dispatch` function that React keeps the same at every render. One context for `dispatch` serves every action, and one for the state serves every reader.' },
    { type: 'callout', title: 'When context is not enough', text: 'Some values change very often and are read in many small parts, such as the position of a pointer, or a large table where each row shows one entry. If only a few components need the value, keep it in their own state. If many need a small part each, an external store lets each component read only its part, with `useSyncExternalStore`. Libraries such as Zustand and React Redux use it. Measure first.' },
    { type: 'callout', title: 'Pattern or API?', text: '`createContext`, `use` and `useContext` are **React APIs**. Splitting contexts and keeping their values the same, so that a change reaches only those who need it, is a **performance practice**.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['A change runs only the components that use it', 'More contexts and providers to name and nest'],
      ['Components that only act never run because of the state', 'Two hooks where one did'],
      ['No `memo` needed on the readers', 'A little more thought about what changes together'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Context Provider** shows how to share a value, and why the provider gets `children`.',
      '**Reducers with useReducer** gives the `dispatch` that a context can share.',
      '**Memoization** explains why `memo` does not stop a context change.',
      '**Avoiding Unnecessary Re-renders** keeps state low, which is often better than a context.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Split what changes apart', sample: 'split.tsx',
      notes: [
        { lines: [6, 9], text: 'Dark mode has a provider of its own, which runs only when dark mode changes.' },
        { lines: [11, 14], text: 'The basket has another. Switching dark mode no longer reaches the badge. The function that adds still sits with the basket, though.' },
      ],
    },
    {
      stage: 'improved', title: 'Put the actions apart', sample: 'actions.tsx',
      notes: [
        { lines: [4, 5], text: 'Two contexts: one for what is shown, one for what changes it.' },
        { lines: [9, 9], text: '`useCallback` with no dependency, and an updater function. `add` is the same at every render, and always adds to the latest basket.' },
        { lines: [21, 22], text: 'A card reads only `add`, so adding runs the provider and the badge, and no card.' },
      ],
    },
    {
      stage: 'recommended', title: 'A shop where each change runs its readers', sample: 'shop.tsx',
      notes: [
        { lines: [9, 16], text: '`DarkProvider` owns only dark mode, so its new object appears only when dark mode changes. It also sets the class that the page’s colours follow.' },
        { lines: [18, 26], text: '`BasketProvider` owns only the basket, and gives the basket and `add` apart.' },
        { lines: [46, 59], text: '`Shop` makes the providers and every reader, once. The user does not change, so it needs no state at all.' },
      ],
    },
    {
      stage: 'typescript', title: 'One dispatch for every action', sample: 'reducer.tsx',
      notes: [
        { lines: [3, 3], text: 'Every action the basket understands. TypeScript refuses any other.' },
        { lines: [14, 14], text: '`Dispatch<BasketAction>` is the type of the function `useReducer` returns.' },
        { lines: [17, 21], text: 'React keeps `dispatch` the same at every render, so its context never changes. No `useCallback` needed.' },
        { lines: [27, 31], text: 'Outside the provider the value is `null`, and the hook says where it belongs.' },
      ],
    },
    {
      stage: 'real-world', title: 'Notifications', sample: 'toasts.tsx',
      notes: [
        { lines: [3, 4], text: 'Many components call `notify`. Only the list shows the messages.' },
        { lines: [8, 8], text: '`notify` is made once, so a Save button anywhere never runs because a message arrived.' },
        { lines: [19, 22], text: 'The list reads the messages and announces new ones with `aria-live`.' },
      ],
    },
  ],

  playground: {
    files: ['shop.tsx', 'products.ts'], entry: 'shop.tsx', component: 'App',
    tryThis: [
      'Add `console.log(\'card\', product.name)` at the top of `ProductCard`, and add a product. Does anything appear? Switch on dark mode.',
      'Give `BasketContext` the value `{ basket, add }`, and let the cards read `add` from it. Add a product again.',
      'Remove `useCallback` from `add`, and keep the arrow function. What runs when you add a product now?',
      'Let `ProductCard` read `DarkContext` and give its `li` a class. What runs when you switch dark mode?',
    ],
  },

  applications: [
    { title: 'Shops and baskets', why: 'Hundreds of buttons add to the basket, one badge shows it. Keep the function that adds apart from the basket.', sample: 'shop.tsx' },
    { title: 'Notifications and dialogs', why: 'Any component can show a message or open a dialog. Only one component draws them.', sample: 'toasts.tsx' },
    { title: 'Settings of a whole app', why: 'The language, the theme and the signed-in user change at different times, and are read by different parts. A context for each keeps a change of language away from the parts that only need the user.' },
    { title: 'Editors with a reducer', why: 'A document editor changes its state through many actions. One context for `dispatch`, one for the document, and toolbar buttons never run because the text changed.', sample: 'reducer.tsx' },
  ],

  mistakes: [
    { title: 'A new object as the value', kind: 'performance', wrong: 'mistake-object-wrong.tsx', right: 'mistake-object-right.tsx', why: 'Add Tea, and the dark mode button runs. The provider owns the basket too, so adding runs it, and it makes a new `{ dark, toggleDark }` object. Every reader of `DarkContext` sees a new value. Keep the object with `useMemo`, or give dark mode a provider of its own.' },
    { title: 'An action that sees an old basket', kind: 'implementation', wrong: 'mistake-stale-wrong.tsx', right: 'mistake-stale-right.tsx', why: 'Add Tea, then Coffee, and the badge says 1. `add` was made once, at the first render, and still sees the empty basket. Change the state with an updater function, which gets the latest basket, so that `add` can stay the same and still be right.' },
    { title: 'A context for every field', kind: 'overengineering', wrong: 'mistake-fields-wrong.tsx', right: 'mistake-fields-right.tsx', why: 'Two providers for a name and an email that one form shows together, and nothing else reads. Contexts are for values that components far apart need. Here, one state in the form is shorter, and runs the same.' },
    { title: 'Reading the context high up', kind: 'maintainability', wrong: 'mistake-high-wrong.tsx', right: 'mistake-high-right.tsx', why: '`Store` reads the basket only to pass the count down, so every addition runs `Store`, `Catalogue` and every card below. Read the context in the component that shows it. Then only that component runs, and nobody passes the count through components that do not use it.' },
    { title: 'A count that changes in silence', kind: 'accessibility', wrong: 'mistake-silent-wrong.tsx', right: 'mistake-silent-right.tsx', why: 'People who see the badge notice that it went up. People who use a screen reader hear nothing after “Add Tea”. With `role="status"`, the new count is read out, without moving the focus.' },
  ],

  assessment: [
    { id: 'when', kind: 'single', objective: 0, prompt: 'When does a component that reads a context run because of it?', options: [
      { text: 'When the provider gets a different value, compared with `Object.is`', correct: true, because: 'React compares the value as a whole, whatever part the component uses.' },
      { text: 'When a field that the component reads changes', correct: false, because: 'React does not know which fields a component uses. Any new value makes every reader run.' },
      { text: 'Whenever the provider runs', correct: false, because: 'If the provider runs and gives the same value, the readers are not told.' },
      { text: 'Only when its own props change', correct: false, because: 'A context change makes it run with the same props.' },
    ] },
    { id: 'field', kind: 'boolean', objective: 0, prompt: 'A component that reads only `user` from a context with the value `{ user, basket }` is skipped when only the basket changes.', answer: false, because: 'The whole value is new, so every reader runs. Give the user and the basket a context each.' },
    { id: 'dark', kind: 'predict', objective: 1, prompt: 'The user clicks “Dark mode”. Which components run?', sample: 'question-dark.tsx', options: [
      { text: '`DarkProvider` and `DarkModeButton`', correct: true, because: '`DarkProvider` owns the state, and only the button reads `DarkContext`. `Header` and `Footer` are `children` made by `Page`, so React skips them.' },
      { text: '`DarkProvider`, `Header`, `DarkModeButton` and `Footer`', correct: false, because: 'They are `children` from `Page`, which did not run, and `Header` reads another context.' },
      { text: '`Page` and everything inside it', correct: false, because: 'The state is in `DarkProvider`, so React starts there.' },
      { text: 'Only `DarkModeButton`', correct: false, because: 'The state belongs to `DarkProvider`, so it runs first.' },
    ] },
    { id: 'inline', kind: 'spot-bug', objective: 1, prompt: 'Adding to the basket runs every product card, although the cards read only `AddContext`. Which line causes it?', sample: 'question-add.tsx', line: 8, because: '`add` is a new function at every render of the provider, so `AddContext` gets a new value whenever the basket changes. Make it once with `useCallback(…, [])`, as it already uses an updater function.' },
    { id: 'notify', kind: 'scenario', objective: 1, prompt: 'Forty components call `notify(text)`, and one list shows the messages. Every new message runs all forty. What do you change?', options: [
      { text: 'Give `notify` a context of its own, and make it once', correct: true, because: 'The forty only read the function, which never changes. Only the list reads the messages.' },
      { text: 'Wrap the forty in `memo`', correct: false, because: '`memo` does not stop a change of a context they read.' },
      { text: 'Keep the messages in a `useRef`', correct: false, because: 'Then the list would not run either, and new messages would not appear.' },
      { text: 'Pass `notify` down as a prop instead', correct: false, because: 'Through every component in between, which is what context is for.' },
    ] },
    { id: 'stable', kind: 'identify', objective: 1, prompt: 'Which of these can be a context’s value without `useMemo` or `useCallback`, and still never change?', options: [
      { text: 'The `dispatch` that `useReducer` returns', correct: true, because: 'React keeps it the same at every render.' },
      { text: '`{ dark, toggleDark }`, written in a provider that owns several states', correct: false, because: 'It is a new object whenever the provider runs.' },
      { text: '`(name) => setBasket((current) => [...current, name])`, written in the provider', correct: false, because: 'An arrow function written while rendering is new each time.' },
      { text: '`basket.filter((name) => name !== \'Tea\')`', correct: false, because: '`filter` makes a new array each time.' },
    ] },
    { id: 'pointer', kind: 'scenario', objective: 2, prompt: 'The position of the pointer is in a context, because a tooltip needs it. Two hundred cards read the same context for other values, and every move of the pointer runs them. What is best?', options: [
      { text: 'Keep the position in the tooltip’s own state, out of the context', correct: true, because: 'Only the tooltip needs it. Then a move runs only the tooltip.' },
      { text: 'Wrap the two hundred cards in `memo`', correct: false, because: 'They read the context, so `memo` cannot skip them.' },
      { text: 'Update the position only once a second', correct: false, because: 'The tooltip would lag behind, and the cards would still run.' },
      { text: 'Keep the position in a ref inside the context', correct: false, because: 'Then the tooltip would not run either, and would not move.' },
    ] },
    { id: 'memo', kind: 'boolean', objective: 0, prompt: '`memo` on a component stops it from running when a context it reads changes.', answer: false, because: '`memo` compares props only. A context change makes the component run anyway.' },
  ],

  challenge: {
    title: 'A shop that keeps still', kind: 'refactor', objective: 1,
    brief: 'The shop keeps the user, dark mode and the basket in one context. It works, but every change runs every reader: adding a product runs the header and every card, and so does switching dark mode. Change how the values are shared, so that each change runs only the components that show it.',
    instructions: [
      'Keep `Shop({ user, products })`, the labels and the buttons as they are. The checks give it a user and products of their own.',
      'Adding products counts them in the badge, and dark mode sets the class `dark` on the page.',
      'Adding to the basket runs no product card and not the header.',
      'Dark mode runs no product card and not the header.',
    ],
    hints: [
      'Which components read which part of the value? The header reads the user, the button dark mode, the badge the basket, and the cards only `add`.',
      'Give each part a context of its own. The user never changes, so `Shop` can provide it as it is.',
      'Give dark mode and the basket a provider each, with their own state, and let `Shop` pass the readers to them as `children`.',
      'In the basket’s provider, make `add` once: `useCallback((name) => setBasket((current) => [...current, name]), [])`, and give it its own context. The cards read only that one.',
    ],
    starter: ['challenge/starter/shop.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/shop.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Four values, four contexts. Each provider owns only its own state, so it runs only when that state changes, and the readers it gets as `children` stay as they are.' },
      { type: 'code', sample: 'challenge/solution/shop.tsx', marks: [6, 28] },
      { type: 'prose', text: 'The cards read only `add`, which never changes, so nothing makes them run again. The header reads the user, which comes from the page and does not change.' },
      { type: 'code', sample: 'challenge/solution/shop.tsx', marks: [48, 61] },
    ],
  },

  references: [
    { title: 'React: Passing data deeply with context', url: 'https://react.dev/learn/passing-data-deeply-with-context' },
    { title: 'React: Scaling up with a reducer and context', url: 'https://react.dev/learn/scaling-up-with-reducer-and-context' },
    { title: 'React: useContext, optimizing re-renders', url: 'https://react.dev/reference/react/useContext' },
    { title: 'React: useSyncExternalStore', url: 'https://react.dev/reference/react/useSyncExternalStore' },
  ],
}
