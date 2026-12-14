import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'avoiding-re-renders',
  cast: { frame: ['Workspace'], square: ['SplitView'], ring: ['width'], bar: ['Divider'], circle: ['OrderList'], triangle: ['OrderRow'] },

  recap: {
    idea: 'State that changes often belongs in a small component. When that component has to wrap something slow, let its caller make the slow part and pass it in as `children`. React then skips it.',
    sample: 'recap.tsx',
    use: ['A drag, a pointer or a timer changes state next to something slow', 'Each item of a long list has state that only it needs'],
    avoid: ['The slow part needs the value that changes. Then it has to run', 'Nothing was measured. Most components are quick'],
    remember: [
      'An element is made by the component that writes its JSX. If that component does not run, React skips the element.',
      'A custom hook shares code, not state. Its state belongs to the component that calls it.',
      'Pass elements, not functions. A function is called again each time.',
      'Let CSS do layout and hover. Then nothing has to run.',
    ],
  },

  discover: [
    { type: 'prose', text: 'Your shop has an orders workspace: a summary of the day on the left, today’s 500 orders on the right, and a divider between them that people drag to make the summary wider. It works. But dragging the divider feels heavy, and the list is slow to answer.' },
    { type: 'evolution', steps: [
      { label: '1. The first version', note: 'The width is state in `Workspace`. A drag sets it many times a second, and each time React runs `Workspace` and **everything in it**: the summary adds up all 500 orders again, and all 500 rows run.', sample: 'workspace-1.tsx', marks: [11, 11] },
      { label: '2. Details for each order', note: 'Each order gets a button that shows what was bought. The open order is kept in `Workspace` too, so opening one **runs all 500 rows**, and only one can be open at a time.', sample: 'workspace-2.tsx', marks: [17, 17] },
      { label: '3. A tidy custom hook', note: 'A colleague moves both states into `useWorkspace`. `Workspace` is shorter, and **exactly as slow**: the state of a hook belongs to the component that calls it. A drag still runs `Workspace` and every row.', sample: 'workspace-3.tsx', marks: [23, 23] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Fast state is everywhere.** Drags, pointers, scrolling and timers change state many times a second. Wherever that state lives, everything below it runs as often.',
      '**Lists multiply the cost.** One row is quick. Five hundred rows, at every move of the pointer, are not.',
      '**Tidy code is not still code.** Moving code into a hook or a helper changes how it reads, not where its state lives.',
    ] },
    { type: 'prose', text: 'The width has to wrap the list, because it decides where the list goes. So how can it change without running the list?' },
  ],

  concept: [
    { type: 'prose', text: 'When state changes, React runs the component that owns it, and everything that component makes. So for each slow change, ask two questions. Which component owns this state? And what does that component make?' },
    { type: 'heading', text: 'Three ways to keep work out' },
    { type: 'table', head: ['Way', 'When', 'In the workspace'], rows: [
      ['Move the state down', 'Only one part uses the state', 'Each `OrderRow` keeps its own `open`'],
      ['Pass the slow part in', 'The state has to wrap slow parts', '`SplitView` keeps the `width`, and receives the summary and the list'],
      ['Let CSS do it', 'The value only changes the look', 'The list fills the rest of the grid, without knowing the `width`'],
    ] },
    { type: 'code', sample: 'workspace.tsx', marks: [5, 14] },
    { type: 'prose', text: '`SplitView` owns the `width`, and nothing else. `Workspace` has no state: it makes `<Summary />` and `<OrderList />` once, and hands them over as `side` and `children`.' },
    { type: 'heading', text: 'Why React skips them' },
    { type: 'prose', text: 'JSX makes an object, an element, that describes what to show. The component that writes the JSX makes the element, each time it runs. When `SplitView` sets `width`, React runs `SplitView` again. The `side` and `children` it places are still **the same objects**: `Workspace` made them, and did not run. React finds the same element as last time, and skips it, with everything inside.' },
    { type: 'prose', text: 'The `Divider` is different. `SplitView` makes it, so it is a new element each time, and runs. That is fine, because it is quick.' },
    { type: 'heading', text: 'What does not help' },
    { type: 'list', items: [
      '**A custom hook.** It shares code, not state. Its state belongs to the component that calls it.',
      '**Several `useState` instead of one object.** The same component owns them, so the same component runs.',
      '**A function instead of an element.** `SplitView` would call it while it runs, and make the list again each time.',
      '**Passing the `width` on to the list.** Then the list depends on it, and has to run. `cloneElement` makes a new element each time.',
    ] },
    { type: 'callout', title: 'When the list has to know', text: 'If only one order may be open, the list has to know which one, and each row must be told whether it is open. Then every row runs when the open order changes, and composition cannot avoid it. Measure first. If it is slow, **Memoization** lets each row skip when its props are the same.' },
    { type: 'callout', title: 'Pattern or API?', text: 'There is nothing to import. Keeping fast state in a small component and passing slow parts in from above is a **performance practice**, built on composition. It changes no behaviour, so it is safe to try first, before any memoization.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Fast changes run only the small component that owns them', 'One more component, such as `SplitView`'],
      ['No `memo`, and no dependencies to keep right', 'The slow parts are made further up, away from where they appear'],
      ['Code that stays correct when it changes', 'Nothing for a part that needs the changing value'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**How React Renders** explains why the owner of a state runs with everything it makes.',
      '**Children Composition** introduced `children`. Here they keep a slow part still.',
      '**Measuring Performance** shows how to find the slow change before you move anything.',
      '**Memoization** helps when the slow part needs the value that changes.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Each row keeps its own state', sample: 'rows.tsx',
      notes: [
        { lines: [5, 5], text: 'Only the row needs to know whether it is open, so the state is here. A click runs this row, and nothing else.' },
        { lines: [16, 18], text: '`OrderList` has no state. Several orders can be open at once, each in its own row.' },
      ],
    },
    {
      stage: 'improved', title: 'Pass the slow part in', sample: 'split-view.tsx',
      notes: [
        { lines: [6, 7], text: '`SplitView` owns the width, so a drag runs `SplitView`, and not the component around it.' },
        { lines: [12, 12], text: 'It places `children` without making them. They are the same element at every move.' },
        { lines: [19, 21], text: '`Workspace` makes the list. It has no state, so it never makes the list again.' },
      ],
    },
    {
      stage: 'recommended', title: 'A workspace that keeps still', sample: 'workspace.tsx',
      notes: [
        { lines: [9, 11], text: 'Two places for the caller’s elements: `side` for the summary, `children` for the list. A drag skips both.' },
        { lines: [21, 22], text: 'Each row keeps its own `open`, as in the first stage.' },
        { lines: [37, 43], text: '`Workspace` makes everything slow, once. The grid gives the list the rest of the space, so the list never needs the width.' },
      ],
    },
    {
      stage: 'typescript', title: 'Slots that take elements', sample: 'slots.tsx',
      notes: [
        { lines: [4, 4], text: '`PropsWithChildren` adds `children?: ReactNode` to the props.' },
        { lines: [6, 6], text: '`ReactNode` takes elements, text and lists, but not functions. TypeScript refuses `side={() => <Summary />}`, which would be called again at every move.' },
        { lines: [12, 12], text: '`start` is read on the first render only, as the first value of the state.' },
      ],
    },
    {
      stage: 'real-world', title: 'A guide line over a chart', sample: 'crosshair.tsx',
      notes: [
        { lines: [4, 9], text: 'The position of the pointer changes at every move. It lives in `Crosshair`, which draws only the line.' },
        { lines: [11, 11], text: 'The chart arrives as `children`, so moving the pointer does not run it.' },
        { lines: [31, 33], text: '`SalesPanel` makes the chart, and runs only when it gets new sales.' },
      ],
    },
  ],

  playground: {
    files: ['workspace.tsx', 'divider.tsx', 'orders.ts'], entry: 'workspace.tsx', component: 'App',
    tryThis: [
      'Add `console.log(\'row\', order.id)` at the top of `OrderRow`, then drag the divider. Does anything appear? Then open an order: how many lines appear?',
      'Move `useState(280)` from `SplitView` into `Workspace`, and pass `width` and `setWidth` to `SplitView` as props. Drag again, and watch the console.',
      'Put it back. Now pass the list as `list={() => <OrderList orders={orders} />}`, and call `list()` where `{children}` was. What runs when you drag?',
      'Keep the open order in `OrderList` with `useState<number | null>(null)`, instead of in each row. Open an order: how many rows run?',
    ],
  },

  applications: [
    { title: 'Split views and resizable panels', why: 'Mail, file managers, editors and dashboards let people drag a divider. The component that owns the width receives both sides from its caller, so a drag runs only that component.', sample: 'workspace.tsx' },
    { title: 'Pointer effects over a chart', why: 'A guide line or a tooltip follows the pointer. Keep its position in a small component that receives the chart as `children`, and the chart stays still.', sample: 'crosshair.tsx' },
    { title: 'Long lists with rows that open', why: 'Rows that open, edit or tick themselves keep that state of their own. A change runs one row, not the list.', sample: 'rows.tsx' },
    { title: 'A header that reacts to scrolling', why: 'A header that shrinks when the page scrolls keeps that in its own state. The rest of the page never hears about it.' },
  ],

  mistakes: [
    { title: 'A function instead of an element', kind: 'implementation', wrong: 'mistake-function-wrong.tsx', right: 'crosshair.tsx', why: 'The chart runs at every move of the pointer. `Crosshair` calls `chart()` while it runs, so it makes the chart again each time. Pass the element, made by `SalesPanel`, as `children`. `Crosshair` only places it, and React skips it.' },
    { title: 'Children made by the component that changes', kind: 'assumption', wrong: 'mistake-above-wrong.tsx', right: 'split-view.tsx', why: 'The list is passed as `children`, and still runs at every move. The `width` lives in `Workspace`, and `Workspace` makes the list, so each move makes a new element. `children` help only when the component that makes them does not run. Move the state into `SplitView`.' },
    { title: 'Handing the width to the list', kind: 'performance', wrong: 'mistake-narrow-wrong.tsx', right: 'mistake-narrow-right.tsx', why: 'The list hides the customers only when it is narrow, and still runs at every move: `cloneElement` makes a new element each time, even when `narrow` stays the same. A container query in CSS hides the column by itself. The list never needs the width, and never runs.' },
    { title: 'State for a hover', kind: 'overengineering', wrong: 'mistake-hover-wrong.tsx', right: 'mistake-hover-right.tsx', why: 'Moving the pointer down the list sets state twice for each row it crosses, and runs each row twice. The colour is only for the eye. CSS `:hover` does the same, and nothing runs. Keep state for what the page has to remember.' },
    { title: 'A divider for the mouse only', kind: 'accessibility', wrong: 'mistake-mouse-wrong.tsx', right: 'divider.tsx', why: 'Only a mouse, a pen or a finger can move this line. The keyboard cannot reach it, and a screen reader does not know it is there. With `role="separator"`, `tabIndex`, a name and `aria-valuenow`, it is a control, and the arrow keys move it.' },
  ],

  assessment: [
    { id: 'taller', kind: 'predict', objective: 1, prompt: 'The user clicks “Taller”. Which components run?', sample: 'question-taller.tsx', options: [
      { text: '`Resizable` and `Size`', correct: true, because: '`Resizable` owns the height, and it makes `Size`. `Chart` was made by `Page`, which did not run.' },
      { text: '`Resizable`, `Size` and `Chart`', correct: false, because: '`Chart` is the same element as before. `Page` made it, and `Page` did not run, so React skips it.' },
      { text: '`Page`, `Resizable`, `Size` and `Chart`', correct: false, because: 'React starts at the component whose state changed. `Page` is above it.' },
      { text: 'Only `Resizable`', correct: false, because: '`Resizable` makes `Size`, so it is a new element each time, and runs.' },
    ] },
    { id: 'wider', kind: 'predict', objective: 0, prompt: 'The user clicks “Wider”. Which components run?', sample: 'question-wider.tsx', options: [
      { text: '`Page`, `Frame` and `Chart`', correct: true, because: 'The state is in `Page`, and `Page` makes `<Chart />`. Each click makes a new element, so the chart runs, although `Frame` only places it.' },
      { text: '`Page` and `Frame`', correct: false, because: 'React skips `children` only when the component that made them does not run. Here `Page` made the chart, and runs.' },
      { text: 'Only `Frame`', correct: false, because: '`Frame` has no state. The click sets state in `Page`.' },
      { text: '`Frame` and `Chart`', correct: false, because: 'The state belongs to `Page`, so React starts with `Page`.' },
    ] },
    { id: 'pin', kind: 'spot-bug', objective: 1, prompt: 'Pinning the card runs `Chart` every time. Which line makes it run?', sample: 'question-pin.tsx', line: 8, because: '`Card` calls `body()` while it runs, so it makes the chart again each time. Pass the element instead, `body={<Chart />}`, and place `{body}`.' },
    { id: 'hook', kind: 'boolean', objective: 0, prompt: 'Moving a component’s state into a custom hook makes the component run less often.', answer: false, because: 'A custom hook shares code, not state. Its state belongs to the component that calls it, which runs as often as before.' },
    { id: 'same', kind: 'single', objective: 1, prompt: '`SplitView` sets its own state. Why does React skip the `children` it places?', options: [
      { text: 'They are the same elements as before, because the component that made them did not run', correct: true, because: 'An element is made when the component that writes its JSX runs. Nothing made a new one.' },
      { text: 'React compares the props of `children` with the last ones', correct: false, because: 'Without `memo`, React does not compare props. It skips a child only when it finds the very same element.' },
      { text: '`children` never run again after the first render', correct: false, because: 'They run again whenever the component that makes them runs.' },
      { text: 'React runs only components that have state', correct: false, because: '`OrderList` has no state, and runs whenever its parent makes it again.' },
    ] },
    { id: 'rows', kind: 'scenario', objective: 2, prompt: 'Each of 500 orders can show its items, and several can be open at once. The list keeps the open ones, so opening an order runs every row. What is the simplest fix?', options: [
      { text: 'Let each row keep its own `open` state', correct: true, because: 'Only the row needs to know. A click then runs that row, and nothing else.' },
      { text: 'Wrap each row in `memo`', correct: false, because: 'It can work, but every row compares its props, and the function each row gets must stay the same. Moving the state is simpler.' },
      { text: 'Keep the open orders in a context', correct: false, because: 'Every row that reads the context runs when it changes.' },
      { text: 'Show the items in a tooltip instead', correct: false, because: 'That changes what people see, and the state stays where it was.' },
    ] },
    { id: 'one', kind: 'scenario', objective: 2, prompt: 'Only one order may be open at a time, so the list keeps the open id. The Profiler shows that opening an order is slow, because all 500 rows run. What now?', options: [
      { text: 'Let each row skip when its props are the same, with `memo`', correct: true, because: 'The list has to tell every row whether it is open, so the rows cannot be made further up. Memoization lets the rows whose props did not change skip.' },
      { text: 'Let each row keep its own `open`', correct: false, because: 'Then nothing can close the open order when another one opens.' },
      { text: 'Pass the rows to the list as `children`', correct: false, because: 'Each row needs to know whether it is the open one, so it has to be made again when that changes.' },
      { text: 'Hide the items of closed orders with CSS', correct: false, because: 'The rows would still run. CSS changes the look, not what React runs.' },
    ] },
    { id: 'hover', kind: 'boolean', objective: 1, prompt: 'A row that changes colour under the pointer needs state for it.', answer: false, because: 'CSS `:hover` changes the colour, and nothing runs. State is for what the page has to remember.' },
  ],

  challenge: {
    title: 'A workspace that keeps still', kind: 'refactor', objective: 1,
    brief: 'The orders workspace works, but every change runs all of it. Dragging the divider runs every row and adds up every order again. Opening an order runs every row too, and only one can be open, while people want to compare several. Change where the state lives, so that each change runs only the part it concerns.',
    instructions: [
      'Keep `Workspace({ orders })`, the divider, the labels and the buttons as they are. The checks give it orders of their own.',
      'Dragging the divider, or pressing the arrow keys on it, still changes the width of the summary.',
      'Resizing runs no order row, and does not add up the orders again.',
      'Opening an order shows its items, and runs only its row.',
      'Several orders can be open at once, and stay open while the summary is resized.',
    ],
    hints: [
      'There are two states in `Workspace`. For each one, ask which part needs it.',
      'Only one row needs to know whether it is open. Give `OrderRow` its own `open`, and the list needs no state at all.',
      'The width cannot move below the list, because it decides where the list goes. Make a `SplitView` that owns the width, and receives the summary and the list as props.',
      '`Workspace` makes `<Summary orders={orders} />` and the list, and passes them as `side` and `children`. `SplitView` keeps `const [width, setWidth] = useState(280)`, and places `{side}` and `{children}` on both sides of the `Divider`. Pass elements, not functions. No `memo` is needed.',
    ],
    starter: ['challenge/starter/workspace.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/workspace.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Nothing was made faster. Each state moved to the component that needs it: `SplitView` owns the width, and each `OrderRow` owns its `open`.' },
      { type: 'code', sample: 'challenge/solution/workspace.tsx', marks: [25, 34] },
      { type: 'prose', text: '`Workspace` has no state left. It makes the summary and the list once, and hands them to `SplitView`, so a drag finds the same elements and skips them. A row that opens runs alone, because nothing above it changed.' },
      { type: 'code', sample: 'challenge/solution/workspace.tsx', marks: [41, 61] },
    ],
  },

  references: [
    { title: 'React: Render and commit', url: 'https://react.dev/learn/render-and-commit' },
    { title: 'React: Passing props to a component', url: 'https://react.dev/learn/passing-props-to-a-component' },
    { title: 'React: Reusing logic with custom Hooks', url: 'https://react.dev/learn/reusing-logic-with-custom-hooks' },
    { title: 'React: memo', url: 'https://react.dev/reference/react/memo' },
    { title: 'WAI-ARIA Authoring Practices: Window Splitter', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/' },
  ],
}
