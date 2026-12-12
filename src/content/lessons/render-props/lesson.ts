import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'render-props',
  cast: { frame: ['App'], square: ['Search'], circle: ['showResults'], triangle: ['Results'], bar: ['<input>'] },

  recap: {
    idea: '`Search` does the work, then calls your function to find out what to draw.',
    sample: 'recap.tsx',
    use: ['The component must decide where your part goes, or how many times it appears', 'The shared part includes something on the page, such as a scrolling box'],
    avoid: ['You share only values and functions. A custom hook is simpler', 'The component has nothing to pass back. Ordinary children are enough'],
    remember: [
      '`children` can be the function. It is the same pattern.',
      'Call the function. Used as a component, it loses its state on every render.',
      'Hooks do not belong inside the function. Put them in a component of their own.',
      'A new function on every render can restart work that depends on it, such as loading.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building an admin app. Its first screen shows a list of people. While the list loads, it says so. If loading fails, or there is nothing to show, it says that too.' },
    { type: 'prose', text: 'Then you need a screen for orders, and one for uploads. They load in the same way but look nothing alike. The quickest thing to do is copy.' },
    { type: 'evolution', steps: [
      { label: '1. People', note: 'The original. It handles loading, failure and an empty list, then draws the people.', sample: 'copy-people.tsx', marks: [5, 15] },
      { label: '2. Orders', note: 'A copy with new names. **Only this line does something new.** The rest is the same code again.', sample: 'copy-orders.tsx', marks: [15, 15] },
      { label: '3. Uploads', note: 'A copy made in a hurry. It drops the failure message, so **when loading fails, this screen says “Loading…” forever**.', sample: 'copy-uploads.tsx', marks: [7, 9] },
    ] },
    { type: 'heading', text: 'Why not one component?' },
    { type: 'prose', text: 'The obvious fix is a shared component. The loading part is easy to share. The drawing part is not, so every look a screen might want becomes an option.' },
    { type: 'code', sample: 'config-list.tsx', marks: [4, 10] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Copies drift apart.** A bug fixed in one copy stays in the others. Nobody remembers how many there are.',
      '**Options never run out.** The next screen wants a table, and then a chart. Each one changes the shared component.',
      '**Options collide.** `showCount` does nothing when `layout` is `total`, and nothing tells you.',
      '**You lose the types.** To accept any kind of data, `field` had to become plain text. Spell it wrong and you find out on the screen.',
    ] },
    { type: 'prose', text: 'Every screen shares the same **behaviour**, and every screen wants its own **look**. What if the shared component did the work, then asked the screen what to draw?' },
  ],

  concept: [
    { type: 'prose', text: 'A **render prop** is a prop that holds a function, and the function returns what to draw. The component does the work. When it has something to show, it calls your function and puts the result on the page.' },
    { type: 'prose', text: 'You already work this way. In `names.map((name) => <li>{name}</li>)`, the array does the looping, and your function decides what each item looks like. A render prop is the same deal between two components.' },
    { type: 'heading', text: 'The lists again' },
    { type: 'prose', text: 'Here one `DataList` does all the loading, and each screen says what to draw. It handles failure in one place, so no screen can forget it.' },
    { type: 'code', sample: 'data-list.tsx', marks: [25, 39] },
    { type: 'heading', text: 'How it works' },
    { type: 'list', items: [
      '**The component owns the behaviour.** `DataList` knows how to load, wait and fail. It has no idea what a person or an order is.',
      '**The page hands over a function.** It says what to draw once there is something to show.',
      '**The component decides when to call it.** `DataList` calls it only when the items have arrived.',
      '**The result appears where the component puts it.** The page wrote it, but it lives inside `DataList`.',
    ] },
    { type: 'heading', text: 'Function as children' },
    { type: 'prose', text: 'The function does not have to be in a prop called `render`. `children` is a prop too, and what you write between a component’s tags becomes its value. So `<List render={fn} />` and `<List>{fn}</List>` are **the same pattern**. The second is called function as children.' },
    { type: 'callout', title: 'Pattern or API?', text: 'Render props are a **React component pattern**. They need no special React feature at all. Passing a function as a prop has always worked, and the pattern is simply a useful thing to do with it.' },
    { type: 'heading', text: 'Render prop or custom hook?' },
    { type: 'prose', text: 'Before 2019, render props were the main way to share behaviour. Then React added hooks, and **today a custom hook is usually simpler**. Ask one question: does the shared code need to control what is on the page?' },
    { type: 'table', head: ['Use a custom hook', 'Use a render prop'], rows: [
      ['You share only values and functions', 'You also share something on the page, such as a scrolling box'],
      ['The caller can decide where everything goes', 'The component must decide where your part goes, or how many times it appears'],
      ['Example: the width of the window', 'Example: a long list that draws only the rows in view'],
    ] },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['One place for behaviour, with any look', 'Extra nesting, which gets hard to read past one level'],
      ['Full types: the function knows what it will receive', 'Values exist only inside the function, not in the rest of your component'],
      ['Control over when and where the page’s part is drawn', 'No hooks inside the function'],
    ] },
    { type: 'heading', text: 'Related patterns' },
    { type: 'list', items: [
      '**Compound Components** also let the page control the look, by arranging parts instead of passing a function.',
      '**State Reducer** passes a function too, but that function decides how state changes rather than what to draw.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Pass a function that draws', sample: 'load-people.tsx',
      notes: [
        { lines: [4, 4], text: 'The type says it all: give me a function that takes people and returns something to draw.' },
        { lines: [11, 11], text: 'The component calls it like any other function, and only once there are people to show.' },
        { lines: [15, 15], text: 'The page decides how people look, and knows nothing about loading.' },
      ],
    },
    {
      stage: 'improved', title: 'Use children instead', sample: 'load-children.tsx',
      notes: [
        { lines: [4, 4], text: 'The only change is the name of the prop, from `render` to `children`.' },
        { lines: [16, 18], text: 'The function now sits between the tags. Many people find this easier to read when it is long.' },
      ],
    },
    {
      stage: 'typescript', title: 'Work with any kind of item', sample: 'data-list.tsx',
      notes: [
        { lines: [4, 4], text: '`T` stands for whatever the list holds. TypeScript works it out from `load`, so the function receives the right type.' },
        { lines: [5, 5], text: 'The list is always in exactly one of three states. It cannot be loading and failed at once.' },
        { lines: [10, 17], text: 'If `load` changes before it finishes, the old answer is ignored. Otherwise a slow old answer could replace a newer one.' },
        { lines: [19, 22], text: 'Every situation is handled here, once, for every screen.' },
      ],
    },
    {
      stage: 'recommended', title: 'When a hook is enough', sample: 'use-list.tsx',
      notes: [
        { lines: [6, 19], text: 'The same behaviour as a hook. It returns the state and leaves all the drawing to the caller.' },
        { lines: [22, 25], text: 'For loading data this is usually the better choice: no nesting, and `people` can be used anywhere in the component.' },
        { lines: [23, 24], text: 'There is a price. Each screen must handle loading and failure itself, and this one has already forgotten the empty list.' },
      ],
    },
    {
      stage: 'real-world', title: 'When a render prop is still right', sample: 'virtual-list.tsx',
      notes: [
        { lines: [7, 8], text: 'This list holds ten thousand rows, but works out which few are in view.' },
        { lines: [11, 19], text: 'It also owns things on the page: the box that scrolls, and the position of each row. A hook would leave every page to rebuild those.' },
        { lines: [15, 15], text: 'It calls the function only for rows in view. The page says what a row looks like, and the list says which rows exist.' },
      ],
    },
  ],

  playground: {
    files: ['search.tsx'], entry: 'search.tsx', component: 'App',
    tryThis: [
      'Change `showResults` so that it says how many results there are.',
      'Draw the results as one line of text instead of a list. Did `Search` have to change?',
      'Add a second `Search` to `App` that draws its results differently.',
      'Add `console.log` to `App` and to `showResults`, then type. Which one runs?',
    ],
  },

  applications: [
    { title: 'Error screens', why: 'React can only catch rendering errors with a class component, so a hook cannot do this job. The boundary catches the error, and a render prop lets each page decide what to show.', sample: 'error-boundary.tsx' },
    { title: 'Very long lists', why: 'A list of thousands of rows stays fast by drawing only the ones in view. The list decides which rows those are, and calls your function for each. You saw one in the implementation section.' },
    { title: 'Form libraries', why: 'React Hook Form’s `Controller` connects any input to a form. It works out the value and the error, then passes them to your `render` function so you can draw the input you want.' },
    { title: 'Unstyled component libraries', why: 'Libraries such as Headless UI handle keyboards and screen readers but draw nothing themselves. Many of their components accept a function, and tell it whether a menu is open or an option is selected.' },
  ],

  mistakes: [
    { title: 'Using the function as a component', kind: 'implementation', wrong: 'mistake-component-wrong.tsx', right: 'mistake-component-right.tsx', why: 'Type a note and click Theme, and the note disappears. The page makes a new function every time it renders. Used as `<Content />`, React takes each one for a different component, so it throws away the old input. Call it as a function instead.' },
    { title: 'Using hooks inside the function', kind: 'assumption', wrong: 'mistake-hook-wrong.tsx', right: 'mistake-hook-right.tsx', why: 'It looks like a component, but it is only a function that `DataList` calls. The hook becomes part of `DataList`, and React crashes when the function is called for the first time after loading. Move the hook into a component of its own.' },
    { title: 'Passing a new load function every time', kind: 'performance', wrong: 'mistake-load-wrong.tsx', right: 'mistake-load-right.tsx', why: 'An arrow function written in place is a new function on every render. `DataList` sees that `load` changed and loads everything again, just because the theme changed. Pass a function that stays the same.' },
    { title: 'Stacking one inside another', kind: 'maintainability', wrong: 'mistake-nested-wrong.tsx', right: 'mistake-nested-right.tsx', why: 'This is hard to read, and slow too. Orders do not start loading until the people have arrived, and uploads wait for both. With hooks they all load together.' },
    { title: 'A function where children would do', kind: 'overengineering', wrong: 'mistake-static-wrong.tsx', right: 'mistake-static-right.tsx', why: 'The card has nothing to tell the function, so there is no reason for it to be one. Use a function only when the component has something to pass back.' },
    { title: 'Leaving accessibility to every page', kind: 'accessibility', wrong: 'mistake-button-wrong.tsx', right: 'mistake-button-right.tsx', why: 'Handing out `toggle` lets a page put it on a `div`, which the keyboard cannot reach. Keep the button inside the component, and let the function draw only the part that should vary.' },
  ],

  assessment: [
    { id: 'who', kind: 'single', objective: 0, prompt: '`App` passes a function to `Search` as a render prop. Who decides when that function runs?', options: [
      { text: '`Search`', correct: true, because: '`App` wrote the function, but `Search` calls it, and only when it has results to show.' },
      { text: '`App`', correct: false, because: '`App` decides what the function does, and then hands it over.' },
      { text: 'React, whenever `App` renders', correct: false, because: 'React does not know the function is special. It is just a prop.' },
      { text: 'The function itself', correct: false, because: 'A function runs only when something calls it.' },
    ] },
    { id: 'same', kind: 'boolean', objective: 1, prompt: '`<List render={fn} />` and `<List>{fn}</List>` are two different patterns.', answer: false, because: '`children` is a prop like any other. Both pass a function that draws something, and only the name of the prop differs.' },
    { id: 'which', kind: 'identify', objective: 1, prompt: 'Which of these uses a render prop?', options: [
      { text: '`<List>{(item) => <li>{item}</li>}</List>`', correct: true, because: 'The child is a function that returns something to draw. `List` will call it.' },
      { text: '`<List><li>One</li></List>`', correct: false, because: 'These are ordinary children. They are elements, not a function.' },
      { text: '`<List empty={<p>Nothing</p>} />`', correct: false, because: 'This passes an element. The list can place it, but cannot pass it any data.' },
      { text: '`<List onSelect={(item) => save(item)} />`', correct: false, because: 'This is a function, but it responds to an event. It does not return something to draw.' },
    ] },
    { id: 'typing', kind: 'predict', objective: 0, prompt: 'The user types one letter in the search box. What runs, in order?', sample: 'search.tsx', options: [
      { text: '`Search`, then `showResults`, then `Results`', correct: true, because: 'The text is state in `Search`, so it renders and calls the function, which returns a `Results` element.' },
      { text: '`App`, then `Search`, then `showResults`, then `Results`', correct: false, because: '`App` has no state that changed. `Search` already has the function, so `App` is not needed.' },
      { text: 'Only `showResults`', correct: false, because: 'Nothing can call `showResults` until `Search` renders.' },
      { text: 'Only `Results`', correct: false, because: '`Results` renders because `showResults` returned it, and `Search` had to call that first.' },
    ] },
    { id: 'lost', kind: 'spot-bug', objective: 0, prompt: 'The user types a note and clicks Theme, and the note disappears. Which line uses the function in the wrong way?', sample: 'mistake-component-wrong.tsx', line: 4, because: '`<Content />` makes React treat the function as a component. The page creates a new function each time, so React sees a new component and starts again.' },
    { id: 'width', kind: 'scenario', objective: 2, prompt: 'Four components need to know the width of the window. Each uses it differently, and they share nothing on the page. What is simplest?', options: [
      { text: 'A custom hook', correct: true, because: 'You are sharing a value and nothing on the page. A hook does that without any nesting.' },
      { text: 'A component with a render prop', correct: false, because: 'It would work, but every use would be wrapped in a component and a function for no benefit.' },
      { text: 'Pass the width down from the top as a prop', correct: false, because: 'Every component in between would have to pass it along.' },
      { text: 'Copy the code into each one', correct: false, because: 'Copies drift apart, which is the problem you started with.' },
    ] },
    { id: 'rows', kind: 'scenario', objective: 2, prompt: 'You are writing a list that holds 10,000 rows and draws only those in view. Pages choose how a row looks. How should they tell the list?', options: [
      { text: 'With a render prop that draws one row', correct: true, because: 'The list owns the scrolling and knows which rows are in view. It calls the function for just those.' },
      { text: 'With children: one element for every row', correct: false, because: 'The page would have to create all 10,000 elements first, even though few are ever seen.' },
      { text: 'With a hook, and no component', correct: false, because: 'Each page would have to build the scrolling box and position the rows for itself.' },
      { text: 'With a prop for each thing a row can show', correct: false, because: 'You would be adding props for ever. The page should decide.' },
    ] },
    { id: 'dead', kind: 'boolean', objective: 2, prompt: 'Now that React has hooks, there is never a reason to use a render prop.', answer: false, because: 'Hooks replaced most uses. A render prop is still right when the component controls where, or how often, your part appears.' },
  ],

  challenge: {
    title: 'Fix the data list', kind: 'fix', objective: 0,
    brief: 'Your team’s `DataList` loads items and asks the page to draw them. It has been causing trouble. It shows a blank space while it loads, it hides failures, and people lose what they type. Fix it.',
    instructions: [
      'While the items load, show “Loading…”.',
      'If loading fails, show an element with `role="alert"`.',
      'If there are no items, show “Nothing here yet.”',
      'Otherwise call the function with the items, and show what it returns. Never call it without any items.',
      'Whatever the user types in the list stays there when the page renders again.',
      'If `load` changes, ignore the answer to an earlier load that arrives late.',
      'Make the types work for any kind of item. The checks cannot see types, so look these over yourself.',
    ],
    hints: [
      'Start with the state. An empty list could mean “still loading”, “failed” or “nothing there”. How could you tell those apart?',
      'Keep one state that says which situation you are in: loading, failed or ready. Then return early for each, before you reach the function.',
      'For the lost typing, look at `Result`. It is made again on every render, so React thinks it is a new component. Do you need a component there?',
      'For late answers, set a variable called `ignore` to false inside the effect. Set it to true in the function the effect returns, and check it before you save an answer.',
    ],
    starter: ['challenge/starter/data-list.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/data-list.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The main change is **one state with three situations**. The old version used an empty list to mean loading, failed and empty, so it could not tell them apart.' },
      { type: 'prose', text: 'The function is now **called, not turned into a component**. That is why React keeps the text box. And each load can be ignored, so a slow old answer never replaces a new one.' },
      { type: 'code', sample: 'challenge/solution/data-list.tsx', marks: [18, 21] },
    ],
  },

  references: [
    { title: 'React: Reusing logic with custom hooks', url: 'https://react.dev/learn/reusing-logic-with-custom-hooks' },
    { title: 'React: Passing data with a render prop', url: 'https://react.dev/reference/react/cloneElement#passing-data-with-a-render-prop' },
    { title: 'React: Catching rendering errors', url: 'https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary' },
    { title: 'React Hook Form: Controller', url: 'https://react-hook-form.com/docs/usecontroller/controller' },
  ],
}
