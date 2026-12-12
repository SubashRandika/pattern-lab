import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'state-basics',
  cast: { square: ['Tickets'], ring: ['count'], circle: ['setCount'], triangle: ['<button>'] },

  recap: {
    idea: '`count` is what React remembers for `Tickets`. `setCount` asks React to run `Tickets` again with another value.',
    sample: 'recap.tsx',
    use: ['Something on the page changes while people use it', 'The component has to remember it until the next time it runs'],
    avoid: ['The value never changes. Use a constant', 'You can work it out from other values. Do that while rendering'],
    remember: [
      'Setting state does not change the variable. The next run gets the new value.',
      'If the new value depends on the old one, pass a function.',
      'Never change an object or an array in state. Make a new one.',
      'Each component on the page has its own state.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building the order page of a small cinema. The first thing on it is a button that counts `Tickets`. Every click should add one.' },
    { type: 'prose', text: 'You know JavaScript, so you reach for a variable.' },
    { type: 'evolution', steps: [
      { label: '1. A variable', note: 'You click, and the console says 2, then 3. **The page still says 1.** The variable changed, but nothing told React to show it.', sample: 'variable.tsx', marks: [4, 7] },
      { label: '2. Outside the component', note: 'Perhaps the variable is lost because it is inside the function? Outside, it survives, but the page still says 1. And a second counter on the page would share the **same number**.', sample: 'outside.tsx', marks: [1, 4] },
      { label: '3. A list in state', note: 'A colleague shows you `useState`, and you use it for the snacks. You add one to the list and hand the list back. **Nothing happens again**, although this is state.', sample: 'push.tsx', marks: [6, 9] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**There is no error.** The code runs, the value is right, and the page is wrong.',
      '**Sometimes it seems to work.** If something else makes React draw this part again, the missing snacks suddenly appear.',
      '**Every feature needs this.** A basket, a form, a menu that opens: each one has to remember something and show it.',
    ] },
    { type: 'prose', text: 'A component is a function that describes the page. To show something new, **React has to run it again**, and it has to find the new value there. How do you ask for both?' },
  ],

  concept: [
    { type: 'prose', text: 'State is a value that **React keeps for a component** between one run and the next. `useState` gives you two things: the value as it is now, and a function that asks for another one.' },
    { type: 'code', sample: 'counter.tsx', marks: [4, 6] },
    { type: 'prose', text: 'The 1 is the starting value. React uses it for the first run only. When someone clicks, `setCount` tells React two things at once: this is the new value, and please run `Tickets` again.' },
    { type: 'heading', text: 'A value belongs to one run' },
    { type: 'prose', text: 'In each run, `count` is an ordinary constant. `setCount` does not change it. It only decides what the **next** run will get. Everything made in this run, such as a click handler, keeps seeing the value of this run.' },
    { type: 'prose', text: 'That is why two calls of `setCount(count + 1)` add one, and not two. Both say the same thing. When the new value depends on the old one, pass a **function**. React calls it with the latest value.' },
    { type: 'table', head: ['You write', 'You say', 'Two calls, starting at 1'], rows: [
      ['`setCount(count + 1)`', 'Make it 2', '2'],
      ['`setCount((latest) => latest + 1)`', 'Add one to whatever it is by then', '3'],
    ] },
    { type: 'heading', text: 'Replace, never change' },
    { type: 'prose', text: 'React compares the new value with the old one. If it is **the same object**, React sees no reason to run the component. That is what went wrong with the snacks: the list had one more item, but it was still the same list.' },
    { type: 'table', head: ['You want to', 'Do not', 'Write'], rows: [
      ['Change one thing in an object', '`booking.name = name`', '`{ ...booking, name }`'],
      ['Add to a list', '`push`', '`[...list, item]`'],
      ['Remove from a list', '`splice`', '`list.filter(…)`'],
      ['Change one item in a list', '`list[2] = item`', '`list.map(…)`'],
      ['Sort a list', '`sort`', '`list.toSorted()`, or sort a copy'],
    ] },
    { type: 'callout', title: 'The three dots copy one level', text: '`{ ...booking }` makes a new object, with the same things inside. If `booking.seat` is an object and you want to change that, it needs a copy of its own: `{ ...booking, seat: { ...booking.seat, number: 3 } }`.' },
    { type: 'heading', text: 'Every component has its own' },
    { type: 'prose', text: 'Put `Tickets` on the page twice, and you have two counts. State belongs to one place on the page, not to the function. When that component leaves the page, its state is gone.' },
    { type: 'code', sample: 'two-counters.tsx' },
    { type: 'heading', text: 'When you need state' },
    { type: 'table', head: ['The value', 'Keep it in'], rows: [
      ['Changes over time, and the page shows it', 'State'],
      ['Comes from the parent', 'Nothing. It is a prop'],
      ['Can be worked out from state or props', 'Nothing. Work it out while rendering'],
      ['Never changes', 'A constant outside the component'],
    ] },
    { type: 'callout', title: 'Pattern or API?', text: '`useState` is a **React API**. What this lesson teaches is how to use it: a starting value, a new value for every change, and nothing in state that does not need to be there. Those are **state techniques**.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['The page always matches the value', 'Changing a value directly, as in ordinary JavaScript'],
      ['Old and new values can be compared, or undone', 'A little more code for nested objects'],
      ['Each component can be used many times', 'Sharing: other components do not see it unless you pass it on'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**How React Renders** shows what happens after you set state.',
      '**Controlled and Uncontrolled Components** is about who keeps a value: the component, or the page around it.',
      '**Custom Hooks** let several components use the same logic, each with its own state.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'One number', sample: 'counter.tsx',
      notes: [
        { lines: [4, 4], text: 'The names are yours to choose. The habit is `thing` and `setThing`.' },
        { lines: [6, 6], text: 'One click, one change. Here `count + 1` is fine.' },
      ],
    },
    {
      stage: 'improved', title: 'Build on the latest value', sample: 'tickets.tsx',
      notes: [
        { lines: [6, 9], text: 'Both lines read the same `count`. The result is one more, not two.' },
        { lines: [11, 14], text: 'Each function gets what the one before it returned. The result is two more.' },
      ],
    },
    {
      stage: 'recommended', title: 'Several values that belong together', sample: 'booking.tsx',
      notes: [
        { lines: [4, 4], text: 'One object, because a booking is one thing. The film is in it too, and has to survive every change.' },
        { lines: [10, 10], text: 'Copy everything, then write the new name over the old one. The order matters: what comes last wins.' },
        { lines: [12, 12], text: 'The same with a function. The extra round brackets are needed, because `{` would otherwise start the body of the function.' },
      ],
    },
    {
      stage: 'typescript', title: 'A value that may not be there yet', sample: 'seat.tsx',
      notes: [
        { lines: [8, 8], text: 'From `null` alone, TypeScript cannot guess what will come later. `Seat | null` says it. For simple values such as `useState(1)` you do not need this.' },
        { lines: [13, 13], text: 'TypeScript now makes you handle the case where nobody has chosen a seat.' },
      ],
    },
    {
      stage: 'real-world', title: 'A list that people change', sample: 'guests.tsx',
      notes: [
        { lines: [10, 10], text: 'Add: a new list with everything from the old one, and one more.' },
        { lines: [11, 11], text: 'Remove: a new list with all the others. The `id` says which one to leave out, not its position.' },
        { lines: [12, 13], text: 'Change one: a new list, with a new object for this guest. All the others stay the same objects.' },
      ],
    },
  ],

  playground: {
    files: ['tickets.tsx'], entry: 'tickets.tsx', component: 'Tickets',
    tryThis: [
      'Click both buttons, and count what each one adds.',
      'Add `console.log(count)` after the two calls in `addByValue`. Which number do you see, and why?',
      'In one handler, call `setCount(10)` and then the function version. What does the page show?',
      'Change the starting value to 5. Why did the page not start at 5 before you ran it again?',
    ],
  },

  applications: [
    { title: 'Counters and baskets', why: 'The number of tickets, the items in a basket, the likes on a post. The new value builds on the old one, so pass a function.' },
    { title: 'Menus, dialogs and tabs', why: 'Whether something is open is one value: true or false. Which tab is selected is one value too. The page follows from it.' },
    { title: 'Choosing one thing', why: 'A seat, a date, a plan. Before the choice there is nothing, so the state starts with `null` and the page has something to say about that.', sample: 'seat.tsx' },
    { title: 'Lists that people edit', why: 'Guests, tasks, photos. Adding, removing and changing all make a new list. The implementation section shows each of them.' },
  ],

  mistakes: [
    { title: 'Reading the value right after setting it', kind: 'assumption', wrong: 'mistake-read-wrong.tsx', right: 'mistake-read-right.tsx', why: 'The page says 2, and the server is told 1. `setCount` does not change `count` in this run. Work out the new value first, and use it in both places.' },
    { title: 'Expecting the rest to stay', kind: 'implementation', wrong: 'mistake-rest-wrong.tsx', right: 'mistake-rest-right.tsx', why: 'After changing the film, the tickets are gone. A new object replaces the old one **completely**. React does not combine them. Copy the old one first. Marking `tickets` as optional only kept TypeScript from telling you.' },
    { title: 'Counting with an old value after waiting', kind: 'maintainability', wrong: 'mistake-late-wrong.tsx', right: 'mistake-late-right.tsx', why: 'Click twice while the server is thinking, and only one reservation is counted. Both handlers remember the 0 from when they were clicked. A function gets the latest value, however long the answer took.' },
    { title: 'Working out the start at every run', kind: 'performance', wrong: 'mistake-start-wrong.tsx', right: 'mistake-start-right.tsx', why: 'React uses the starting value once. But `readSeats()` with its brackets is an ordinary call, so it runs **every time** the component does, and the result is thrown away. Pass a function, and React calls it only when it needs the start.' },
    { title: 'State for something that never changes', kind: 'overengineering', wrong: 'mistake-constant-wrong.tsx', right: 'mistake-constant-right.tsx', why: 'State tells the reader that this will change. Nothing ever sets these sizes. A constant outside the component is shorter, and says what it is.' },
    { title: 'Buttons called plus and minus', kind: 'accessibility', wrong: 'mistake-names-wrong.tsx', right: 'mistake-names-right.tsx', why: 'A screen reader says “plus, button”. Plus what? And nothing is said when the number changes. Give each button a name, and put the number in an `<output>`, which announces its changes.' },
  ],

  assessment: [
    { id: 'set', kind: 'single', objective: 0, prompt: '`count` is 1. A click handler calls `setCount(5)`, and the next line logs `count`. What does it log?', options: [
      { text: '1', correct: true, because: '`count` belongs to this run. The 5 is for the next one.' },
      { text: '5', correct: false, because: '`setCount` does not change the variable. It asks React for another run.' },
      { text: '`undefined`', correct: false, because: 'The value of this run is still there, and it is still 1.' },
      { text: '1 or 5, depending on how fast React is', correct: false, because: 'It is always 1. Nothing can change a constant while the handler runs.' },
    ] },
    { id: 'plus', kind: 'predict', objective: 1, prompt: 'The button says “Score: 0”. What does it say after one click?', sample: 'question-three.tsx', options: [
      { text: 'Score: 6', correct: true, because: 'The first call says “make it 5”. The second one adds 1 to that.' },
      { text: 'Score: 1', correct: false, because: 'The function gets the latest value, which is 5 by then, and not the 0 of this run.' },
      { text: 'Score: 5', correct: false, because: 'The second call counts as well. React works through both, in order.' },
      { text: 'First Score: 5, then Score: 6', correct: false, because: 'React waits until the handler is finished, and then shows the result once.' },
    ] },
    { id: 'sort', kind: 'spot-bug', objective: 2, prompt: 'A click should sort the films. The page does not change. Which line changes the state directly?', sample: 'question-sort.tsx', line: 7, because: '`sort` changes the list it is called on. The next line then gives React the same list, so React does nothing. Use `films.toSorted()`.' },
    { id: 'twice', kind: 'boolean', objective: 0, prompt: 'If a page shows `Tickets` twice, a click on the first one also changes the number in the second one.', answer: false, because: 'Each has its own state. The function is the same, but React keeps a separate value for each place on the page.' },
    { id: 'copy', kind: 'identify', objective: 2, prompt: '`guests` is a list in state. Which line adds a guest in the right way?', options: [
      { text: '`setGuests([...guests, guest])`', correct: true, because: 'This is a new list, so React sees that something changed.' },
      { text: '`setGuests(guests.push(guest))`', correct: false, because: '`push` changes the old list, and it returns a number. The state would then be a number.' },
      { text: '`guests.push(guest)`', correct: false, because: 'This changes the old list, and React is not told.' },
      { text: '`setGuests(guest)`', correct: false, because: 'This replaces the whole list with a single guest.' },
    ] },
    { id: 'which', kind: 'scenario', objective: 0, prompt: 'A page shows a list of films, a search field, and a line that says how many films were found. What has to be in state?', options: [
      { text: 'The text in the search field', correct: true, because: 'It is the only thing that a person changes. The films found, and how many, follow from it.' },
      { text: 'The text, the films found, and their number', correct: false, because: 'The last two can be worked out from the text. Storing them means keeping three things equal.' },
      { text: 'The number of films found', correct: false, because: 'This follows from the text, which would be lost.' },
      { text: 'Nothing. A variable is enough', correct: false, because: 'A variable would not make React show the new list.' },
    ] },
    { id: 'late', kind: 'scenario', objective: 1, prompt: 'A click waits for the server and then adds one to a counter. People click several times while they wait. How do you count all the clicks?', options: [
      { text: '`setCount((latest) => latest + 1)`', correct: true, because: 'React calls the function with the value of that moment, so every answer adds one.' },
      { text: '`setCount(count + 1)`', correct: false, because: 'Each click remembers the count from when it happened. Some of them remember the same one.' },
      { text: '`count++`, and then `setCount(count)`', correct: false, because: '`count` is a constant in each run, so this does not even start.' },
      { text: 'Call `setCount` twice, to be sure', correct: false, because: 'Both calls would say the same thing.' },
    ] },
    { id: 'same', kind: 'boolean', objective: 2, prompt: 'You change a field of an object in state, and pass the same object to its setter. React shows the change.', answer: false, because: 'For React it is the same object, so nothing is new. Pass a copy that has the change in it.' },
  ],

  challenge: {
    title: 'Repair the snack basket', kind: 'fix', objective: 2,
    brief: 'The cinema sells snacks now. `Basket` starts with a list from the page, and has buttons to take more or less. You click, and nothing happens. Behind the scenes it is worse: the list that belongs to the page is changed as well.',
    instructions: [
      'The buttons “One more” and “One less” change the number of that snack on the page.',
      '“Two more” adds two.',
      'The number never goes below zero.',
      'The other snacks stay on the page, with the numbers they had.',
      'The list in `start` belongs to the page. It is never changed.',
    ],
    hints: [
      'Why does nothing happen? Look at what `setSnacks` receives, and compare it with what was there before.',
      '`map` makes a new list. For the snack that changes, return a new object. For the others, return the object you were given.',
      'If “Two more” adds only one, both calls started from the same list. Pass a function to `setSnacks`, so that the second call gets the result of the first.',
      'Inside `map`, return `{ ...snack, count: Math.max(0, snack.count + by) }` when the name is the right one, and `snack` when it is not.',
    ],
    starter: ['challenge/starter/basket.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/basket.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The old version changed a snack **inside** the list and gave React the same list. Now every change makes a new list, with one new object in it.' },
      { type: 'prose', text: 'Copying only the list is not enough. `[...snacks]` is a new list with **the same objects**. The page would look right, and the list that belongs to the page would still be changed.' },
      { type: 'code', sample: 'challenge/solution/basket.tsx', marks: [8, 9] },
    ],
  },

  references: [
    { title: 'React: State, a component’s memory', url: 'https://react.dev/learn/state-a-components-memory' },
    { title: 'React: State as a snapshot', url: 'https://react.dev/learn/state-as-a-snapshot' },
    { title: 'React: Updating arrays in state', url: 'https://react.dev/learn/updating-arrays-in-state' },
    { title: 'React: useState', url: 'https://react.dev/reference/react/useState' },
  ],
}
