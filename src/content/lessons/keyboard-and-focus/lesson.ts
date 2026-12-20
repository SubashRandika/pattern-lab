import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'keyboard-and-focus',
  cast: { frame: ['Board'], square: ['Toolbar'], ring: ['active'], circle: ['CardDialog'], triangle: ['Card'] },

  recap: {
    idea: 'Decide where the focus goes whenever the page changes. Make each group of controls one stop of the Tab key, open dialogs with `showModal`, and give the focus to what the person just made, or to what comes next when something goes.',
    sample: 'recap.tsx',
    use: ['Toolbars, tabs and grids: one stop, and the arrows inside', 'Dialogs: the browser’s `<dialog>`', 'Lists where items are added and deleted'],
    avoid: ['A `tabIndex` above 0', 'An outline taken away with nothing in its place', '`autoFocus` in a part that appears by itself'],
    remember: [
      'One control of a group has `tabIndex={0}`, the others -1. The arrows move the 0.',
      '`showModal` takes the focus, and closing gives it back.',
      'Before something goes, move the focus to what comes next.',
      'Make ids with `useId`, never by hand.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A team of five tracks its work on a kanban board: three columns, To do, Doing and Done, and a toolbar with Add a card, Only mine and Hide Done. Two of them use the keyboard all day, and one of those uses a screen reader.' },
    { type: 'evolution', steps: [
      { label: '1. Every tool a stop', note: 'Each tool is a stop of the Tab key, and so is every Delete button. “Add a card” opens a box at the end of the page, but **the focus stays on the button**: the Title field is seven presses of Tab away. Escape does nothing, and **deleting a card throws the focus to the top of the page**.', sample: 'board-1.tsx', marks: [22, 24] },
      { label: '2. A box that takes the focus', note: 'Now the box takes the focus with `autoFocus`, and Escape closes it. But **Tab walks out of the box** into the board behind it, and **when the box closes, the focus falls to the top of the page**.', sample: 'board-2.tsx', marks: [38, 40] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**One focus.** Only one element has it, and nobody can see where it went unless the page shows it.',
      '**Things come and go.** A dialog, a new card, a deleted card: each time, something must decide where the focus goes next, or the browser decides for you.',
      '**Groups.** A toolbar of ten tools should not cost ten presses of Tab.',
      '**Names.** A screen reader reads a control with its label and its description, and every card needs its own.',
    ] },
    { type: 'prose', text: 'Where should the focus go when the page changes, and how does the keyboard get through the page quickly?' },
  ],

  concept: [
    { type: 'prose', text: 'The focus is where the next key goes. A page that works with the keyboard **decides where the focus goes** whenever it changes, makes **each group one stop** of the Tab key, and lets everyone **see** where the focus is.' },
    { type: 'heading', text: 'One stop for a group' },
    { type: 'prose', text: 'In `Toolbar`, one tool has `tabIndex={0}` and the others `tabIndex={-1}`, which the Tab key skips and code can still focus. The arrows give the 0 to the next tool and focus it, and Home and End go to the ends. `active` remembers where the person was, so Tab out and back lands there. This is a **roving** `tabIndex`; the tabs of Compound Components work the same way.' },
    { type: 'code', sample: 'toolbar.tsx', marks: [10, 18] },
    { type: 'prose', text: '`role="toolbar"` tells a screen reader that the arrows move inside it. Keep `tabIndex` at 0 or -1: a value above 0 puts the element before the whole page.' },
    { type: 'heading', text: 'A dialog that holds the focus' },
    { type: 'prose', text: 'Use the browser’s `<dialog>`, and open it with `showModal`. The browser puts the focus on the first control inside, keeps the page behind out of reach of the mouse, the keyboard and screen readers, closes the dialog on Escape, and gives the focus back to the element that had it. A `div` that looks like a dialog does none of this. Put the field where the person starts first: a close button before it would take the focus instead.' },
    { type: 'code', sample: 'card-dialog.tsx', marks: [9, 16] },
    { type: 'prose', text: '`CardDialog` closes first, which gives the focus back to “Add a card”, and then tells the board, which gives it to the new card.' },
    { type: 'heading', text: 'Where the focus goes next' },
    { type: 'table', head: ['The page changes', 'The focus goes to'], rows: [
      ['A dialog opens', 'Its first control, by `showModal`'],
      ['The dialog closes', 'The button that opened it, by the browser'],
      ['A card is added', 'The new card'],
      ['A card is deleted', 'The next card, the one before when it was the last, or the column’s heading'],
    ] },
    { type: 'prose', text: 'A `Card` and a heading have `tabIndex={-1}`, so code can focus them while the Tab key passes them by. The new card is not on the page until React renders it: `flushSync` renders it at once, as Refs shows. The next card is already on the page, so the board focuses it **before** the deleted one goes.' },
    { type: 'code', sample: 'board.tsx', marks: [24, 31] },
    { type: 'heading', text: 'Focus you can see' },
    { type: 'prose', text: 'The browser draws an outline around the element that has the focus. Never take it away with `outline: none` alone. To give it your own look, style `:focus-visible`, which the browser matches when the focus came from the keyboard, and not when a button was clicked.' },
    { type: 'heading', text: 'Names that belong together' },
    { type: 'prose', text: 'A label or a description is joined to its control by an id. Make the ids with `useId`: each `Card` then has ids of its own, and its Delete button is described by its own title, however many cards there are.' },
    { type: 'code', sample: 'card.tsx', marks: [6, 10] },
    { type: 'callout', title: 'Pattern or API?', text: 'Keyboard and focus is an **engineering practice**: a way of working with the browser’s focus, `<dialog>` and `inert`, and with React’s `useId`, refs and `flushSync`. There is no library to learn.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['A toolbar that costs one press of Tab', 'Code for the arrows, Home and End'],
      ['A dialog that holds the focus and gives it back', 'A ref to open it, instead of state alone'],
      ['A focus that never falls to the top of the page', 'A decision, and a ref, for each change'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Events** covers key events, and closing a layer with Escape.',
      '**Refs** gives you the element, to call `focus()`.',
      '**Headless Components** builds a menu with the same keys, and no look of its own.',
      '**Form Validation** puts the focus on the first field to fix.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'One stop for the toolbar', sample: 'toolbar.tsx',
      notes: [
        { lines: [12, 13], text: 'The arrows go round, and Home and End go to the ends. Any other key is left alone.' },
        { lines: [16, 17], text: 'The tool gets the 0, and the focus.' },
        { lines: [25, 26], text: 'One tool has `tabIndex={0}`. A click or a focus from anywhere makes that tool the stop.' },
      ],
    },
    {
      stage: 'improved', title: 'The browser’s dialog', sample: 'card-dialog.tsx',
      notes: [
        { lines: [6, 7], text: '`useId` makes the ids of the heading and of the hint.' },
        { lines: [13, 14], text: 'Close first: the browser gives the focus back to “Add a card”. Then the board gives it to the new card.' },
        { lines: [19, 22], text: 'The dialog is named by its heading, and the Title field, its first control, takes the focus when it opens.' },
      ],
    },
    {
      stage: 'recommended', title: 'The board', sample: 'board.tsx',
      notes: [
        { lines: [18, 22], text: '`flushSync` puts the new card on the page at once, so its element is there to focus.' },
        { lines: [24, 31], text: 'Before the card goes, the focus moves to the next card shown, the one before, or the column’s heading.' },
        { lines: [36, 36], text: '`showModal` opens the dialog. The browser remembers that “Add a card” had the focus.' },
        { lines: [43, 43], text: 'A heading with `tabIndex={-1}` can take the focus when its column is empty.' },
      ],
    },
    {
      stage: 'typescript', title: 'A typed card', sample: 'card.tsx',
      notes: [
        { lines: [5, 5], text: 'In React 19, `ref` is a prop. `Ref<HTMLElement>` takes an object or a function, and the board passes a function.' },
        { lines: [8, 10], text: '`tabIndex={-1}` lets the board focus the card, which is named by its title. The Delete button is described by it.' },
      ],
    },
    {
      stage: 'real-world', title: 'A panel out of view', sample: 'side-panel.tsx',
      notes: [
        { lines: [8, 8], text: '`aria-expanded` says whether the panel is open.' },
        { lines: [9, 9], text: 'Slid out of view, the panel is still in the page. `inert` keeps everything inside out of reach of the focus, the mouse and screen readers. React writes `inert=""` for `true`, and nothing for `false`.' },
      ],
    },
  ],

  playground: {
    files: ['board.tsx', 'toolbar.tsx', 'card-dialog.tsx', 'card.tsx', 'tasks.ts'], entry: 'board.tsx', component: 'Board',
    tryThis: [
      'Press Tab once, then the arrows, Home and End. Press Tab again, then Shift+Tab. Where do you land?',
      'Open “Add a card” and press Escape. Where is the focus? Add a card, then delete one.',
      'In `board.tsx`, remove `target?.focus()` and delete a card. Where does the focus go now?',
    ],
  },

  applications: [
    { title: 'Editors', why: 'Bold, italic and link are one stop of the Tab key. The arrows move between them, and the next Tab goes on to the text.' },
    { title: 'Data grids', why: 'A grid of a thousand cells is one stop too. The arrows move between cells in two directions, with the same roving `tabIndex`.' },
    { title: 'Confirmation dialogs', why: '“Delete this project?” opens with `showModal`, with the safer button, Cancel, first. The browser gives the focus back when it closes.' },
    { title: 'Inboxes', why: 'When a message is archived, the focus moves to the next one, so the person can go on with the keyboard.' },
  ],

  mistakes: [
    { title: 'A tab index above 0', kind: 'accessibility', wrong: 'mistake-order-wrong.tsx', right: 'mistake-order-right.tsx', why: '`tabIndex={1}` puts “Add a card” before everything else, even the links above it, and the Tab key reaches the rest of the page only after it. The order no longer follows what people see. Leave `tabIndex` out, or at 0, and put the element where it belongs in the page.' },
    { title: 'Ids written by hand', kind: 'maintainability', wrong: 'mistake-ids-wrong.tsx', right: 'mistake-ids-right.tsx', why: 'Every card has the id `card-title`, and `aria-describedby` finds the first element with it. Every Delete button is described as “Write the release notes”. Make the id with `useId`, and each card has its own.' },
    { title: 'Focus taken without asking', kind: 'assumption', wrong: 'mistake-autofocus-wrong.tsx', right: 'mistake-autofocus-right.tsx', why: 'Each column focuses its Quick add field when it appears. On load, the focus lands in the last column. When the person shows Done again from the toolbar, the focus jumps from the button to Done’s field, and their next key goes somewhere they did not choose. Move the focus only when the person asked for something, such as a dialog.' },
  ],

  assessment: [
    { id: 'remembers', kind: 'predict', objective: 0, prompt: 'The person presses Tab into the toolbar, ArrowRight twice, Tab to leave it, then Shift+Tab. Where is the focus?', sample: 'toolbar.tsx', options: [
      { text: 'On “Hide Done”', correct: true, because: 'The arrows gave “Hide Done” the `tabIndex` of 0, so it is the toolbar’s one stop.' },
      { text: 'On “Add a card”', correct: false, because: 'That was the stop at first. The arrows moved it.' },
      { text: 'On “Only mine”', correct: false, because: 'The focus passed it on the way to “Hide Done”.' },
      { text: 'On the element before the toolbar', correct: false, because: 'The toolbar still has one stop, so Shift+Tab lands in it.' },
    ] },
    { id: 'inert', kind: 'boolean', objective: 1, prompt: 'An element inside a part with `inert` can still take the focus with the Tab key.', answer: false, because: '`inert` keeps everything inside out of reach of the focus, the mouse and screen readers, until it is taken away.' },
    { id: 'deleted', kind: 'single', objective: 1, prompt: 'The person deletes the card that has the focus. Where should the focus go?', options: [
      { text: 'To the next card, or to the column’s heading when none is left', correct: true, because: 'The person goes on from where they were, and the heading says where they are.' },
      { text: 'Nowhere: the browser will choose', correct: false, because: 'The browser sends it to the top of the page.' },
      { text: 'To “Add a card”', correct: false, because: 'The person was in the column, not in the toolbar.' },
      { text: 'To the first card of the board', correct: false, because: 'It may be in another column, far from where they were.' },
    ] },
    { id: 'forgets', kind: 'spot-bug', objective: 0, prompt: 'After the arrows, Tab out and Shift+Tab back always lands on “Add a card”, not on the tool the person was on. Which line causes it?', sample: 'question-bug.tsx', line: 14, because: 'Line 14 gives `tabIndex={0}` to the first tool, whatever `active` says. Write `index === active ? 0 : -1`.' },
    { id: 'div', kind: 'scenario', objective: 1, prompt: 'A dialog is a `div` that appears over the page. Keyboard users tab into the page behind it. What should you do?', options: [
      { text: 'Use the browser’s `<dialog>`, opened with `showModal`', correct: true, because: 'The browser takes the focus, keeps the page behind out of reach, closes on Escape and gives the focus back.' },
      { text: 'Give the dialog’s first field `tabIndex={1}`', correct: false, because: 'The focus can still leave the dialog, and the order of the whole page changes.' },
      { text: 'Give it `autoFocus`', correct: false, because: 'That puts the focus inside once. Tab still walks out.' },
      { text: 'Hide the page behind with `display: none`', correct: false, because: 'The person loses what they were working on.' },
    ] },
    { id: 'useid', kind: 'identify', objective: 2, prompt: 'Which of these needs an id from `useId`?', options: [
      { text: 'The title that describes each card’s Delete button', correct: true, because: 'There are many cards, and each needs an id of its own.' },
      { text: 'The `key` of each card in the list', correct: false, because: 'A key comes from the data. `useId` is not for keys.' },
      { text: 'The id of a new card in the state', correct: false, because: 'Data needs ids of its own, which survive a reload.' },
      { text: 'A label with the control inside it', correct: false, because: 'A label around its control needs no id at all.' },
    ] },
    { id: 'visible', kind: 'single', objective: 2, prompt: 'The designer does not like the outline on a clicked button. What should you do?', options: [
      { text: 'Style `:focus-visible`, which the browser matches when the focus came from the keyboard', correct: true, because: 'The keyboard still shows where it is, and a click on a button shows no outline.' },
      { text: '`outline: none` on every button', correct: false, because: 'Keyboard users can no longer see where the focus is.' },
      { text: 'Take the focus away after each click', correct: false, because: 'The next key then goes to the top of the page.' },
      { text: 'Give the buttons `tabIndex={-1}`', correct: false, because: 'The Tab key then skips them.' },
    ] },
  ],

  challenge: {
    title: 'A board for the keyboard', kind: 'fix', objective: 0,
    brief: 'Every tool of the board is a stop of the Tab key. “Add a card” opens a box at the end of the page and leaves the focus on the button. Escape does nothing, a new card and a deleted card both drop the focus to the top of the page, and every Delete button is described by the first card’s title. Make it work with the keyboard.',
    instructions: [
      'Put the tools in an element with `role="toolbar"` and `aria-label="Board"`. Make it one stop of the Tab key, with the arrows, Home and End inside.',
      '“Add a card” opens a dialog, with the focus in its Title field.',
      'Escape and Cancel close it, and give the focus back to “Add a card”.',
      'A new card takes the focus.',
      'Deleting a card moves the focus to the next card of its column, to the one before when it was the last, and to the column’s heading when none is left.',
      'Name the dialog by its heading, describe the Title field by its hint, and each Delete button by its card’s title, with ids from `useId`.',
      'Keep `Board({ start })`, the labels and the texts.',
    ],
    hints: [
      'Keep the index of the toolbar’s stop in state. Give that tool `tabIndex={0}` and the others -1, and on an arrow, change the index and focus the tool.',
      'Render a `<dialog>` and open it with `showModal()` through a ref. The browser handles the focus, Escape and the way back. Cancel calls `close()`.',
      'Give each card `tabIndex={-1}` and keep its element in a `Map` by id. Render a new card with `flushSync`, then focus it.',
      'To delete, find the next card among those shown in the column, focus it, then remove the card.',
    ],
    starter: ['challenge/starter/board.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/board.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The toolbar has one stop that the arrows move. The dialog is the browser’s, so it takes the focus and gives it back by itself.' },
      { type: 'code', sample: 'challenge/solution/board.tsx', marks: [46, 59] },
      { type: 'prose', text: 'When a card comes or goes, the board decides where the focus goes: to the new card once it is rendered, or to the next card before the deleted one goes.' },
      { type: 'code', sample: 'challenge/solution/board.tsx', marks: [81, 94] },
    ],
  },

  references: [
    { title: 'React: useId', url: 'https://react.dev/reference/react/useId' },
    { title: 'React: Manipulating the DOM with refs', url: 'https://react.dev/learn/manipulating-the-dom-with-refs' },
    { title: 'MDN: The dialog element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog' },
    { title: 'MDN: inert', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert' },
    { title: 'W3C: Developing a keyboard interface', url: 'https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/' },
  ],
}
