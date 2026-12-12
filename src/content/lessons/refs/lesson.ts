import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'refs',
  cast: { square: ['Counter'], ring: ['clicks'], circle: ['shown'], bar: ['<button>'], triangle: ['field'] },

  recap: {
    idea: 'A ref is a box that React keeps for a component. You can put anything in it, also an element of the page, and changing it runs nothing.',
    sample: 'recap.tsx',
    use: ['You need the element itself: to focus it, scroll to it or measure it', 'A handler has to remember something that the page never shows, such as a timer'],
    avoid: ['The page shows the value. That is state', 'React can do it. Text, classes and visibility belong in what you return'],
    remember: [
      'Read and write `current` in handlers and effects, not while rendering.',
      'A ref changes at once. State changes with the next run.',
      'The ref of an element is `null` until the element is on the page.',
      'Focus, scroll and measure. Do not add, remove or change elements that React made.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a stopwatch for people who want to know how long things take. Start, stop, and a field for what they did.' },
    { type: 'prose', text: 'To stop a timer, the browser wants the number that it gave you when you started it. You only have to remember that number.' },
    { type: 'evolution', steps: [
      { label: '1. A variable', note: 'You click Start, wait, and click Stop. **It keeps running.** After the first second the component ran again, and the new `timer` is empty. The number is lost.', sample: 'watch-1.tsx', marks: [5, 10] },
      { label: '2. Outside the component', note: 'Now the number survives. Then a page shows two stopwatches. Start both, stop the first one, and **the second one stops**. They share one variable.', sample: 'watch-2.tsx', marks: [3, 3] },
      { label: '3. The right field', note: 'After Stop, people want to write down what they did, so the cursor should go to the field. There is no prop for that, so you search the page for an input. With two stopwatches, **the cursor lands in the wrong one**.', sample: 'watch-3.tsx', marks: [6, 9] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The number is not something to show.** You could put it in state. But then the component runs for a value that nobody ever sees.',
      '**The browser has things React has no word for.** Focus, scrolling, playing a video, the size of an element: these are done **to** an element.',
      '**Searching the page is guessing.** It finds the first field, not yours, and breaks when somebody adds a field above it.',
    ] },
    { type: 'prose', text: 'You need a place that belongs to **this** component, that survives the next run, and that nobody has to draw. And you need a way to say “this element here”.' },
  ],

  concept: [
    { type: 'prose', text: '`useRef` gives you an object with one property, `current`. React makes it in the first run, and hands you **the same object** in every later one. What is in `current` is entirely up to you.' },
    { type: 'code', sample: 'counter.tsx', marks: [4, 8] },
    { type: 'heading', text: 'Ref or state?' },
    { type: 'table', head: ['Question', 'State', 'Ref'], rows: [
      ['Does a change run the component?', 'Yes', 'No'],
      ['When does the new value count?', 'With the next run', 'At once'],
      ['May you read it while rendering?', 'Yes, that is what it is for', 'No'],
      ['What is it for?', 'What the page shows', 'What only handlers and effects need'],
    ] },
    { type: 'prose', text: 'A simple test: if the value changed, would the page look different? If yes, it is state. If no, it may be a ref.' },
    { type: 'heading', text: 'A ref to an element' },
    { type: 'prose', text: 'Give a ref to an element, and React puts the element into `current` when it appears on the page, and `null` when it leaves. Then you can do what the browser offers for it.' },
    { type: 'code', sample: 'focus.tsx', marks: [3, 12] },
    { type: 'prose', text: 'This `field` belongs to this component. With two searches on the page, each has its own, and nobody has to look for anything.' },
    { type: 'heading', text: 'What to do with an element, and what not' },
    { type: 'table', head: ['Fine', 'Leave it to React'], rows: [
      ['Set the focus', 'Change the text'],
      ['Scroll to it', 'Add or remove elements'],
      ['Measure its size', 'Switch classes or styles'],
      ['Play or pause a video', 'Show or hide it'],
    ] },
    { type: 'prose', text: 'The right side is what your component returns. If you change it behind React’s back, React works with a page that no longer exists.' },
    { type: 'heading', text: 'When you may look inside' },
    { type: 'prose', text: 'Not while rendering. In the first run, the element does not exist yet, so `current` is `null`. And a ref can change without a new run, so what you show could be old. Handlers and effects run later, and there it is safe.' },
    { type: 'callout', title: 'Your own components', text: 'You can pass a ref to your own component as well. Since React 19, `ref` is an ordinary prop there: take it, and give it to the element inside. In older code you will see `forwardRef` around such components, and in class components `createRef` in place of `useRef`.' },
    { type: 'callout', title: 'Pattern or API?', text: '`useRef` is a **React API**. It is also called an escape hatch: a way out of React, for the few things that React does not do. If you need many of them on one page, look again at whether state would do.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Memory for a component, without extra runs', 'The page does not follow. You have to know that'],
      ['Access to what the browser can do with an element', 'React no longer guarantees that everything fits'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**State Basics** is about values that the page shows.',
      '**Effects** often use refs: to connect to an element, or to stop something that was started.',
      '**Controlled and Uncontrolled Components** explains who keeps the text of a field.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Go to a field', sample: 'focus.tsx',
      notes: [
        { lines: [4, 4], text: 'The box starts empty. The type says what will be in it.' },
        { lines: [8, 8], text: 'React puts the element into the box when it is on the page.' },
        { lines: [9, 9], text: 'The question mark is there because the box may be empty. TypeScript insists on it.' },
      ],
    },
    {
      stage: 'improved', title: 'Remember a timer', sample: 'stopwatch.tsx',
      notes: [
        { lines: [5, 5], text: 'One box for each stopwatch. It survives every run, and changing it runs nothing.' },
        { lines: [8, 11], text: 'Start stops the old timer first. Otherwise two clicks would leave two timers, and only one of them could ever be stopped.' },
        { lines: [13, 14], text: 'If the stopwatch leaves the page, the timer has to go too. The lesson on effects explains this.' },
      ],
    },
    {
      stage: 'typescript', title: 'A ref for your own component', sample: 'text-field.tsx',
      notes: [
        { lines: [3, 3], text: '`ComponentProps<\'input\'>` contains everything an input accepts, and that includes `ref`.' },
        { lines: [5, 6], text: 'Since React 19, `ref` arrives like any other prop. Hand it to the input.' },
        { lines: [14, 15], text: 'Enter in the first field goes to the second. `Login` needs the field inside `TextField`, and gets it.' },
      ],
    },
    {
      stage: 'real-world', title: 'One ref for a whole list', sample: 'messages.tsx',
      notes: [
        { lines: [5, 5], text: 'You cannot call `useRef` in a loop. So there is one box, with a map of elements in it.' },
        { lines: [7, 10], text: 'A ref can also be a function. React calls it with the element when that appears, and since React 19 it calls the function you return when the element leaves.' },
        { lines: [14, 14], text: 'Find the element by its message, and scroll to it.' },
      ],
    },
  ],

  playground: {
    files: ['counter.tsx'], entry: 'counter.tsx', component: 'Counter',
    tryThis: [
      'Click Count five times, then Show. How often did the component run? A `console.log` will tell you.',
      'Make `clicks` an ordinary variable, with `let`. What does Show say now, after a few clicks?',
      'Log `clicks.current` twice in `count`: before the change, and after it. Do the same with `shown` in `show`.',
      'Add an input and a button that sets the focus to it.',
    ],
  },

  applications: [
    { title: 'Focus', why: 'After an error, the cursor should go to the field that needs attention. After closing a panel, it should return to the button that opened it. People who use a keyboard depend on this.' },
    { title: 'Scrolling', why: 'Jump to the newest message, or to the chosen photo in a long row. The element knows how to bring itself into view.', sample: 'messages.tsx' },
    { title: 'Timers and connections', why: 'Whatever you start, you need something to stop it with: a number, a connection, a function. The page does not show it, so it belongs in a ref.', sample: 'stopwatch.tsx' },
    { title: 'Libraries that draw by themselves', why: 'Maps, charts and text editors ask for an element, and then fill it on their own. A ref gives them one, and React leaves its inside alone.' },
  ],

  mistakes: [
    { title: 'Showing a ref', kind: 'assumption', wrong: 'mistake-show-wrong.tsx', right: 'mistake-show-right.tsx', why: 'You click, and it still says 0. The 1 is in the ref, but nobody told React. If something else runs the button later, the number suddenly jumps. What the page shows belongs in state.' },
    { title: 'Using the element too early', kind: 'implementation', wrong: 'mistake-early-wrong.tsx', right: 'mistake-early-right.tsx', why: 'The field appears without the focus. `setEditing` only asks for another run, so on the next line there is no field yet, and `current` is still `null`. `flushSync` makes React do the work right away. Use it rarely. An effect in the component that appears works as well.' },
    { title: 'Removing what React made', kind: 'implementation', wrong: 'mistake-remove-wrong.tsx', right: 'mistake-remove-right.tsx', why: 'Click Hide, then Mark as read, and **the whole page disappears**. React wants to remove the notice and cannot find it, because you already did. Whether something is on the page is a matter for state.' },
    { title: 'Working out the start every time', kind: 'performance', wrong: 'mistake-again-wrong.tsx', right: 'mistake-again-right.tsx', why: '`useRef` keeps only the first value. But `load()` is an ordinary call, so it runs each time the component does, and the result is thrown away. If the value never changes, `useState` with a function does it once.' },
    { title: 'A ref for every field', kind: 'overengineering', wrong: 'mistake-read-wrong.tsx', right: 'mistake-read-right.tsx', why: 'Two fields need two refs, and ten fields need ten. The form already knows all its fields by their names, and hands them over when it is sent.' },
    { title: 'Losing the focus', kind: 'accessibility', wrong: 'mistake-lost-wrong.tsx', right: 'mistake-lost-right.tsx', why: 'After Done, the button that had the focus is gone, and the browser starts again at the top of the page. With a keyboard, that can mean twenty presses of Tab to get back. Give the focus to the button that opened the panel.' },
  ],

  assessment: [
    { id: 'which', kind: 'identify', objective: 0, prompt: 'Which of these belongs in a ref, and not in state?', options: [
      { text: 'The number of a running timer', correct: true, because: 'Only the code that stops the timer needs it. The page looks the same with any number.' },
      { text: 'The seconds that a stopwatch shows', correct: false, because: 'The page shows them, so it has to follow when they change.' },
      { text: 'Whether a menu is open', correct: false, because: 'The page looks different when it changes.' },
      { text: 'The text of an error message', correct: false, because: 'People should see it as soon as it is there.' },
    ] },
    { id: 'round', kind: 'predict', objective: 0, prompt: 'The user clicks Vote twice, then Next round, then Vote once, then Next round. What is logged?', sample: 'question-three.tsx', options: [
      { text: '2, and then 3', correct: true, because: 'The ref changes at once, and keeps its value when the component runs again.' },
      { text: '2, and then 1', correct: false, because: 'A new run does not start the ref again. It is the same object.' },
      { text: '0, and then 0', correct: false, because: 'The handlers write into the ref directly. Nothing has to run for that.' },
      { text: '0, and then 2', correct: false, because: 'That would fit a value that arrives with the next run, as state does.' },
    ] },
    { id: 'runs', kind: 'boolean', objective: 0, prompt: 'Changing `ref.current` makes React run the component again.', answer: false, because: 'React does not watch what is in a ref. If the page has to change, use state.' },
    { id: 'early', kind: 'spot-bug', objective: 1, prompt: 'A click should open the field and put the cursor in it. The field opens, but the cursor is not there. Which line uses the element before it exists?', sample: 'mistake-early-wrong.tsx', line: 8, because: 'The line before only asks for another run. The field appears after the handler has finished, so here `current` is still `null`.' },
    { id: 'two', kind: 'scenario', objective: 2, prompt: 'A page shows three players, and each one has to stop its own timer. Where do you keep the number of the timer?', options: [
      { text: 'In a ref, inside the player', correct: true, because: 'Every player on the page gets a box of its own, and it survives each run.' },
      { text: 'In a variable outside the component', correct: false, because: 'All three would share it. Stopping one would stop whichever was started last.' },
      { text: 'In a variable inside the component', correct: false, because: 'Each run starts with a new, empty variable.' },
      { text: 'In an attribute of the page', correct: false, because: 'It would work somehow, but you would have to find the right element first, and the number would be a text.' },
    ] },
    { id: 'hide', kind: 'scenario', objective: 1, prompt: 'A notice has a Hide button. A colleague wants to use a ref and call `remove()` on the element. What do you recommend?', options: [
      { text: 'Keep in state whether it is hidden, and leave it out when rendering', correct: true, because: 'Then React knows what is on the page. With `remove()`, it may fail the next time it changes this part.' },
      { text: 'It is fine, because the ref points to the right element', correct: false, because: 'It is the right element, but React still believes that it is there.' },
      { text: 'Set `current` to `null` in place of `remove()`', correct: false, because: 'That empties the box. The notice stays on the page.' },
      { text: 'Set the text of the element to nothing', correct: false, because: 'That also changes what React made, and leaves an empty box on the page.' },
    ] },
    { id: 'null', kind: 'single', objective: 1, prompt: 'Why is `field.current` empty while the component renders for the first time?', options: [
      { text: 'The element does not exist yet. React makes it after the component has run', correct: true, because: 'Your component only describes the page. React fills the ref when the element is there.' },
      { text: 'React fills a ref only when somebody clicks', correct: false, because: 'It does so as soon as the element is on the page, whether anybody clicks or not.' },
      { text: 'Refs to elements need `useState` as well', correct: false, because: '`useRef` and the `ref` prop are all you need.' },
      { text: 'A ref always starts with `undefined`', correct: false, because: 'It starts with what you give it. The point is that there is no element yet.' },
    ] },
    { id: 'same', kind: 'boolean', objective: 2, prompt: 'A component is on the page twice. A ref in the first one can be read by the second one.', answer: false, because: 'Like state, a ref belongs to one component on the page. Each of the two has its own.' },
  ],

  challenge: {
    title: 'A stopwatch that obeys', kind: 'fix', objective: 2,
    brief: 'This stopwatch starts well. But it does not stop, and two clicks on Start make it run twice as fast. After stopping, people want to write down what they did, and have to click into the field first. Two stopwatches are on the page, and each should mind its own business.',
    instructions: [
      'Start counts the seconds, one at a time. Count with `window.setInterval` and a thousand milliseconds.',
      'Stop stops the clock. Start goes on from there.',
      'A second click on Start does not make it run faster.',
      'Reset goes back to zero. If the clock is running, it runs on.',
      'After Stop, the cursor is in the field “What did you do?” of this stopwatch.',
      'Several stopwatches on one page do not disturb each other.',
    ],
    hints: [
      'Every second, the component runs again. What happens to `timer` then? You need a place that survives this, and that each stopwatch has for itself.',
      'Keep the number in a ref: `const timer = useRef<number>(undefined)`. Write to `timer.current` in `start`, and read it in `stop`.',
      'Before Start begins a new timer, it should stop the one that may be running.',
      'For the cursor, make a second ref, give it to the input with `ref={field}`, and call `field.current?.focus()` in `stop`.',
    ],
    starter: ['challenge/starter/stopwatch.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/stopwatch.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Two refs, for two different things: **a value to remember**, and **an element to talk to**. Neither of them is on the page, so neither belongs in state. The seconds are, so they do.' },
      { type: 'code', sample: 'challenge/solution/stopwatch.tsx', marks: [5, 16] },
      { type: 'prose', text: 'Line 19 was not asked for, and belongs there all the same. Without it, a clock that is taken off the page would go on ticking for nobody. The next lesson is about such lines.' },
    ],
  },

  references: [
    { title: 'React: Referencing values with refs', url: 'https://react.dev/learn/referencing-values-with-refs' },
    { title: 'React: Manipulating the DOM with refs', url: 'https://react.dev/learn/manipulating-the-dom-with-refs' },
    { title: 'React: useRef', url: 'https://react.dev/reference/react/useRef' },
  ],
}
