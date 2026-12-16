import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'composition-over-configuration',
  cast: { frame: ['App'], square: ['Dialog'], circle: ['DeleteDialog'], triangle: ['RenameDialog'], bar: ['Actions'], ring: ['typed'] },

  recap: {
    idea: '`Dialog` holds only what every dialog shares. Each kind is a component of its own, built from `Dialog`, instead of a switch inside it.',
    sample: 'recap.tsx',
    use: ['One component has props that only matter for some of its kinds', 'Each new kind means another prop, and another condition inside'],
    avoid: ['The kinds differ only in a small, fixed choice, such as a colour or a size. Use a prop', 'There is only one kind so far'],
    remember: [
      'Choose the component, not a switch: `<DeleteDialog />`.',
      'State that one kind needs belongs in that kind.',
      'Build each kind from the general part, not from another kind.',
      'A component that wraps another should pass on the props it does not use.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You look after the `Dialog` of a tool for managing projects. It asks one question and has two buttons. Every team uses it, and every team soon needs something a little different.' },
    { type: 'evolution', steps: [
      { label: '1. One question', note: 'A title, a text and two buttons. Five props, and every dialog needs all five.', sample: 'dialog-1.tsx', marks: [1, 1] },
      { label: '2. Deleting', note: 'Before a project is deleted, the user must type its name. `typeToConfirm` arrives. It brings **state and a rule**, which every other dialog now carries too.', sample: 'dialog-2.tsx', marks: [11, 13] },
      { label: '3. Renaming, and news', note: 'Renaming needs a text box, so `field` arrives, and it uses the same state. No dialog has both, after all. The news dialog needs no Cancel, so `hideCancel` arrives. `onConfirm` now sends a value, also for dialogs that have none.', sample: 'dialog-3.tsx', marks: [10, 18] },
      { label: '4. Both at once', note: 'Renaming a live project should ask for the old name **and** the new one. Both props exist, so a page sets both. Type “Website” in the first box, and **the second one fills up too**. Click Rename, and the project gets the name it already had.', sample: 'dialog-4.tsx', marks: [8, 9] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The switches multiply.** The four optional props of step 3 make 16 combinations. Only a few of them were ever tried.',
      '**Nothing says which props belong together.** The two boxes were never meant to meet. The types allow it, and nobody finds out until a user does.',
      '**Every kind lives in the same place.** To change how deleting works, you edit the code that asks for a new name.',
      '**Every page downloads every kind.** A page that only renames also gets the code for deleting, and for all that comes later.',
    ] },
    { type: 'prose', text: 'The props of this component do not describe a dialog. They describe **which dialog it should pretend to be**. What if each of those were a component?' },
  ],

  concept: [
    { type: 'prose', text: '**Configuration** means that one component can do everything, and its props switch things on and off. **Composition** means that you build what you need from smaller components. When the kinds of a component differ in what they contain and how they behave, composition is the better tool.' },
    { type: 'heading', text: 'The dialogs again' },
    { type: 'code', sample: 'dialogs.tsx', marks: [16, 35] },
    { type: 'prose', text: 'There is no switch left. A page that wants to delete something writes `<DeleteDialog name="Website" />`. It cannot ask for a combination that makes no sense, because no component offers one.' },
    { type: 'heading', text: 'How to get there' },
    { type: 'list', items: [
      '**Keep what all kinds share.** The element, its name and its heading stay in `Dialog`. The rest arrives as `children`.',
      '**Give each kind a component.** Its content, its state and its rules move there. `typed` now belongs to `DeleteDialog`, and no other kind has to know about it.',
      '**Make small parts of what repeats.** Both kinds have a row of buttons with Cancel, so `Actions` draws it. Wait until something really repeats.',
    ] },
    { type: 'callout', title: 'Pattern or API?', text: 'This is a **design pattern**, and it is older than React. Object-oriented programming knows it as “composition over inheritance”. React adds nothing to it except a short way of writing it down.' },
    { type: 'heading', text: 'What about inheritance?' },
    { type: 'prose', text: 'In some languages, a `DeleteDialog` would extend a `Dialog`, and get everything it has. React components do not do this. `DeleteDialog` **renders** a `Dialog`, and gives it what is special. It uses only what it asks for, so a change in one kind cannot surprise another.' },
    { type: 'heading', text: 'Two ways to extend a component' },
    { type: 'table', head: ['You want', 'Do this', 'Example'], rows: [
      ['The same component, with a choice already made', 'Wrap it, and pass on all other props', '`DangerButton` is a `Button` whose tone is fixed'],
      ['The same frame, with other content', 'Render it, and write the content between its tags', '`RenameDialog` is a `Dialog` with a text box'],
    ] },
    { type: 'heading', text: 'When a prop is right' },
    { type: 'prose', text: 'Configuration is not a mistake. A prop is the better choice when every value means something **for every kind**, and when it leaves the structure alone.' },
    { type: 'table', head: ['Use a prop', 'Use a component'], rows: [
      ['A size, a tone, a language', 'Other content, other buttons, other rules'],
      ['Every combination makes sense', 'Some combinations make no sense'],
      ['The component can use the value as it is', 'The component has to ask “which kind am I?”'],
    ] },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['A new kind without a change to the general part', 'One place that lists every kind'],
      ['State and rules next to the content they are about', 'A change to all kinds at once, unless it belongs in the general part'],
      ['No combinations that nobody meant', 'More components, and more names to learn'],
    ] },
    { type: 'heading', text: 'Related patterns' },
    { type: 'list', items: [
      '**Children Composition** shows the gap that makes this possible.',
      '**Compound Components** go further: the parts share state, and each page arranges them.',
      '**Structuring State** has the same idea for data: make what must not happen impossible to write.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'One prop for the kind', sample: 'kind-prop.tsx',
      notes: [
        { lines: [3, 6], text: 'Each kind lists its own props, so TypeScript refuses a mixture. That alone would have stopped the two boxes.' },
        { lines: [11, 19], text: 'But the component still asks which kind it is, three times. Every new kind changes each of these places.' },
        { lines: [9, 9], text: 'One state serves both kinds. It starts empty, although the present name would be a better start for renaming.' },
      ],
    },
    {
      stage: 'improved', title: 'A component for each kind', sample: 'dialogs.tsx',
      notes: [
        { lines: [3, 10], text: 'The general part. It has no optional props and no conditions.' },
        { lines: [17, 22], text: 'The state and the rule for deleting sit next to the text box they are about.' },
        { lines: [28, 28], text: 'Renaming has a state of its own, so it can start with the present name.' },
        { lines: [46, 47], text: 'The page decides which kind to show, and makes it only while it is open.' },
      ],
    },
    {
      stage: 'typescript', title: 'Extend a component by wrapping it', sample: 'danger-button.tsx',
      notes: [
        { lines: [3, 3], text: 'A `Button` takes everything that a `<button>` takes, and a tone.' },
        { lines: [10, 10], text: '`Omit` leaves the tone out, so a page that tries to set it gets an error.' },
        { lines: [11, 11], text: 'All other props are passed on. The fixed one comes last, because the last one wins.' },
      ],
    },
    {
      stage: 'recommended', title: 'Put what is hard in the general part', sample: 'modal.tsx',
      notes: [
        { lines: [7, 11], text: 'After `showModal`, the page behind the dialog cannot be clicked or reached with the keyboard. Every kind gets this without a change.' },
        { lines: [14, 14], text: 'The browser sends `cancel` when someone presses Escape. The heading gives the dialog its name.' },
      ],
    },
    {
      stage: 'real-world', title: 'The dialog that had no switch', sample: 'rename-live.tsx',
      notes: [
        { lines: [4, 6], text: 'This kind has two text boxes, so a small part saves writing one twice. It stays in this file until another kind needs it.' },
        { lines: [9, 10], text: 'Two values, two states. Typing in one box leaves the other alone.' },
        { lines: [13, 13], text: 'A link in the middle of the text. It took no prop, and nobody had to change `Dialog`.' },
      ],
    },
  ],

  playground: {
    files: ['dialogs.tsx'], entry: 'dialogs.tsx', component: 'App',
    tryThis: [
      'Write an `ArchiveDialog` from `Dialog` and `Actions`, and open it from `App`. Did you have to change either of them?',
      'Let `RenameDialog` refuse a name longer than 20 letters, and say why.',
      'Add a line below the heading of `Dialog`. How many kinds did you change?',
      'Write a dialog with one button and no Cancel. Which part do you leave out?',
    ],
  },

  applications: [
    { title: 'Dialogs', why: 'Nearly every product has a delete, a rename and a share dialog. They look alike and behave differently, which is exactly when a switch for each kind goes wrong.', sample: 'rename-live.tsx' },
    { title: 'Messages', why: 'A short message, an error with a second try, and a message with Undo share a box and a close button. The rest differs, and so does what a screen reader should do with them.' },
    { title: 'Tables', why: 'A table with `searchable`, `sortable` and `exportable` soon needs a prop for where each control goes. A search box, a table and an export button next to each other need none, and the page that has the rows can filter them.' },
    { title: 'Design systems', why: 'A shared `Button` offers tones and sizes as props, because any of them can go together. A button with a menu is another component, built from the same `Button`.', sample: 'danger-button.tsx' },
  ],

  mistakes: [
    { title: 'Losing props on the way', kind: 'implementation', wrong: 'mistake-lost-wrong.tsx', right: 'mistake-lost-right.tsx', why: 'Somebody who is not the owner can delete the project. The page passes `disabled`, and `DangerButton` drops it without a word. The types said that every prop of a button is welcome. Pass them all on, and add only what is special.' },
    { title: 'Building one kind on another', kind: 'maintainability', wrong: 'mistake-chain-wrong.tsx', right: 'mistake-chain-right.tsx', why: 'The archive dialog says “This cannot be undone”, which is not true. It was built on `DeleteDialog`, and nobody switched the warning off. Two kinds that look alike today will differ tomorrow. Build both from `Dialog`.' },
    { title: 'A dialog that remembers the last time', kind: 'assumption', wrong: 'mistake-open-wrong.tsx', right: 'mistake-open-right.tsx', why: 'Type the name, click Cancel and open the dialog again: Delete is ready at once. A component that returns `null` is still there, and keeps its state. Let the page make the dialog only while it is open, and `typed` starts empty each time.' },
    { title: 'A component for every colour', kind: 'overengineering', wrong: 'mistake-colours-wrong.tsx', right: 'mistake-colours-right.tsx', why: 'These three badges differ in one word. Add a second size, and there are six of them. A colour changes neither the content nor the behaviour, and it works with everything else. That is what a prop is for.' },
    { title: 'A name that each kind has to remember', kind: 'accessibility', wrong: 'mistake-name-wrong.tsx', right: 'mistake-name-right.tsx', why: 'This `Dialog` became so general that it forgot its own job. The heading is there, but nothing connects it to the dialog, so a screen reader cannot say which dialog has opened. What every kind needs is a required prop of the general part.' },
  ],

  assessment: [
    { id: 'sign', kind: 'single', objective: 0, prompt: 'Which sign tells you most clearly that a component has a switch too many?', options: [
      { text: 'Some of its props only mean something when another prop is set', correct: true, because: 'Then the props describe several components that happen to share a name.' },
      { text: 'It has more than five props', correct: false, because: 'An image can have ten props that all make sense together. The number alone says little.' },
      { text: 'Several pages use it', correct: false, because: 'That is what a shared component is for.' },
      { text: 'It passes a prop on to another component', correct: false, because: 'Passing a value on is ordinary. It does not create a kind.' },
    ] },
    { id: 'union', kind: 'single', objective: 0, prompt: 'A teammate replaces the switches of `Dialog` with one `kind` prop, and gives each kind its own list of props. Which problem is left?', options: [
      { text: 'Every new kind still changes the code of `Dialog`', correct: true, because: 'The types are better, and mixtures are impossible. But all kinds still live in one component that asks which one it is.' },
      { text: 'A page can still mix the props of two kinds', correct: false, because: 'TypeScript refuses that now.' },
      { text: 'A page can no longer choose the kind while the app runs', correct: false, because: 'A page can pass any value it has, as long as the other props match it.' },
      { text: 'React runs each kind at every render', correct: false, because: 'Only the branch for the given kind is used.' },
    ] },
    { id: 'spread', kind: 'predict', objective: 1, prompt: 'Which class does the button have?', sample: 'question-spread.tsx', options: [
      { text: '`normal`', correct: true, because: '`{...props}` comes after `tone="danger"`, and the last one wins. Put the fixed choice last, and leave it out of the type.' },
      { text: '`danger`', correct: false, because: 'That would need `tone="danger"` to come after `{...props}`.' },
      { text: '`danger normal`', correct: false, because: 'A prop has one value. A later one replaces an earlier one.' },
      { text: 'None. React stops, because the prop is given twice', correct: false, because: 'That is allowed. TypeScript does not complain here either.' },
    ] },
    { id: 'submit', kind: 'spot-bug', objective: 1, prompt: 'The page sets `disabled` while it saves, but the button can still be clicked. Which line loses it?', sample: 'question-submit.tsx', line: 10, because: '`SubmitButton` takes `children` and forgets the rest, so `disabled` never reaches `Button`. Pass on every prop, and add `type="submit"` after them.' },
    { id: 'news', kind: 'scenario', objective: 1, prompt: 'The team wants a “What’s new” dialog: a list, a picture and one button. `Dialog` draws the frame and the heading, and `Actions` draws a row that starts with Cancel. What do you do?', options: [
      { text: 'Write `NewsDialog` with `Dialog`, and give it a button of its own', correct: true, because: 'A kind uses the parts that fit. `Actions` does not, so it is left out, and nothing shared has to change.' },
      { text: 'Add `hideCancel` to `Actions`', correct: false, because: 'That is the first switch, on the part that was made to have none.' },
      { text: 'Write it with `RenameDialog`, and hide the text box', correct: false, because: 'It would be built on a kind it has nothing to do with, and change whenever renaming does.' },
      { text: 'Copy `Dialog`, and change the copy', correct: false, because: 'Then there are two frames to look after. A repair in one does not reach the other.' },
    ] },
    { id: 'size', kind: 'boolean', objective: 2, prompt: 'A `Badge` with a `size` of “small” or “large” should become two components.', answer: false, because: 'A size changes neither the content nor the behaviour, and it goes with every other prop. A prop is the simpler choice.' },
    { id: 'stay', kind: 'identify', objective: 2, prompt: 'One of these components should be split into kinds. Which one?', options: [
      { text: '`<Player video="…" isLive showChat onTip={…} podcastCover="…" />`', correct: true, because: 'A chat belongs to a live video, and a cover to a podcast. These are three players in one.' },
      { text: '`<Avatar name="Ada" size="large" shape="round" />`', correct: false, because: 'Every size goes with every shape. These are choices, not kinds.' },
      { text: '`<Price amount={12} currency="EUR" locale="de" />`', correct: false, because: 'A price always needs an amount and a currency, and the language only changes how they are written.' },
      { text: '`<Spinner label="Loading orders" tone="quiet" />`', correct: false, because: 'It is one thing with a name and a tone.' },
    ] },
    { id: 'inherit', kind: 'boolean', objective: 1, prompt: '`DeleteDialog` gets what it shares with every other dialog by rendering a `Dialog`.', answer: true, because: 'It does not extend a class, and it does not copy code. It puts a `Dialog` in what it returns, and fills it.' },
  ],

  challenge: {
    title: 'Take the switches out', kind: 'refactor', objective: 1,
    brief: 'A `Notice` tells the user what has just happened. It has learned about errors and about Undo, and the next kind is already waiting. Let `Notice` hold only what every notice shares, and build the two kinds from it.',
    instructions: [
      '`Notice` shows what the page writes between its tags, and a Close button that calls `onClose`. It has the role “status”. Remove the other switches.',
      '`ErrorNotice` is an alert with a “Try again” button. The button calls `onRetry`, and the notice stays.',
      '`UndoNotice` has an “Undo” button. It calls `onUndo`, and then `onClose`.',
      'Build both kinds from `Notice`, so that each has one Close button and one role.',
      'An `id` or any other prop of a `div`, given to any of the three, reaches the element.',
      'Change `App` to write each text between the tags. The checks use notices of their own, so look at this part yourself.',
    ],
    hints: [
      'Go through the props of `Notice` one by one. Which of them does every notice need? Everything else belongs to a kind.',
      'A kind renders `<Notice>` and writes its content and its own button between the tags. The button of `UndoNotice` does two things, so it needs a small function.',
      'With a status inside an alert, the same text has two roles that disagree: one waits, and the other interrupts. Let `Notice` take a role like any other prop: `<div role="status" {...rest}>` uses “status” unless it is given another.',
      'Type the props as `ComponentProps<\'div\'> & { onClose: () => void }`. Take out what you use, collect the others with `...rest`, and pass them on: `<Notice role="alert" {...rest}>`.',
    ],
    starter: ['challenge/starter/notice.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/notice.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: '`Notice` has no conditions left. It draws a box with the role “status”, whatever the page puts in it, and a Close button.' },
      { type: 'code', sample: 'challenge/solution/notice.tsx', marks: [5, 12] },
      { type: 'prose', text: 'Each kind says only what is special about it: another role and a second try, or an Undo that closes the notice afterwards. A fourth kind needs no change to any of these.' },
      { type: 'code', sample: 'challenge/solution/notice.tsx', marks: [14, 34] },
    ],
  },

  references: [
    { title: 'React: Passing props to a component', url: 'https://react.dev/learn/passing-props-to-a-component' },
    { title: 'React (older documentation): Composition vs Inheritance', url: 'https://legacy.reactjs.org/docs/composition-vs-inheritance.html' },
    { title: 'MDN: The dialog element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog' },
    { title: 'WAI-ARIA: Modal dialog pattern', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/' },
  ],
}
