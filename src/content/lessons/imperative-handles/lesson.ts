import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'imperative-handles',
  cast: { frame: ['LockerPage'], square: ['CodeField'], circle: ['handle'], ring: ['field'], bar: ['<input>'] },

  recap: {
    idea: 'With `useImperativeHandle`, a component fills its ref with an object of its own. The page gets a few methods for what has to happen now, and never the elements or the state behind them.',
    sample: 'recap.tsx',
    use: ['Something must happen once, now: clear and focus, scroll to a row, play', 'The page needs more than one element can do, or less than an element allows'],
    avoid: ['A prop can say it: open, disabled, an error', 'The page only needs one element. Hand its ref on'],
    remember: [
      'List every value that the methods read, or they keep the first ones.',
      'Call the handle in handlers and effects, never while rendering.',
      'It is `null` before the component appears and after it leaves.',
      'State set in a method is there after the next render.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building the screen of a station’s luggage lockers. Visitors type a code of four digits, and each digit has a box of its own. `CodeField` keeps the digits and moves on from box to box. When the fourth is in, it tells the page the code.' },
    { type: 'prose', text: 'After a wrong code, the boxes should be empty again, with the cursor in the first. Only the page knows that the code was wrong. Only `CodeField` can reach the digits.' },
    { type: 'evolution', steps: [
      { label: '1. No way in', note: 'The page says “Wrong code. Try again.” **The four boxes stay full**, and the cursor stays in the last. The visitor has to empty them one after another.', sample: 'code-1.tsx', marks: [33, 36] },
      { label: '2. The element', note: 'The page asks for the `<fieldset>`, searches it for boxes, and empties them. The cursor is in the first box, but **all four digits are still there**. They are state of `CodeField`, and React writes them back when it renders. The page now also depends on how the field is built.', sample: 'code-2.tsx', marks: [40, 42] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**There is no one element to hand out.** Starting again concerns four boxes and a state.',
      '**An element allows everything.** Whoever has it can change what React and the component look after.',
      '**It is not a value.** “Start again” is something that happens, perhaps five times in a row. A prop says how things are.',
    ] },
    { type: 'prose', text: 'The page needs a way to say “start again”, and `CodeField` should decide what that means.' },
  ],

  concept: [
    { type: 'prose', text: 'A ref on an element holds the element. With `useImperativeHandle`, a component puts an object of its own there: a `handle`, with the methods that others may call.' },
    { type: 'prose', text: 'It takes three things: the `ref` that came as a prop, a function that makes the object, and a list of dependencies. React calls the function when it fills refs, before the effects of the page run.' },
    { type: 'heading', text: 'Keep it up to date' },
    { type: 'prose', text: 'The methods remember the values of the render that made them, like any function in a component. The list says when to make new ones.' },
    { type: 'table', head: ['The list', 'A new handle', 'The methods see'], rows: [
      ['`[digits]`', 'When `digits` changes', 'The digits on the page'],
      ['`[]`', 'Never', 'The first digits, for ever'],
      ['No list', 'At every render', 'What the page shows, with needless work'],
    ] },
    { type: 'prose', text: 'So `[]` is right only for methods that read no props and no state. Setters and refs may be used: they stay the same. The lint rule for the lists of effects checks this list too.' },
    { type: 'callout', title: 'State is still state', text: 'A method that sets state does not change the values that the handle knows. If the page calls `clear()` and then `focus()` in the same click, `focus()` still sees the old digits. So `clear()` does both itself.' },
    { type: 'heading', text: 'A handle, or something simpler?' },
    { type: 'prose', text: 'Ask whether the page wants to say how something **is**, or that something should **happen**. Whether a panel is open, a field is disabled or a code was wrong can be said at any time, and stays true. Those are props. “Go there” and “start again” happen at one moment. Those are methods.' },
    { type: 'table', head: ['The page wants', 'Use'], rows: [
      ['To open, close, disable or mark something', 'A prop'],
      ['To read or set the value all the time', '`value` and `onChange`, with the state in the page'],
      ['To focus, measure or scroll to one element', 'A `ref` handed on to that element'],
      ['To start a part afresh, wherever the focus is', 'A new `key`'],
      ['Several elements, or state and an element together', 'A `handle`'],
    ] },
    { type: 'prose', text: 'And ask whether the part has to be built this way. One `<input>` for the whole code could be pasted into, and would need no `handle`: its ref would do. The four boxes are what the station wanted.' },
    { type: 'heading', text: 'Keep it small' },
    { type: 'list', items: [
      '**Name what the page wants**, such as `clear`, and not what happens inside, such as `setDigits`.',
      '**Leave out what nobody calls.** Each method is a promise that you have to keep.',
      '**Hand out no element.** Then you can build the field differently, and no page breaks.',
    ] },
    { type: 'heading', text: 'When it can be called' },
    { type: 'prose', text: 'In handlers and effects. While the page renders, the `handle` is `null` or that of the last render, and React does not run the page again when it changes. When the component leaves, `field` is `null` again, which is why every call has a `?.`.' },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**The JSX no longer tells everything.** To know what `CodeField` does, you also have to look for calls.',
      '**The page has to remember to call.** A prop is always in force. A call can be forgotten.',
    ] },
    { type: 'callout', title: 'Pattern or API?', text: '`useImperativeHandle` is a **React API**, since React 16.8. In code from before React 19, it stands inside `forwardRef`, because a function component could not take a `ref` any other way. The ref of a class component is the instance, so there every method can be called.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Refs** explains the box that the handle goes into.',
      '**Refs as Props** hands the element itself on, through several components.',
      '**Controlled and Uncontrolled Components** decides who keeps a value.',
      '**Keys and Identity** explains what a new `key` does.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'One method', sample: 'recap.tsx',
      notes: [
        { lines: [5, 5], text: '`ref` is a prop like any other. Its type says what the page will get.' },
        { lines: [9, 14], text: 'The object goes into the ref. `clear` changes the state and the focus together, which no single element could do.' },
        { lines: [14, 14], text: 'An empty list is right here: `clear` reads no props and no state.' },
      ],
    },
    {
      stage: 'improved', title: 'A handle that follows the state', sample: 'code-field.tsx',
      notes: [
        { lines: [6, 6], text: 'The type is exported, so that pages can name it. It is all they know about the inside.' },
        { lines: [15, 15], text: 'The boxes are found inside `group`, so two code fields on one page do not mix. The `handle` itself does not contain them.' },
        { lines: [21, 23], text: '`focus` goes to the first empty box, so it reads `digits`.' },
        { lines: [25, 25], text: 'That is why `digits` is in the list. With `[]`, `focus` would always go to the first box.' },
      ],
    },
    {
      stage: 'recommended', title: 'The page that calls it', sample: 'locker-page.tsx',
      notes: [
        { lines: [6, 6], text: 'The ref will hold a `CodeHandle`, and not an element.' },
        { lines: [11, 14], text: 'Another locker was chosen. The page says “go there”, and `CodeField` knows where that is.' },
        { lines: [18, 19], text: 'What **is** goes into state: the message. What should **happen** is a call.' },
        { lines: [22, 22], text: 'Once the locker is open, `CodeField` is gone and `field.current` is `null`.' },
      ],
    },
    {
      stage: 'typescript', title: 'Less than an element', sample: 'film.tsx',
      notes: [
        { lines: [4, 4], text: '`Pick` takes the types of two methods from the video element. The page cannot reach the volume or the source.' },
        { lines: [10, 13], text: 'Each method asks for the element when it is called. The page never holds it.' },
        { lines: [19, 19], text: '`ComponentRef` finds out what the ref of a component holds. Use it when a component does not export the type.' },
      ],
    },
    {
      stage: 'real-world', title: 'Scroll to one of many', sample: 'locker-wall.tsx',
      notes: [
        { lines: [3, 3], text: 'The method takes a number, and answers whether there is such a locker.' },
        { lines: [7, 7], text: 'The wall keeps its elements in a map. Lists that render only the visible rows offer the same kind of method.' },
        { lines: [20, 23], text: 'A ref callback puts each element into the map, and takes it out when it leaves.' },
        { lines: [37, 38], text: 'The answer is there at once, because the method is an ordinary call. The page turns it into a message.' },
      ],
    },
  ],

  playground: {
    files: ['locker-page.tsx', 'code-field.tsx', 'lockers.ts'], entry: 'locker-page.tsx', component: 'LockerPage',
    tryThis: [
      'Type 40, and choose Locker 14. Where is the cursor? Then empty the list of dependencies, and try it again.',
      'Locker 12 opens with 4071. Take the line with `focus()` out of `clear`, and type a wrong code. What do you miss?',
      'Log `field.current` in `choose`. What does the page get?',
    ],
  },

  applications: [
    { title: 'Forms and codes', why: 'After a failed attempt, a field of several parts starts again, or the focus goes to the part that needs attention.', sample: 'code-field.tsx' },
    { title: 'Long lists', why: 'A list knows where its rows are. The page only says which one to show, and learns whether it exists.', sample: 'locker-wall.tsx' },
    { title: 'Film and sound', why: 'Play and pause happen at a moment. The browser can refuse to play, so the page asks, and does not assume.', sample: 'film.tsx' },
    { title: 'Maps, editors and charts', why: 'Such a library gives you an object with a hundred methods. A handle offers the three that your app uses, and you can change the library later.' },
    { title: 'Animations on request', why: 'Shaking a field after a wrong code is something that happens. A method can start it as often as needed.' },
  ],

  mistakes: [
    { title: 'A handle for what a prop can say', kind: 'overengineering', wrong: 'mistake-prop-wrong.tsx', right: 'mistake-prop-right.tsx', why: 'Open the prices, and close them with Close in the panel. The button still says “Hide prices”, and the next click does nothing. Panel and page each remember whether it is open, and they no longer agree. Open or closed is a state: keep it once, in the page, and hand it down.' },
    { title: 'An empty list for a method that reads state', kind: 'implementation', wrong: 'mistake-list-wrong.tsx', right: 'mistake-list-right.tsx', why: 'Ask for three days, press Extend, and you get one. The handle was made in the first render, when `days` was 1, and nobody made a new one. List everything that the methods read. The lint rule for hooks reports what is missing.' },
    { title: 'A prop for something that happens', kind: 'assumption', wrong: 'mistake-signal-wrong.tsx', right: 'mistake-signal-right.tsx', why: 'The first wrong PIN is cleared. The second stays: `wrong` was `true` and is `true` again, so the effect has no reason to run. A counter would repair it, and would be a call in disguise. The page knows the moment, so let it call `clear()` there.' },
    { title: 'A new key while somebody is typing', kind: 'accessibility', wrong: 'mistake-key-wrong.tsx', right: 'mistake-key-right.tsx', why: 'The boxes are empty, but the next digit goes nowhere. A new `key` makes a new field, and the box that had the focus is gone with the old one. With a keyboard you start at the top of the page. `clear()` keeps the field, and moves the focus on purpose.' },
  ],

  assessment: [
    { id: 'list', kind: 'predict', objective: 1, prompt: 'Somebody clicks the first button twice, and then Pay. What is logged?', sample: 'question-list.tsx', options: [
      { text: '0', correct: true, because: 'The list is empty, so there is only the handle of the first render, and it knows only 0 bags.' },
      { text: '2', correct: false, because: 'For that, `bags` would have to be in the list.' },
      { text: '1', correct: false, because: 'The handle does not lag one render behind. It never changes at all.' },
      { text: '`undefined`', correct: false, because: 'The handle is there, and its method answers. The answer is only old.' },
    ] },
    { id: 'which', kind: 'identify', objective: 2, prompt: 'For which of these would you offer a method in a handle?', options: [
      { text: 'A chat list that should jump to a certain message', correct: true, because: 'It happens at a moment, and only the list knows where the message is.' },
      { text: 'A dialog that should be open', correct: false, because: 'Open or closed is a state. A prop says it, and the page always knows.' },
      { text: 'A field that should show an error', correct: false, because: 'The error stays until it is corrected. Hand it down as a prop.' },
      { text: 'A button that should be disabled while a form is sent', correct: false, because: 'It is disabled for as long as something is true. That is a prop.' },
    ] },
    { id: 'spot', kind: 'spot-bug', objective: 1, prompt: 'With 30 kilos, the page still says that a small locker will do. Which line is to blame?', sample: 'question-spot.tsx', line: 16, because: 'It reads the handle while rendering. In the first render there is none yet, and later React does not run `LockerSize` when the bags change. What the page shows belongs in its own state: keep `bags` there.' },
    { id: 'element', kind: 'boolean', objective: 0, prompt: 'A page that has the handle of `CodeField` can also change the style of its boxes through it.', answer: false, because: 'The page gets only the object that the component made: two methods, and no element.' },
    { id: 'both', kind: 'predict', objective: 1, prompt: 'Somebody has typed 1 and 2, and clicks Start again. `clear` goes to the first box, and `focus` to the first empty one. What is logged?', sample: 'question-both.tsx', options: [
      { text: '`Digit 1`, then `Digit 3`', correct: true, because: '`clear` has set the state, but nothing has rendered yet. `focus` still sees 1 and 2, and goes to the third box.' },
      { text: '`Digit 1`, then `Digit 1`', correct: false, because: 'That would be so after the next render. Within one click, the handle is still the old one.' },
      { text: '`Digit 3`, then `Digit 3`', correct: false, because: '`clear` moves the focus at once, to the first box. Only state waits for a render.' },
      { text: '`null`, then `null`', correct: false, because: 'The focus moves as soon as a method asks for it, and both boxes have a label.' },
    ] },
    { id: 'small', kind: 'scenario', objective: 0, prompt: 'Your map component wraps a large library. Pages need to fly to a place. What do you put into the handle?', options: [
      { text: '`flyTo`, a method of your own that calls the library', correct: true, because: 'Pages can do what they need, and you can still change the library.' },
      { text: 'The library’s map object', correct: false, because: 'Then every page can use all of it, and changing the library would break them.' },
      { text: 'The element of the map', correct: false, because: 'The library draws inside it by itself. An element has no way to fly anywhere.' },
      { text: 'The setter of the state that keeps the place', correct: false, because: 'It ties the pages to how the map is built. Name what they want.' },
    ] },
    { id: 'one', kind: 'scenario', objective: 2, prompt: 'A page wants to focus the search field in its header. `SearchField` contains one `<input>`. What do you do?', options: [
      { text: '`SearchField` hands its `ref` to the `<input>`', correct: true, because: 'One element, and something that every element can do. A handle would only repeat it.' },
      { text: '`SearchField` makes a handle with `focus`', correct: false, because: 'It works, and is worth it only if the page must not reach the rest of the element.' },
      { text: 'The page passes `focused={true}`', correct: false, because: 'The focus moves on when somebody presses Tab, and the prop would still say `true`.' },
      { text: 'The page looks for the field with `document.querySelector`', correct: false, because: 'It finds the first field on the page, which may be another one.' },
    ] },
    { id: 'gone', kind: 'single', objective: 1, prompt: 'The locker opens, and the page no longer renders `CodeField`. What is in `field.current`?', options: [
      { text: '`null`', correct: true, because: 'React empties the ref when the component leaves, as it does for an element.' },
      { text: 'The last handle, whose methods do nothing', correct: false, because: 'React takes it out. Whoever kept a copy could still call it.' },
      { text: 'The last handle, whose methods throw', correct: false, because: 'React changes nothing in the object. It only takes it out of the ref.' },
      { text: 'An empty object', correct: false, because: 'React puts in what the component made, and afterwards `null`.' },
    ] },
  ],

  challenge: {
    title: 'A code field that can start again', kind: 'fix', objective: 0,
    brief: 'The code field of the lockers has a handle, but the page is not happy with it. After a wrong code, the visitor types on in the last box. Choosing another locker sends the cursor to the first box, even when two digits are in, and on a page with two code fields it lands in the wrong one. And one page has begun to change the boxes by itself, through the handle.',
    instructions: [
      '`clear()` empties every box and puts the focus into the first.',
      '`focus()` goes to the first empty box, however many digits are in.',
      'The handle has `clear` and `focus`, and nothing else.',
      'With two code fields on one page, each handle reaches only its own.',
      '`onComplete` still gets the code when the fourth digit is in, also after `clear()`.',
    ],
    hints: [
      'Three of the faults are in the object that the handle is made of, and one is in the line after it.',
      '`focus` reads `digits`. When does React make a new handle, and which digits does the old one know?',
      'Put `digits` into the list of dependencies. In `clear`, focus the first `<input>` of `group.current` after setting the state.',
      'Look for the boxes in `group.current` and not in `document`. Then remove `group` from the object: the methods can use it without handing it out.',
    ],
    starter: ['challenge/starter/code-field.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/code-field.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'A handle is a small promise to the page: these methods, and they mean what they say now. The list keeps them up to date, and leaving out the element keeps the promise small.' },
      { type: 'code', sample: 'challenge/solution/code-field.tsx', marks: [14, 25] },
      { type: 'prose', text: '`clear` moves the focus itself. If the page had to call `clear()` and then `focus()`, the second would still see the old digits, because the new ones come with the next render.' },
    ],
  },

  references: [
    { title: 'React: useImperativeHandle', url: 'https://react.dev/reference/react/useImperativeHandle' },
    { title: 'React: Manipulating the DOM with refs', url: 'https://react.dev/learn/manipulating-the-dom-with-refs' },
    { title: 'React: useRef', url: 'https://react.dev/reference/react/useRef' },
  ],
}
