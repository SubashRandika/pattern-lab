import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'compound-components',
  cast: { frame: ['App'], square: ['Tabs'], bar: ['TabList'], circle: ['Tab'], triangle: ['Panel'], ring: ['TabsContext', 'context'] },

  recap: {
    idea: '`Tabs` owns the state and shares it through `context`. Each part reads what it needs, and the page arranges the parts.',
    sample: 'recap.tsx',
    use: ['Several visible parts share one piece of state', 'Pages need to arrange the parts differently', 'You keep adding props for small pieces of markup'],
    avoid: ['The component draws one thing, such as a price', 'Every page should look exactly the same', 'You share behaviour but no visible parts. Use a custom hook'],
    remember: [
      'Share through `context`. `cloneElement` breaks as soon as a part is wrapped.',
      'Start the context with `null` and throw a clear error, so a misplaced part is noticed.',
      'Every component that reads the context renders when its value changes.',
      'Roles and keyboard support belong in the library, not in each page. This short example leaves them out.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You look after the `Tabs` component in your company’s shared library. The first version was simple: pass in a list of items, and it draws the tabs. Every team liked it.' },
    { type: 'prose', text: 'Then the requests started. Each one was reasonable, and each one added a prop. Work through them below.' },
    { type: 'evolution', steps: [
      { label: '1. First version', note: 'One prop. The page passes data, and `Tabs` draws everything.', sample: 'inbox-1.tsx', marks: [6, 9] },
      { label: '2. Show a count', note: 'The inbox wants a number beside “Unread”. `Tabs` gets a `badges` prop.', sample: 'inbox-2.tsx', marks: [10, 10] },
      { label: '3. Icons, tabs below', note: 'The mobile team wants icons, and the tabs under the content. Two more props.', sample: 'inbox-3.tsx', marks: [11, 12] },
      { label: '4. A bold label', note: 'One page wants a bold label, so `renderLabel` arrives. It replaces the whole label, so **the icon and the count disappear**. Nothing warns you.', sample: 'inbox-4.tsx', marks: [13, 13] },
      { label: '5. A link beside the tabs', note: 'Now a page wants a link next to the tabs. No prop can do that. You must change `Tabs`, test every page again and release a new version.', sample: 'inbox-5.tsx', marks: [14, 14] },
    ] },
    { type: 'heading', text: 'Look inside' },
    { type: 'prose', text: 'This is the component after four requests. The page cannot reach the markup, so every choice a page might make has to become a prop and a branch in here.' },
    { type: 'code', sample: 'naive-tabs.tsx', marks: [15, 19] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**You have to predict the future.** A page can only do what somebody already added a prop for.',
      '**Props collide.** `renderLabel` quietly cancels `icons` and `badges`. Four optional props already make 16 combinations to get right.',
      '**Every change affects everyone.** A favour for one page is a new release, and a new risk, for all of them.',
      '**The usage stops looking like the result.** Reading it, can you tell where the tabs appear on the page?',
    ] },
    { type: 'prose', text: 'The component is trying to own two things at once: how tabs **behave**, and how every page wants them to **look**. What if it only owned the first?' },
  ],

  concept: [
    { type: 'prose', text: '**Compound components** are a group of components that share state behind the scenes. Each draws one part. You arrange the parts however you like, and they stay in step with each other.' },
    { type: 'prose', text: 'You already use one. In HTML, `<select>` and `<option>` are separate elements that only make sense together. When someone picks an `<option>`, the `<select>` keeps track of it for you.' },
    { type: 'heading', text: 'The inbox again' },
    { type: 'prose', text: 'Here is the inbox with all five requests, built from compound components. `Tabs` needed no new props. The page moved the tabs below, made a label bold and added a link by writing ordinary JSX.' },
    { type: 'code', sample: 'inbox-composed.tsx', marks: [6, 14] },
    { type: 'heading', text: 'How it works' },
    { type: 'list', items: [
      '**The parent owns the state.** `Tabs` remembers which tab is selected.',
      '**Context carries it down.** `Tabs` puts that state in a React context, which any component inside it can read, however deep.',
      '**Each part reads what it needs.** A `Tab` asks “am I selected?” and a `Panel` asks “should I show?”',
      '**The page decides the layout.** Anything can go between the parts, because they do not have to be direct children.',
    ] },
    { type: 'callout', title: 'Pattern or API?', text: 'Compound components are a **React component pattern**: a way of designing components. Context is a **React API**, and it is the tool the pattern uses. Context also has many uses that have nothing to do with this pattern.' },
    { type: 'heading', text: 'When to use it' },
    { type: 'table', head: ['A good fit', 'Not worth it'], rows: [
      ['Several visible parts share one piece of state', 'The component draws one thing, such as a price or an avatar'],
      ['Pages need to arrange the parts differently', 'Every page should look exactly the same'],
      ['You keep adding props to control small pieces of markup', 'You need to share behaviour but no visible parts, so a custom hook is simpler'],
    ] },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Freedom: pages change the layout without changing the component', 'Guarantees: a page can leave a part out or put it in the wrong place'],
      ['A small set of props for each part', 'More components to learn and to document'],
      ['Usage that looks like the result', 'Longer usage for the simplest case'],
      ['New layouts without a new release', 'A dependency you cannot see: a `Tab` fails outside `Tabs`'],
    ] },
    { type: 'prose', text: 'The heart of it is **freedom against guarantees**. A list of items can never be arranged wrongly, because pages cannot arrange it at all. Compound components trust the page. Good error messages make that trust safe, and you will add one in the implementation.' },
    { type: 'heading', text: 'Related patterns' },
    { type: 'list', items: [
      '**Render Props** also give the page control over how things look, but by passing a function instead of arranging components.',
      '**State Reducer** gives the page control over how state changes. Libraries often combine it with this pattern.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Copy props into the children', sample: 'clone-element.tsx',
      notes: [
        { lines: [13, 17], text: 'The list walks through its children and makes a copy of each one with extra props. Many older tutorials teach this.' },
        { lines: [15, 16], text: 'It trusts every child to be a `Tab`. If a page wraps a `Tab` in its own component, the props go to the wrapper and are lost.' },
      ],
    },
    {
      stage: 'improved', title: 'Share the state through context', sample: 'context-tabs.tsx',
      notes: [
        { lines: [6, 9], text: '`Tabs` owns the state and provides it. It no longer cares what its children are.' },
        { lines: [11, 14], text: 'A `Tab` reads the context for itself, so it works at any depth.' },
        { lines: [4, 4], text: 'One problem is left. With this default value, a `Tab` outside `Tabs` does nothing at all, and nobody finds out why.' },
      ],
    },
    {
      stage: 'typescript', title: 'Fail with a helpful message', sample: 'tabs.tsx',
      notes: [
        { lines: [4, 4], text: 'The default is now `null`, which means “there is no Tabs above me”.' },
        { lines: [6, 10], text: 'One hook reads the context and checks it. The error names the mistake, and after the check TypeScript knows the value is not `null`.' },
        { lines: [21, 24], text: 'The parts use the hook, so none of them repeats the check.' },
      ],
    },
    {
      stage: 'recommended', title: 'Make it accessible', sample: 'accessible-tabs.tsx',
      notes: [
        { lines: [14, 15], text: '`useId` gives each set of tabs its own prefix, so two sets on one page never clash.' },
        { lines: [19, 28], text: 'The arrow keys, Home and End move between tabs, as people who use a keyboard expect.' },
        { lines: [38, 40], text: 'Each tab names the panel it controls. Only the selected tab is in the Tab key order.' },
        { lines: [51, 55], text: 'Panels stay on the page and are hidden, so they keep their state and the tab always points at something real.' },
      ],
    },
    {
      stage: 'real-world', title: 'The same idea in a form', sample: 'field.tsx',
      notes: [
        { lines: [12, 15], text: 'Here the shared state is an id and an error message. Nothing is clicked or selected.' },
        { lines: [22, 25], text: 'The input connects itself to its label and its error. A page cannot forget to do it.' },
        { lines: [32, 40], text: 'This page shows the error above the input. Another can put it below, and both stay accessible.' },
      ],
    },
  ],

  playground: {
    files: ['tabs.tsx'], entry: 'tabs.tsx', component: 'App',
    tryThis: [
      'Add a third tab and its panel. Which components did you have to change?',
      'Move both panels above the tab list.',
      'Put a `Tab` inside a component of your own. Does it still work?',
      'Move a `Tab` outside `Tabs` and read the error.',
    ],
  },

  applications: [
    { title: 'Dialogs', why: 'Every dialog needs a title and a way to close it, but each is laid out differently. This one comes from Radix UI, a popular library. `Dialog.Close` works wherever you put it, and `Dialog.Title` becomes the name that screen readers announce.', sample: 'radix-dialog.tsx' },
    { title: 'Form fields', why: 'A label, an input and an error must be connected by matching ids. People forget. When the field shares one id through context, it cannot be forgotten. You saw the code in the implementation section.' },
    { title: 'Menus and dropdowns', why: 'A menu has a trigger, items, separators and sometimes headings, in any order. Parts are easier to read than a long list of objects with a `type` property.' },
    { title: 'Design systems', why: 'A shared library cannot know every page that will use it. Compound components let the library own behaviour and accessibility, while each product owns its layout.' },
  ],

  mistakes: [
    { title: 'Relying on direct children', kind: 'implementation', wrong: 'mistake-clone-wrong.tsx', right: 'mistake-clone-right.tsx', why: '`cloneElement` gives props to the component it finds. Here that is `PaidTab`, which ignores them, so the tab looks fine and does nothing. Context reaches the `Tab` inside.' },
    { title: 'A default that hides mistakes', kind: 'assumption', wrong: 'mistake-default-wrong.tsx', right: 'mistake-default-right.tsx', why: 'A default value seems safer than an error, but it turns a clear mistake into a silent one. Start with `null` and throw, so the developer finds out straight away.' },
    { title: 'Sharing fast-changing values', kind: 'performance', wrong: 'mistake-context-wrong.tsx', right: 'mistake-context-right.tsx', why: 'Every component that reads a context renders when its value changes. Adding the pointer position makes all the tabs render as the mouse moves. Put values that change at different speeds in different contexts.' },
    { title: 'Forgetting keyboards and screen readers', kind: 'accessibility', wrong: 'mistake-div-wrong.tsx', right: 'mistake-div-right.tsx', why: 'A `div` cannot be reached with the keyboard and is not announced as a tab. Use a real `button`, with a role and state. The library owns this so that pages do not have to.' },
    { title: 'Splitting something that has one shape', kind: 'overengineering', wrong: 'mistake-price-wrong.tsx', right: 'mistake-price-right.tsx', why: 'A price is always an amount and a currency. Nobody needs to rearrange it, so the extra components only add work. Two props are enough.' },
    { title: 'Dot names across the server boundary', kind: 'maintainability', wrong: 'mistake-dot-wrong.tsx', right: 'mistake-dot-right.tsx', why: 'Names like `Tabs.Tab` read well, but they fail when a Server Component uses parts that are Client Components. Separate named exports work everywhere.' },
  ],

  assessment: [
    { id: 'fit', kind: 'identify', objective: 0, prompt: 'Which component would gain most from becoming compound components?', options: [
      { text: '`<Modal title footerButtons hideClose headerIcon footerAlign />`', correct: true, because: 'Its props describe the layout of several parts that share one state: open or closed.' },
      { text: '`<Price amount currency />`', correct: false, because: 'A price has one layout, so there is nothing for a page to rearrange.' },
      { text: '`<Avatar src alt size />`', correct: false, because: 'It draws a single thing. Its props describe that thing, not a layout.' },
      { text: '`useWindowWidth()`', correct: false, because: 'This is a hook. It has no visible parts to arrange.' },
    ] },
    { id: 'how', kind: 'single', objective: 1, prompt: 'In the recommended version, how does a `Tab` know whether it is selected?', options: [
      { text: 'It reads the context that `Tabs` provides', correct: true, because: 'Each `Tab` compares its own id with the selected id in the context.' },
      { text: 'The page passes it a `selected` prop', correct: false, because: 'Then every page would have to manage the state, which is what the pattern avoids.' },
      { text: '`TabList` copies the prop into each child', correct: false, because: 'That is the `cloneElement` version. It breaks when a `Tab` is wrapped.' },
      { text: 'It looks for its parent in the DOM', correct: false, because: 'React components share data through props and context, not by searching the page.' },
    ] },
    { id: 'renders', kind: 'predict', objective: 1, prompt: 'The Preview tab is selected, and the user clicks Code. Which components does React run?', sample: 'tabs.tsx', options: [
      { text: '`Tabs`, both `Tab`s and both `Panel`s', correct: true, because: '`Tabs` holds the state, and the other four read the context that changed.' },
      { text: 'Everything, starting from `App`', correct: false, because: 'The state is in `Tabs`, so React starts there. `App` did not change.' },
      { text: 'Only the tab and panel that changed', correct: false, because: 'Every component that reads a context renders when it changes, even if what it shows stays the same.' },
      { text: '`Tabs` and everything inside it, including `TabList`', correct: false, because: '`TabList` does not read the context, and `App` did not make a new one, so React skips it.' },
    ] },
    { id: 'wrap', kind: 'boolean', objective: 1, prompt: 'With the context version, a `Tab` still works when you wrap it in a component of your own.', answer: true, because: 'Context reaches every component inside the provider, however deep. The wrapper does not need to know about it.' },
    { id: 'silent', kind: 'spot-bug', objective: 2, prompt: 'A developer uses `Tab` outside `Tabs`. Nothing happens when they click it, and there is no error. Which line hides the mistake?', sample: 'question-default.tsx', line: 5, because: 'The default value pretends there is a parent. With `null` instead, the hook could notice and throw a helpful error.' },
    { id: 'link', kind: 'scenario', objective: 0, prompt: 'One page wants a help link between its tabs and its panels. `Tabs` is built from compound components. What do you change?', options: [
      { text: 'Only that page', correct: true, because: 'The page already decides what goes between the parts, so it can add the link itself.' },
      { text: 'Add a `helpLink` prop to `Tabs`', correct: false, because: 'This brings back the problem the pattern solves: a new prop for every request.' },
      { text: 'Add a `TabHelp` part to the library', correct: false, because: 'A new part is worth adding when it needs the shared state. A link does not.' },
      { text: 'Make a copy of `Tabs` for that page', correct: false, because: 'A copy misses every future fix, and here nothing needs to change.' },
    ] },
    { id: 'throw', kind: 'single', objective: 2, prompt: 'Why does `useTabs` throw an error when the context is `null`?', options: [
      { text: 'So a misplaced part is noticed at once, and TypeScript knows the value exists after the check', correct: true, because: 'The error names the mistake where it happens, and the check removes `null` from the type.' },
      { text: 'React requires every context to be checked', correct: false, because: 'React is happy to return `null`. The check is for the developer.' },
      { text: 'To stop the parts from rendering twice', correct: false, because: 'The check has no effect on how often anything renders.' },
      { text: 'To let the parts be used without `Tabs`', correct: false, because: 'It does the opposite: it makes sure they are not.' },
    ] },
    { id: 'always', kind: 'boolean', objective: 0, prompt: 'Any component with more than three props should become compound components.', answer: false, because: 'The number of props is not the point. Use the pattern when the props control how several parts are laid out.' },
  ],

  challenge: {
    title: 'Rebuild the accordion', kind: 'refactor', objective: 1,
    brief: 'Your team’s `OldAccordion` takes a list of items. The new FAQ page needs a “Popular” label inside one header and a note between two items, and neither is possible. Rebuild it as compound components.',
    instructions: [
      '`Accordion` remembers which item is open. Every item starts closed, and only one is open at a time.',
      'Clicking a `Header` opens its `Item`. Clicking it again closes the item.',
      '`Content` shows only while its `Item` is open.',
      'Each `Header` is a button that sets `aria-expanded`.',
      'The parts work when they are wrapped in other components, and two accordions do not affect each other.',
      'A part in the wrong place throws an error that names the parent it needs.',
    ],
    hints: [
      'Which component should remember the open item? Think about what all the headers and contents have in common.',
      'You need to share two different things. `Accordion` knows which item is open. A `Header` needs to know which item it belongs to.',
      'Use two contexts. `Accordion` provides the open id and a function to toggle it. `Item` reads that, and provides “am I open?” and “toggle me” to its parts.',
      'Create both contexts with `null`. Write a `useItem(part)` hook that throws when its context is missing, and use it in `Header` and `Content`.',
    ],
    starter: ['challenge/starter/accordion.tsx', 'challenge/starter/app.tsx', 'challenge/old-accordion.tsx'],
    solution: ['challenge/solution/accordion.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The solution uses **two contexts**, because there are two parents. `Accordion` shares which item is open. Each `Item` turns that into something simpler for its own parts: am I open, and how do I toggle?' },
      { type: 'prose', text: '`Header` and `Content` never mention an id. They only know about the `Item` around them, which is why they keep working inside any wrapper.' },
      { type: 'code', sample: 'challenge/solution/accordion.tsx', marks: [18, 23] },
    ],
  },

  references: [
    { title: 'React: Passing data deeply with context', url: 'https://react.dev/learn/passing-data-deeply-with-context' },
    { title: 'React: cloneElement and its alternatives', url: 'https://react.dev/reference/react/cloneElement' },
    { title: 'WAI-ARIA: Tabs pattern', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/tabs/' },
    { title: 'Radix UI: Composition', url: 'https://www.radix-ui.com/primitives/docs/guides/composition' },
  ],
}
