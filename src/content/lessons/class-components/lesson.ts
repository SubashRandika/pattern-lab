import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'class-components',
  cast: { frame: ['SkateDesk'], square: ['SkateCount'], ring: ['left'], triangle: ['watch'] },

  recap: {
    idea: 'React makes one object from a class, and calls its methods at fixed moments. In a function, one effect does the work of three of them.',
    sample: 'recap.tsx',
    use: ['You write an error boundary: React has no hook for it', 'The class is there, it works, and nobody has to change it'],
    avoid: ['You write any other new component'],
    remember: [
      'A changed prop calls `componentDidUpdate`, never `componentDidMount`.',
      'A method that you hand over needs an arrow function, or it loses `this`.',
      'After a wait, `this.props` has the newest props. A function keeps the props of its render.',
      '`setState` merges into the object. `useState` replaces it.',
    ],
  },

  discover: [
    { type: 'prose', text: 'An ice rink hires out skates. At the desk, a page shows how many pairs of a size are left, and the number follows every hire. The page is from 2017, and it has a fault: somebody goes from size 38 to size 42, and **the number stays that of size 38**.' },
    { type: 'prose', text: 'It is your job to repair it. You open the file, and find a component that you would not write today:' },
    { type: 'evolution', steps: [
      { label: '1. As you find it', note: 'It asks for the number when it appears, and stops when it goes. But `this.props.size` is read **once**. Nothing here runs when the size changes.', sample: 'count-1.tsx', marks: [8, 10] },
      { label: '2. With a hook', note: 'You know how to do this: an effect with `[size]`. But a hook works only while React runs a function component. In a class, the page stops with **“Invalid hook call”**.', sample: 'count-2.tsx', marks: [10, 10] },
      { label: '3. After every update', note: 'You find `componentDidUpdate`, and start again in there. `watch` tells a number at once, which is an update, which starts again. React gives up: **“Maximum update depth exceeded”**.', sample: 'count-3.tsx', marks: [17, 19] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**One job is in three places.** To see whether the watching is right, you have to read three methods, and to notice when one is missing.',
      '**Nobody warns you.** The lint rule that knows what an effect uses does not look into a class.',
      '**There may be many of them.** An app that was started before 2019 was written with classes. Hooks came in that year, with React 16.8.',
    ] },
    { type: 'prose', text: 'Classes still work in React 19, and one day you will have to repair one. What do you have to know to read it?' },
  ],

  concept: [
    { type: 'prose', text: 'A **class component** is a JavaScript class with a `render` method. React makes **one object** from it when the part appears, and keeps this object until the part goes. A function runs again for each render. Here, the object stays, and what it holds changes.' },
    { type: 'heading', text: 'The repaired class' },
    { type: 'code', sample: 'skate-count.tsx', marks: [19, 23] },
    { type: 'prose', text: '`componentDidUpdate` receives the props of before. It compares, and goes on only if the size is another one. That is the line that was missing.' },
    { type: 'heading', text: 'What each part is called today' },
    { type: 'table', head: ['In a class', 'In a function'], rows: [
      ['`this.props.size`', 'The parameter `size`'],
      ['`state = { left: 0 }`', '`useState(0)`, one for each value'],
      ['`this.setState({ left })`', '`setLeft(left)`'],
      ['`render()`', 'The function itself'],
      ['`stop = () => {}`, a field of the object', '`useRef`, or a variable inside the effect'],
      ['`PureComponent`', '`memo`'],
    ] },
    { type: 'heading', text: 'When React calls the methods' },
    { type: 'list', items: [
      '**`componentDidMount`** once, after the part has appeared. In a function, the effect starts.',
      '**`componentDidUpdate`** after every later render. In a function, the effect cleans up and starts again, if its list changed.',
      '**`componentWillUnmount`** once, before the part goes. In a function, the effect cleans up.',
      '**`componentDidCatch`** when something below throws. There is no hook for it.',
    ] },
    { type: 'prose', text: 'Methods like these are called **lifecycle methods**. They ask: what moment is it? An effect asks another question: **what do I have to stay in step with?** That is why one effect can take the place of three methods, and why you cannot translate them one by one.' },
    { type: 'callout', title: 'A small difference in time', text: 'React calls `componentDidMount` before the browser paints, together with the layout effects. An ordinary effect comes later. For a server this is no matter. If the method measures an element, move it to `useLayoutEffect`.' },
    { type: 'heading', text: 'Three things that a function does differently' },
    { type: 'list', items: [
      '**`this` changes.** `this.props` always gives the newest props, also after a wait. A function keeps the props of the render in which you clicked. A page can say something else after the move.',
      '**`setState` merges.** `setState({ left: 4 })` leaves the other fields of the state alone. The function that `useState` gives you replaces the whole value.',
      '**Methods need their object.** `onClick={this.add}` hands over the function without the object. An arrow function in a field, `add = () => { … }`, keeps it.',
    ] },
    { type: 'heading', text: 'Leave it, or move it?' },
    { type: 'table', head: ['What you have', 'What to do'], rows: [
      ['A class that works, and that nobody has to change', 'Leave it. React 19 runs it'],
      ['A small fault', 'Repair the class'],
      ['A class that needs a hook', 'Put a small function around it'],
      ['A large change, or the same fault again', 'Move it to a function, by itself, with a test first'],
      ['An error boundary', 'It stays a class'],
      ['Something new', 'Write a function'],
    ] },
    { type: 'prose', text: 'Classes and functions work side by side in one page, in both directions. So nobody has to move a whole app. A move brings risk, and the people who use the page get nothing from it by itself.' },
    { type: 'prose', text: 'One more reason to move a part that is often changed: the React Compiler works on functions only, and leaves classes as they are.' },
    { type: 'callout', title: 'Pattern or API?', text: '`Component` and `PureComponent` are **React APIs**, and still part of React. They are **legacy**: the documentation of React recommends functions for new code.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Effects** explains the one tool that takes the place of three methods.',
      '**Error Boundaries** shows the class that you still have to write.',
      '**Refs as Props** says what a ref to a class component holds: the object, with its methods.',
      '**Custom Hooks** is where the logic of an old class can go.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Read the class', sample: 'skate-count.tsx',
      notes: [
        { lines: [7, 7], text: 'First the type of the props, then that of the state.' },
        { lines: [9, 9], text: 'A field that is not state. A change to it renders nothing.' },
        { lines: [12, 12], text: 'The arrow function keeps `this`, although `watch` calls it much later.' },
        { lines: [20, 20], text: 'Without this line, every new number would start the watching again, for ever.' },
        { lines: [25, 27], text: 'If this method is missing, `watch` goes on for a part that has left the page.' },
      ],
    },
    {
      stage: 'improved', title: 'The same as a function', sample: 'skate-count-function.tsx',
      notes: [
        { lines: [5, 5], text: 'The state, without an object around it.' },
        { lines: [7, 10], text: 'Start and stop stand together. There is no field for `stop`, because the cleanup can see it.' },
        { lines: [10, 10], text: 'This list takes the place of the comparison, and the lint rule checks it.' },
      ],
    },
    {
      stage: 'recommended', title: 'Give the logic a name', sample: 'use-skates-left.tsx',
      notes: [
        { lines: [4, 8], text: 'What was spread over three methods is now a hook. A class could not hand this on so easily.' },
        { lines: [11, 11], text: 'What is left of 30 lines.' },
      ],
    },
    {
      stage: 'real-world', title: 'A hook for a class that stays', sample: 'old-ticket.tsx',
      notes: [
        { lines: [7, 7], text: 'The class no longer watches anything. It gets a number, as any other prop.' },
        { lines: [15, 17], text: 'A function may call the hook. To the pages, this is the ticket, and later you can replace the class without telling them.' },
      ],
    },
  ],

  playground: {
    files: ['skate-desk.tsx', 'skate-count.tsx', 'rink.ts'], entry: 'skate-desk.tsx', component: 'SkateDesk',
    tryThis: [
      'Delete `componentDidUpdate`, and change the size. Which number do you see?',
      'Write `console.log` into the four methods. What runs when you hire a pair, and what when you change the size?',
      'Remove the line that compares the sizes, and read the error.',
      'Write `SkateCount` as a function. Does `skate-desk.tsx` have to change?',
    ],
  },

  applications: [
    { title: 'Error boundaries', why: 'React catches the error of a part only with a class that has `getDerivedStateFromError` or `componentDidCatch`. Many apps have one such class, or use a library that brings it.' },
    { title: 'Apps from before 2019', why: 'Forms, tables and dialogs of that time are classes. They still run. You read them more often than you change them, so reading is what you need to know.', sample: 'skate-count.tsx' },
    { title: 'A new hook for an old part', why: 'The library you want to use offers only a hook, and the part that needs it is a class of 400 lines. A function of three lines around it calls the hook, and hands over the value.', sample: 'old-ticket.tsx' },
    { title: 'Interviews', why: 'People still ask which hook takes the place of which method. A good answer says that an effect is not a list of moments, and that a function keeps the props of its render.', sample: 'reserve-function.tsx' },
  ],

  mistakes: [
    { title: 'A method without its object', kind: 'implementation', wrong: 'mistake-this-wrong.tsx', right: 'mistake-this-right.tsx', why: '`this.add` gives React the function only. When it runs, `this` is `undefined`, and the click ends with “Cannot read properties of undefined”. An arrow function in a field keeps its object. In older code, you find `this.add = this.add.bind(this)` in the constructor, which does the same.' },
    { title: 'Moving a class line by line', kind: 'assumption', wrong: 'mistake-empty-wrong.tsx', right: 'mistake-empty-right.tsx', why: '`componentDidMount` ran once, so the effect gets an empty list. Now the fault of the class is in the function too, and the lint rule had to be switched off for it. Do not ask when the old method ran. Ask what the effect uses.' },
    { title: 'Reading the props after a wait', kind: 'assumption', wrong: 'mistake-late-wrong.tsx', right: 'mistake-late-right.tsx', why: 'Somebody reserves size 38, and goes to size 42 while the server is thinking. Then the button says “Size 42 is yours”, which is wrong. `this.props` is read after the wait, and is new by then. Take what you need out of it before the wait. A function does this by itself.' },
    { title: 'Expecting useState to merge', kind: 'implementation', wrong: 'mistake-merge-wrong.tsx', right: 'mistake-merge-right.tsx', why: 'The state object came over from the class in one piece. After the first letter, the day is gone, because `setLesson` replaces the object. Give each value its own `useState`, or copy the rest with `{ ...lesson, name }`.' },
    { title: 'Changing an array under a PureComponent', kind: 'performance', wrong: 'mistake-pure-wrong.tsx', right: 'mistake-pure-right.tsx', why: '`PureComponent` renders only when a prop or a state value is another one than before. `push` changes the array, and it is still the same array, so Bo joins the queue and nobody sees it. Make a new array. The same is true of `memo`.' },
  ],

  assessment: [
    { id: 'log', kind: 'predict', objective: 0, prompt: '`Lane` is on the page. Then its `number` changes from 1 to 2. What does the console show for this change?', sample: 'question-log.tsx', options: [
      { text: '`render`, then `update`', correct: true, because: 'The object stays. It renders with the new props, and then React calls `componentDidUpdate`.' },
      { text: '`render`, then `mount`', correct: false, because: 'React calls `componentDidMount` once, when the part has appeared.' },
      { text: '`unmount`, `render`, `mount`', correct: false, because: 'That would happen with another `key`. A changed prop does not make a new object.' },
      { text: 'Only `render`', correct: false, because: 'After every later render, React also calls `componentDidUpdate`.' },
    ] },
    { id: 'merge', kind: 'single', objective: 0, prompt: 'The state of a class is `{ laps: 3, name: \'Ann\' }`. What is it after `this.setState({ laps: 4 })`?', options: [
      { text: '`{ laps: 4, name: \'Ann\' }`', correct: true, because: '`setState` merges the new fields into the object.' },
      { text: '`{ laps: 4 }`', correct: false, because: 'That is what the function of `useState` would do. `setState` keeps the other fields.' },
      { text: '`4`', correct: false, because: 'The state of a class is always one object.' },
      { text: 'Still `{ laps: 3, name: \'Ann\' }`, because it was not copied', correct: false, because: 'You hand over a new object, so there is nothing to copy.' },
    ] },
    { id: 'this', kind: 'spot-bug', objective: 1, prompt: 'A click on this button ends with “Cannot read properties of undefined”. Which line hands over a function that has lost its object?', sample: 'mistake-this-wrong.tsx', line: 11, because: '`this.add` is only the function. React calls it later without the object, so `this` is `undefined` in it. An arrow function in a field would keep it.' },
    { id: 'late', kind: 'scenario', objective: 1, prompt: 'A class sends a message: `await send(this.props.to, text)`, and then shows “Sent to” with `this.props.to`. Now and then it shows the wrong name. Why?', options: [
      { text: 'Somebody opened another chat during the wait, and `this.props` is always the newest', correct: true, because: 'Take the name out of the props before the wait, and use it in both places.' },
      { text: '`send` got the wrong name', correct: false, because: 'It was called before the wait, with the right one. Only the text afterwards is wrong.' },
      { text: '`setState` is slow', correct: false, because: 'How fast the state changes has nothing to do with which name is read.' },
      { text: '`send` has to be called in `componentDidUpdate`', correct: false, because: 'Somebody clicked, so the handler is the right place.' },
    ] },
    { id: 'price', kind: 'predict', objective: 1, prompt: 'Somebody who is no member sees “1 for €6”. Then `member` becomes `true`, and they click once. What does the button show?', sample: 'question-price.tsx', options: [
      { text: '2 for €12', correct: true, because: 'The price was worked out once, when React made the object. It should be worked out in `render`.' },
      { text: '2 for €8', correct: false, because: 'That would be right for the shop. But nothing works the price out again when the prop changes.' },
      { text: '2 for €10', correct: false, because: 'There is one price for all pairs, and it is multiplied by their number.' },
      { text: '1 for €4', correct: false, because: 'The click did add a pair, and the price in the state is still the old one.' },
    ] },
    { id: 'which', kind: 'identify', objective: 2, prompt: 'A class calls `join(this.props.room)` when it appears and when the room changes, and leaves the room before. Which effect does the same?', options: [
      { text: '`useEffect(() => join(room), [room])`, where `join` returns the function that leaves', correct: true, because: 'It joins, leaves the old room when `room` changes, and leaves when the part goes.' },
      { text: '`useEffect(() => { join(room) }, [])`', correct: false, because: 'It joins the first room only, and never leaves.' },
      { text: 'Three effects, one for each method', correct: false, because: 'It is one job. Three effects would have to share what they know, just as the methods did.' },
      { text: '`useEffect(() => { join(room) })`', correct: false, because: 'It joins after every render, and never leaves.' },
    ] },
    { id: 'hook', kind: 'boolean', objective: 2, prompt: 'A class component can use the value of a custom hook, if a function component calls the hook and hands the value over as a prop.', answer: true, because: 'The class itself cannot call the hook. A function around it can, and the class does not have to change much.' },
    { id: 'move', kind: 'scenario', objective: 2, prompt: 'Your app has 200 class components. They work, and next month you move to React 19. What do you do with them?', options: [
      { text: 'Keep them. Write new parts as functions, and move a class when you have to change it a lot anyway', correct: true, because: 'React 19 runs classes. Each move costs time and can bring a new fault, so do it where it helps.' },
      { text: 'Rewrite all of them first, because React 19 has no classes', correct: false, because: 'It has. Only some very old features around them are gone.' },
      { text: 'Rewrite all of them, because functions are faster', correct: false, because: 'Nobody has measured that this app is slow. A rewrite of 200 parts is a large risk.' },
      { text: 'Write new parts as classes too, so that all code looks the same', correct: false, because: 'Then every new part goes without hooks, and there is more to move later.' },
    ] },
  ],

  challenge: {
    title: 'Repair the ticket', kind: 'fix', objective: 1,
    brief: 'The rink’s `Ticket` is an old class. It shows the wrong number after a change of the size, it goes on watching when it is gone, it can name the wrong size, and one button does nothing. Repair it. We advise you to write it as a function.',
    instructions: [
      'The number belongs to the size of this moment, and follows each change.',
      'When the ticket is gone, or shows another size, nothing watches the old size any more.',
      'After a reservation, the message names the size that was reserved, for example “Size 38 is reserved”.',
      '“Clear the name” empties the field. A name that somebody typed stays when the number or the size changes.',
      'Typing does not start the watching again.',
      'The words on the page stay as they are. The checks look only at what the ticket does, so a repaired class passes too.',
    ],
    hints: [
      'There are four faults. Read the class once for each method, and ask: what happens when the size changes here?',
      'In a function, one effect does the watching. Look at what `rink.watch` returns, and at which values the effect uses.',
      'Give `left`, `name` and `message` a `useState` each. If they stay in one object, each change has to copy the other two.',
      'The effect is `useEffect(() => rink.watch(size, setLeft), [rink, size])`. In the function that reserves, use `size` as it is: it keeps the size of the click.',
    ],
    starter: ['challenge/starter/ticket.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/ticket.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Two of the four faults go away with the class. There is no `this` that a button could lose, and `reserve` keeps the size of the render in which somebody clicked.' },
      { type: 'code', sample: 'challenge/solution/ticket.tsx', marks: [12, 21] },
      { type: 'prose', text: 'The other two needed a thought. The effect names `size` in its list, so it follows the size. It returns what `rink.watch` returns, so it stops. With an empty list, the function would have the same fault as the class.' },
    ],
  },

  references: [
    { title: 'React: Component', url: 'https://react.dev/reference/react/Component' },
    { title: 'React: PureComponent', url: 'https://react.dev/reference/react/PureComponent' },
    { title: 'React: Lifecycle of reactive effects', url: 'https://react.dev/learn/lifecycle-of-reactive-effects' },
    { title: 'MDN: this', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this' },
  ],
}
