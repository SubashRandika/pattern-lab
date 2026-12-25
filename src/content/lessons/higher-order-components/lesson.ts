import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'higher-order-components',
  cast: { frame: ['ShopPage'], circle: ['Card'], triangle: ['withStock'], square: ['withPrice'], bar: ['withCustomer'], ring: ['price'] },

  recap: {
    idea: 'A function takes a component, and returns a new one that gives it more props. A custom hook does the same today, in plain sight.',
    sample: 'recap.tsx',
    use: ['Old parts already use the wrapper: keep it, with a hook inside', 'React or a library gives you one, such as `memo`'],
    avoid: ['You want to share new logic. Write a custom hook', 'You want a frame around something. Take `children`'],
    remember: [
      'Wrap once, outside every component.',
      'Hand on every prop, and add as few as you can.',
      'When two wrappers give the same prop, the inner one wins, without an error.',
      'Since React 19, `ref` is a prop, so a function hands it on too.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A costume hire has a page with its costumes. The pirate costs €12 a day. This morning a customer calls, and asks why the page says **€180 a day**.' },
    { type: 'prose', text: 'You look for the 180. The card is short, and does nothing wrong:' },
    { type: 'evolution', steps: [
      { label: '1. The card', note: '`Card` gets a `price`, and shows it. The page gives only an `id`. So where does `price` come from? No line of the card or of the page says it. The only hint is at the end: three functions, one around the other.', sample: 'costume-card.tsx', marks: [6, 15] },
      { label: '2. The wrappers', note: '`withPrice` gives the 12. Then `withStock` spreads the record of the storeroom, which has a price as well: what a new costume costs. **It comes last, so it wins.** Both are numbers, and TypeScript is content.', sample: 'wrappers.tsx', marks: [17, 22] },
      { label: '3. In another order', note: 'Somebody puts `withPrice` inside. The page is right again. But nothing says that the order matters, and the next person who sorts these lines brings the 180 back.', sample: 'costume-card-swapped.tsx', marks: [11, 15] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Nobody sees who gives what.** To find where a prop comes from, you have to open each wrapper.',
      '**All wrappers share one set of names.** Each new one can hit a name that another already gives.',
      '**There are more layers than parts.** For one card on the page, React runs four components.',
    ] },
    { type: 'prose', text: 'Whole apps were written like this, and for good reasons. How do you read such code, and how do you get out of it without breaking 40 pages?' },
  ],

  concept: [
    { type: 'prose', text: 'A **higher-order component** is a function that takes a component and returns a new one. The new one renders the old one, and gives it something: data, a handler, a check. The short name is **HOC**, and the name of the function usually starts with `with`.' },
    { type: 'heading', text: 'How to read one' },
    { type: 'code', sample: 'with-stock-bridge.tsx', marks: [6, 12] },
    { type: 'list', items: [
      '**The outer function runs once**, when the file loads. `Inner` is the component that it gets.',
      '**The inner function is the component** that the pages use. React runs it at every render.',
      '**`{...props}`** hands on what the page gave. What stands after it is added, or **replaced**.',
    ] },
    { type: 'heading', text: 'Why they existed' },
    { type: 'prose', text: 'Before 2019, only a class could have state and lifecycle methods, and there were no hooks to hold shared logic. A component around another one could hold it. So the way to share “knows the stock” was to wrap. Hooks took this reason away: a function component can call `useStock` itself.' },
    { type: 'heading', text: 'The card with hooks' },
    { type: 'code', sample: 'costume-card-hook.tsx', marks: [9, 11] },
    { type: 'prose', text: 'Each value has a line that says where it comes from, and a name that the card chooses. `price` and `stock.price` stand side by side. And React runs one component instead of four.' },
    { type: 'table', head: ['With wrappers', 'With hooks'], rows: [
      ['Props appear, and the card does not say from where', 'One line for each value'],
      ['Two with the same name: one is lost', 'You choose the names'],
      ['One component more for each wrapper', 'No component more'],
      ['Works around a class too', 'Works in functions only'],
      ['The React Compiler leaves the component inside alone', 'The compiler can improve the card'],
    ] },
    { type: 'heading', text: 'What a wrapper loses' },
    { type: 'list', items: [
      '**What hangs on the component.** `CostumePage.title` is not there on the wrapped one. Copy it by hand.',
      '**Its name.** React’s tools show `WithStock` for each of them, unless you set a `displayName`.',
      '**The ref, sometimes.** Since React 19, `ref` is a prop, so a **function** that hands on its props hands on the ref too. A **class** keeps it: the page gets the object of the wrapper.',
    ] },
    { type: 'callout', title: 'Old advice about refs', text: 'Many articles say that a ref never goes through a higher-order component. That was true before React 19, and is still true when the wrapper is a class.' },
    { type: 'heading', text: 'Which ones stay' },
    { type: 'prose', text: '`memo` also takes a component and returns one. It does not add props. It decides **whether** the component runs, which a hook inside the component cannot do. Use it as before.' },
    { type: 'heading', text: 'What to do' },
    { type: 'table', head: ['What you have', 'What to do'], rows: [
      ['New logic to share', 'A custom hook'],
      ['A wrapper that 40 parts use, and that works', 'Keep it. Put a hook inside when you touch it'],
      ['A class that needs the logic', 'Wrap it, or put a small function around it'],
      ['The same frame around many things', 'A component with `children`'],
      ['A library that offers both', 'Its hook in new code'],
    ] },
    { type: 'callout', title: 'Pattern or API?', text: 'Higher-order components are a **logic reuse pattern**. The idea is that of a higher-order function, which takes or returns a function. React has nothing special for it. For new code, the pattern is **legacy**.' },
    { type: 'heading', text: 'Related patterns' },
    { type: 'list', items: [
      '**Custom Hooks** is what you write today.',
      '**Render Props** solved the same problem, and lets the page see the value.',
      '**Class Components** explains the classes that many old wrappers return.',
      '**Refs as Props** shows how a ref travels.',
      '**Memoization** explains `memo`.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'As it was written before hooks', sample: 'with-stock-class.tsx',
      notes: [
        { lines: [4, 5], text: 'A function that returns a class. Every call makes a new class.' },
        { lines: [6, 20], text: 'The logic that somebody wanted to share. This part is what a hook replaces.' },
        { lines: [23, 23], text: 'The order matters. The record comes after the props of the page, so it wins.' },
      ],
    },
    {
      stage: 'improved', title: 'A wrapper with good manners', sample: 'with-stock-safe.tsx',
      notes: [
        { lines: [4, 4], text: 'It adds one prop, `stock`, with everything in it. One name is easy to find, and hits nothing else.' },
        { lines: [11, 11], text: 'Everything that the page gave goes on, also what the wrapper does not know.' },
        { lines: [13, 13], text: 'React’s tools now show `withStock(Shelf)`.' },
        { lines: [21, 21], text: 'It is called once, outside every component. `<Id>` says what a page has to give, because TypeScript cannot work it out here.' },
      ],
    },
    {
      stage: 'recommended', title: 'A hook', sample: 'costume-card-hook.tsx',
      notes: [
        { lines: [4, 6], text: 'All the logic of the wrapper, without a component around it.' },
        { lines: [9, 11], text: 'You can read where each value comes from. Two prices are no problem.' },
      ],
    },
    {
      stage: 'real-world', title: 'Old parts and new ones', sample: 'with-stock-bridge.tsx',
      notes: [
        { lines: [5, 5], text: 'The editor strikes the name through, and says what to use now. Nothing breaks.' },
        { lines: [10, 10], text: 'The wrapper has no logic left. It calls the hook, and gives the old prop. When the last old part is gone, delete it.' },
      ],
    },
  ],

  playground: {
    files: ['shop-page.tsx', 'costume-card.tsx', 'wrappers.tsx', 'shop.ts'], entry: 'shop-page.tsx', component: 'ShopPage',
    tryThis: [
      'Find the line that makes the pirate cost €180. Which file did you have to open?',
      'Repair it in `wrappers.tsx`, so that the order of the wrappers no longer matters.',
      'Write `useStock` in `wrappers.tsx`, and let `withStock` call it.',
      'Write `Card` without any wrapper. How many names are in the file now?',
    ],
  },

  applications: [
    { title: 'memo', why: '`memo(Card)` returns a component that React skips while the props are the same. It has to stand outside the component, so it is a wrapper and will stay one.' },
    { title: 'Older Redux code', why: '`connect` takes a component, and gives it values from the store as props. Its two functions say which. In new code, `useSelector` and `useDispatch` do this.' },
    { title: 'An error boundary around a part', why: 'A boundary has to be above the part that fails. Some libraries offer a wrapper for it, so that every page that uses the part gets the boundary as well.' },
    { title: 'Moving 40 parts, one by one', why: 'The hook gets the logic, and the wrapper calls the hook. Old and new parts then share one source, and nobody has to change everything in one week.', sample: 'with-stock-bridge.tsx' },
  ],

  mistakes: [
    { title: 'Wrapping inside a component', kind: 'implementation', wrong: 'mistake-render-wrong.tsx', right: 'mistake-render-right.tsx', why: 'Each render calls `withStock` again, and gets a **new** component. React has never seen it, so it takes the old card away and builds another. The note that somebody typed is gone. The lint rules of React report this. Wrap once, outside.' },
    { title: 'Spreading a whole record', kind: 'maintainability', wrong: 'mistake-spread-wrong.tsx', right: 'mistake-spread-right.tsx', why: 'The page gives €12, and the record replaces it with €180. Today it is the price, tomorrow a new field from the server that hits another prop. Give one prop, and put the record in it.' },
    { title: 'Keeping props for itself', kind: 'accessibility', wrong: 'mistake-props-wrong.tsx', right: 'mistake-props-right.tsx', why: 'The wrapper picks two props, and forgets the others. The page writes `disabled` and `aria-label`, and neither arrives: the button can be clicked, and a screen reader does not get its name. Take out what you need, and hand on the rest.' },
    { title: 'A new function in each render', kind: 'performance', wrong: 'mistake-memo-wrong.tsx', right: 'mistake-memo-right.tsx', why: '`BigPicture` is wrapped in `memo`, but its `onHire` is a new function each time. So it always runs. Keep the function with `useCallback`. The React Compiler does not do this for you here, because it leaves components inside such a function alone.' },
    { title: 'A wrapper for a frame', kind: 'overengineering', wrong: 'mistake-frame-wrong.tsx', right: 'mistake-frame-right.tsx', why: '`withFrame` shares no logic, only a border and a title. A component with `children` does it, and the page shows what is inside what.' },
  ],

  assessment: [
    { id: 'what', kind: 'identify', objective: 0, prompt: 'Which of these is a higher-order component?', options: [
      { text: '`memo`, in `const Row = memo(PlainRow)`', correct: true, because: 'It takes a component and returns one.' },
      { text: '`useStock`, in `const stock = useStock(id)`', correct: false, because: 'It is a hook. It returns a value, not a component.' },
      { text: '`Frame`, in `<Frame><Hours /></Frame>`', correct: false, because: 'It is a component that gets others as `children`.' },
      { text: '`List`, in `<List>{(item) => <Row item={item} />}</List>`', correct: false, because: 'It takes a function that returns elements. That is a render prop.' },
    ] },
    { id: 'order', kind: 'predict', objective: 0, prompt: 'What does `<ShopSign />` show?', sample: 'question-order.tsx', options: [
      { text: 'Sale', correct: true, because: '`WithShop` gives “Costumes” to `WithSale`, which replaces it with “Sale” on the way to `Sign`.' },
      { text: 'Costumes', correct: false, because: '`withShop` stands on the outside, so its label is the first and not the last.' },
      { text: 'Nothing, because the page gives no label', correct: false, because: 'The wrappers give one.' },
      { text: 'An error, because two wrappers give a label', correct: false, because: 'Nobody checks this. That is why it is hard to find.' },
    ] },
    { id: 'spot', kind: 'spot-bug', objective: 1, prompt: 'Somebody types a size, and switches the light on. The size is gone. Which line is the reason?', sample: 'question-spot.tsx', line: 17, because: 'It makes a new component at every render of `FittingRoom`. React removes the old field with its state, and builds another.' },
    { id: 'ref', kind: 'boolean', objective: 1, prompt: 'In React 19, a ref reaches the component inside a wrapper, if the wrapper is a function that hands on all its props.', answer: true, because: '`ref` is a prop like the others now. With a class as the wrapper, the page would get the object of the wrapper.' },
    { id: 'lost', kind: 'scenario', objective: 1, prompt: 'A menu shows `Page.title` for each page. Since the pages are wrapped in `withLogin`, the menu is empty. What happened?', options: [
      { text: '`withLogin` returns a new component, which has no `title`', correct: true, because: 'What hangs on the component inside does not come along. Copy it, or keep the titles in a list of their own.' },
      { text: '`title` has to be a prop', correct: false, because: 'The menu reads it from the component, not from its props.' },
      { text: '`withLogin` was called while rendering', correct: false, because: 'Then typed text and other state would be lost. The title is missing in any case.' },
      { text: 'Nobody is signed in', correct: false, because: 'The title is not something that a user has. It would be missing for everybody.' },
    ] },
    { id: 'new', kind: 'scenario', objective: 2, prompt: '40 parts use `withStock`. You write a new part, a function, that also needs the stock. What do you do?', options: [
      { text: 'Move the logic into `useStock`, let `withStock` call it, and use the hook in the new part', correct: true, because: 'There is one source for the logic, the 40 parts stay as they are, and the new one can be read.' },
      { text: 'Use `withStock`, so that all parts look the same', correct: false, because: 'It works, and makes 41 parts that hide where their props come from.' },
      { text: 'Rewrite the 40 parts first', correct: false, because: 'They work. The new part does not have to wait for them.' },
      { text: 'Copy the logic into the new part', correct: false, because: 'Then a repair in one place does not reach the other.' },
    ] },
    { id: 'why', kind: 'single', objective: 2, prompt: 'Why is a hook easier to read than a wrapper?', options: [
      { text: 'The component itself says which values it takes, and gives them names', correct: true, because: 'You find the source of each value in the component, and two of the same name cannot meet.' },
      { text: 'A hook runs only once', correct: false, because: 'It runs at every render of the component that calls it.' },
      { text: 'A hook shares its state between all components', correct: false, because: 'Each component that calls it has its own state. Here, they only read the same storeroom.' },
      { text: 'Wrappers no longer work in React 19', correct: false, because: 'They do. `memo` is one of them.' },
    ] },
    { id: 'frame', kind: 'scenario', objective: 2, prompt: 'Six parts should stand in a box with a title. A colleague writes `withBox(Part, title)`. What do you propose?', options: [
      { text: 'A component `Box` with a `title` and `children`', correct: true, because: 'There is no logic to share. The page then shows the box and what is in it.' },
      { text: 'A hook `useBox`', correct: false, because: 'A hook shares logic. This is something on the page, so it is a component.' },
      { text: '`withBox`, but called while rendering, so that the title can change', correct: false, because: 'That would build the part again at each render, and lose its state.' },
      { text: 'The same box written in each of the six parts', correct: false, because: 'Then a new look of the box is a change in six files.' },
    ] },
  ],

  challenge: {
    title: 'Get the logic out of the wrapper', kind: 'refactor', objective: 2,
    brief: 'Forty old parts of the costume hire use `withStock`, and new parts want a hook. Write `useStock`, and let `withStock` call it. The wrapper has two faults, and they have to go as well: it replaces the price of the page, and it keeps the ref.',
    instructions: [
      '`useStock(id)` gives the number that is left, and follows each change and another `id`.',
      '`withStock(Part)` still gives `left` to the part, and nothing else from the record.',
      'Every prop of the page reaches the part, also `price` and `ref`.',
      'When the number changes, the part stays: a text that somebody typed is still there.',
      'When a part is gone, nothing watches for it any more.',
      'The shop comes from `ShopContext`. You do not have to change `app.tsx`.',
    ],
    hints: [
      'Begin with the hook. What the class does in three methods is one effect, and `use(ShopContext)` gives you the shop.',
      '`shop.watch` tells a whole record. Keep only the number of it.',
      'When the hook works, the wrapper needs no class. A function that returns a function is enough, and `ref` comes along with the other props.',
      'The wrapper is `return function WithStock(props: P) { return <Inner {...props} left={useStock(props.id)} /> }`. The effect of the hook is `useEffect(() => shop.watch(id, (record) => setLeft(record.left)), [shop, id])`.',
    ],
    starter: ['challenge/starter/stock.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/stock.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The class is gone, and its three methods are one effect. The hook hands out a number and not the record, so there is nothing that could replace the price of the page.' },
      { type: 'code', sample: 'challenge/solution/stock.tsx', marks: [11, 22] },
      { type: 'prose', text: 'The wrapper has one line left. It is a function that hands on all its props, so the ref arrives too. The forty parts did not change, and each of them can move to the hook when somebody works on it anyway.' },
    ],
  },

  references: [
    { title: 'React: Reusing logic with custom hooks', url: 'https://react.dev/learn/reusing-logic-with-custom-hooks' },
    { title: 'React (old documentation): Higher-order components', url: 'https://legacy.reactjs.org/docs/higher-order-components.html' },
    { title: 'React: memo', url: 'https://react.dev/reference/react/memo' },
    { title: 'React Redux: connect', url: 'https://react-redux.js.org/api/connect' },
  ],
}
