import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'slot-pattern',
  cast: { frame: ['App'], square: ['Row'], circle: ['start'], triangle: ['end'], bar: ['details'], ring: ['open'] },

  recap: {
    idea: '`Row` has named places, such as `start` and `end`. The page says what goes into each, and `Row` decides where each is and what happens when one is empty.',
    sample: 'recap.tsx',
    use: ['Every page needs the same layout, with other things in it', 'The content goes to more than one place'],
    avoid: ['The component must read the value. Use a prop with a type', 'Pages want to arrange the parts themselves. Use `children`'],
    remember: [
      'A slot is a prop of the type `ReactNode`. React has no API for it.',
      'Draw the box only when the slot is filled. 0 counts, and `false` does not.',
      'For a slot with a default, `null` means “nothing”.',
      'A part runs only when the component puts it on the page.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building the app of a library. It shows books, members and loans, and each of them is a row in a list: something small at the start, a title, and something at the end. They should all line up, so you make one `Row`.' },
    { type: 'evolution', steps: [
      { label: '1. Only children', note: '`Row` takes whatever is put in it. But then **each page has to know the layout**, and wrap its parts in the right classes. The page for members forgot one, so its button sits next to the name instead of at the end.', sample: 'row-1.tsx', marks: [20, 20] },
      { label: '2. A prop for everything', note: 'Now the layout is safe inside `Row`. In return, `Row` knows about covers, photos, stock and due dates. The next page needs a price, and that is another prop and another condition.', sample: 'row-2.tsx', marks: [1, 1] },
      { label: '3. Marked children', note: '`Row` looks through its children for a `RowEnd`. Then somebody puts a `RowEnd` into a component of their own, as anyone would. `Row` sees only a `Stock`, and **the end of the row disappears without a word**.', sample: 'row-3.tsx', marks: [7, 11] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The layout belongs to `Row`, and the content to the page.** Each attempt gives one of them to the wrong side.',
      '**`children` is one place.** A row has two or three, and they are not next to each other.',
      '**More pages come.** Whatever a page has to remember, some page will forget.',
    ] },
    { type: 'prose', text: 'The page wants to say “this goes at the end”, without saying where the end is. What if the end had a name?' },
  ],

  concept: [
    { type: 'prose', text: 'A **slot** is a named place in a component that the page can fill. `children` is a slot too, the one without a name. When content goes to several places, give each place a prop: `start`, `end`, `details`.' },
    { type: 'heading', text: 'The row again' },
    { type: 'code', sample: 'row-slots.tsx', marks: [5, 13] },
    { type: 'prose', text: 'The classes are in one component, and no page ever sees them. `Row` knows nothing about books. A member’s button, a book’s stock and a date that is due are all just something at the `end`.' },
    { type: 'heading', text: 'How it works' },
    { type: 'list', items: [
      '**A prop can hold elements.** `end={<Stock left={3} />}` passes a description of a `Stock`, as `children` does.',
      '**The name decides the place.** The page can write the props in any order.',
      '**The component decides what an empty slot means.** It can leave the box out, show something of its own, or draw no button.',
      '**The component decides when.** A part that is not on the page has not run. This is how `details` waits until somebody opens it.',
    ] },
    { type: 'callout', title: 'Pattern or API?', text: 'React has no slots. They are a **component pattern**: ordinary props with good names. HTML has a `<slot>` element for web components, and Vue has one for its own. Some React libraries also export a component called `Slot`. That is something else: it gives its props to the one element inside it.' },
    { type: 'heading', text: 'What to put into a slot' },
    { type: 'table', head: ['The page gives', 'When', 'Example'], rows: [
      ['An element', 'The page knows everything the part needs. This is nearly always so', '`end={<Stock left={3} />}`'],
      ['A function', 'The part needs something that only `Row` knows, such as whether it is open', '`end={(open) => <Arrow up={open} />}`'],
      ['A component', '`Row` decides the props, and the page only says which component gets them', '`Link={NextLink}`'],
    ] },
    { type: 'prose', text: 'Begin with an element. It is the easiest to read, and the page can give the part any props it likes. **Render Props** explains the function.' },
    { type: 'heading', text: 'Slot or value?' },
    { type: 'prose', text: '`title` is a string and not a slot, on purpose. `Row` **reads** it, to name the button “Details of Dune”. Content in a slot can only be placed. When the component has to read, compare or format something, ask for the value.' },
    { type: 'heading', text: 'When to use it' },
    { type: 'table', head: ['A good fit', 'Something else is better'], rows: [
      ['The layout is fixed, and the content changes', 'One place is enough: use `children`'],
      ['There are two to four places', 'Pages want their own order, or more places: use `children`, or **Compound Components**'],
      ['Some places are often empty', 'The content is always of one kind: use a value, such as a price'],
    ] },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['One layout, in one component', 'A page cannot move a part somewhere else'],
      ['Types: a wrong name is an error', 'JSX in props, which is harder to read when it gets long'],
      ['Empty places, defaults and parts that wait', 'Control over what goes in: a slot takes anything'],
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Named places', sample: 'row-slots.tsx',
      notes: [
        { lines: [3, 3], text: 'Each slot is a `ReactNode`, so it takes text, an element, a list or nothing. Both are optional.' },
        { lines: [8, 10], text: 'One box for each place. This is the only code that knows the layout.' },
        { lines: [22, 22], text: 'A row without a start or an end still gets two empty boxes. With a gap or a border, people can see them.' },
      ],
    },
    {
      stage: 'improved', title: 'Leave out what is empty', sample: 'row-optional.tsx',
      notes: [
        { lines: [7, 9], text: 'No slot, no box. `isFilled` is one line: the slot is not `null` or `undefined`, and not `true` or `false`.' },
        { lines: [15, 15], text: '`isNew && …` gives `false` for most members, and that counts as empty. `loans` can be 0, and that counts as filled. With `end && …`, the 0 would lose its box.' },
      ],
    },
    {
      stage: 'recommended', title: 'A part that waits', sample: 'row.tsx',
      notes: [
        { lines: [14, 14], text: 'The button exists only when there is something to open. `title` is a string, so each button can say what it belongs to.' },
        { lines: [16, 16], text: 'The part is made by the page, but it does not run until `open` is true.' },
        { lines: [28, 33], text: 'The page writes the slots in any order. Their names say where they go.' },
      ],
    },
    {
      stage: 'typescript', title: 'A default, and a way to say “nothing”', sample: 'row-default.tsx',
      notes: [
        { lines: [6, 6], text: 'A comment on the type appears in the editor, where the next person needs it.' },
        { lines: [10, 10], text: 'The default of a parameter is used only for `undefined`, so for a slot that is left out.' },
        { lines: [19, 19], text: '`null` is not `undefined`. The default stays away, and `isFilled` leaves out the box.' },
      ],
    },
    {
      stage: 'real-world', title: 'Let the app bring its own part', sample: 'link-row.tsx',
      notes: [
        { lines: [4, 5], text: 'A shared library cannot know which router the app uses. It says what a link has to accept, and has a plain one ready.' },
        { lines: [7, 8], text: 'The slot takes a **component**, because the row decides the props: the address and the class. The capital letter lets JSX use it as one.' },
        { lines: [14, 15], text: 'One row uses the link of Next.js, and the other goes to another site with an ordinary one.' },
      ],
    },
  ],

  playground: {
    files: ['row.tsx', 'is-filled.ts'], entry: 'row.tsx', component: 'App',
    tryThis: [
      'Add a row for a member, with a photo at the `start` and a “Message” button at the `end`.',
      'Remove `details` from the row. What happens to the button?',
      'Add `console.log(\'Loans runs\')` to `Loans`. When does it appear?',
      'Change `{open && details}` to `<div hidden={!open}>{details}</div>`. When does `Loans` run now?',
    ],
  },

  applications: [
    { title: 'Rows in lists', why: 'Settings, messages, files and search results all have a start, a middle and an end. One row keeps them in line, and each list fills it with its own things.', sample: 'row.tsx' },
    { title: 'Layouts in Next.js', why: 'A folder named `@loans` beside a layout reaches it as a prop called `loans`. Next.js calls these folders slots, and `children` the slot that needs no folder. Each can load and fail on its own.', sample: 'layout.tsx' },
    { title: 'Form fields', why: 'A field has a label, an input, a hint and sometimes a unit at the end, such as “kg”. The field keeps the order and the spacing, and the form fills the places it needs.' },
    { title: 'Dialogs and panels', why: 'The title, the content and the buttons always sit in the same places. With a slot for the buttons, they stay at the bottom while the content scrolls.' },
  ],

  mistakes: [
    { title: 'A box for a part that is not there', kind: 'implementation', wrong: 'mistake-empty-wrong.tsx', right: 'mistake-empty-right.tsx', why: 'Most books have no notes, and their pages show an empty box beside the book. A screen reader offers “Notes” as a part of the page, with nothing in it. Draw the box only for a filled slot, and let the layout change with it.' },
    { title: 'Expecting a part to say that it is empty', kind: 'assumption', wrong: 'mistake-nothing-wrong.tsx', right: 'mistake-nothing-right.tsx', why: 'Ada has no fine, so `Fine` shows nothing. But the slot holds an element, and `Row` cannot look inside it: the element has not run yet. The empty box is drawn. The page knows the amount, so the page should decide whether there is a part.' },
    { title: 'Working before the slot opens', kind: 'performance', wrong: 'mistake-early-wrong.tsx', right: 'mistake-early-right.tsx', why: '`longestLoans(loans)` is a function call, so it sorts every loan whenever `Book` runs, also while the details are closed. As a component, it is only a description until `Row` places it.' },
    { title: 'Handing over the whole button', kind: 'accessibility', wrong: 'mistake-close-wrong.tsx', right: 'mistake-close-right.tsx', why: 'The slot takes anything, so one page put a `span` in it. The keyboard cannot reach it, and a screen reader does not know what it does. Let the component keep the button and its name, and offer a slot for the part that is a matter of taste: the icon.' },
    { title: 'A component where an element is enough', kind: 'maintainability', wrong: 'mistake-icon-wrong.tsx', right: 'mistake-icon-right.tsx', why: 'This `Row` takes the icon as a component, and then needs `iconProps` so that a page can set its size. Every slot would need a second prop like this. With an element, the page gives the props to the icon itself.' },
    { title: 'A slot for every gap', kind: 'overengineering', wrong: 'mistake-many-wrong.tsx', right: 'mistake-many-right.tsx', why: 'Above, before, after and below the title: these slots leave no decision to the `Header`. The page arranges everything anyway, only with more names. When pages own the order, take `children`.' },
  ],

  assessment: [
    { id: 'why', kind: 'single', objective: 0, prompt: 'What does a named slot give you that `children` alone does not?', options: [
      { text: 'The page can fill several places, without knowing where they are', correct: true, because: '`children` is one place. With names, the page says what goes where, and the component keeps the layout.' },
      { text: 'The component can read what the page put in', correct: false, because: 'A slot holds a description of elements, as `children` does. It can be placed, but not read as data.' },
      { text: 'The parts share state with each other', correct: false, because: 'Slots share nothing. **Compound Components** do that, with context.' },
      { text: 'The parts run faster', correct: false, because: 'They are the same elements. Only a part that is not placed saves work.' },
    ] },
    { id: 'order', kind: 'boolean', objective: 1, prompt: 'A page writes `end` before `start`. The row then shows them the other way round.', answer: false, because: 'They are props, and props have no order. The component decides where each one goes.' },
    { id: 'default', kind: 'predict', objective: 1, prompt: 'A page shows `<Settings />`, without a fine. Which rows end with “›”?', sample: 'question-default.tsx', options: [
      { text: '“Opening hours” and “Fines”', correct: true, because: '`fine` is `undefined`, which is the same as leaving the slot out. Only `null` keeps the default away.' },
      { text: 'Only “Opening hours”', correct: false, because: 'The fine is `undefined` here, and a default is used for that as well.' },
      { text: 'All three', correct: false, because: '`null` is a value. The default does not replace it, and React shows nothing for it.' },
      { text: 'None of them', correct: false, because: 'The first row has no `end` at all, so it gets the default.' },
    ] },
    { id: 'waits', kind: 'predict', objective: 1, prompt: 'The page opens. The user clicks Help to open the guide, and clicks again to close it. How often does “Guide runs” appear, in an app that is built for users?', sample: 'question-waits.tsx', options: [
      { text: 'Once', correct: true, because: 'It runs when the first click places it. Closing takes it off the page, and that does not run it.' },
      { text: 'Never', correct: false, because: 'The first click puts it on the page, and React has to run it for that.' },
      { text: 'Twice', correct: false, because: 'It does not run when the page opens, because it is not placed yet. It does not run when it closes either.' },
      { text: 'Three times', correct: false, because: '`Panel` runs three times, but `Guide` is part of what it returns only once.' },
    ] },
    { id: 'bar', kind: 'spot-bug', objective: 1, prompt: '`Hours` shows its title, and under it an empty grey bar. Which line draws the bar?', sample: 'question-footer.tsx', line: 11, because: 'The box of the footer is drawn whether there is a footer or not. Check the slot first, as the line for the icon does.' },
    { id: 'router', kind: 'scenario', objective: 2, prompt: 'A shared menu draws links. It sets their address and class itself. Each app has its own link component, for its own router. What should the menu take?', options: [
      { text: 'The link component, such as `Link={NextLink}`', correct: true, because: 'The menu decides the props, so it needs the component and not a finished element.' },
      { text: 'A finished link, such as `link={<NextLink href="/" />}`', correct: false, because: 'The menu has many links, with addresses of its own. One finished element does not help it.' },
      { text: 'The name of the router, such as `router="next"`', correct: false, because: 'Then the menu has to know every router, and contain code for each.' },
      { text: 'The address, and then change the page with `window.location`', correct: false, because: 'That loads the whole page again, and it is no longer a link that can be opened in a new tab.' },
    ] },
    { id: 'arrow', kind: 'scenario', objective: 2, prompt: 'A page wants its own arrow at the end of a `Row`, pointing up while the row is open. Only `Row` knows whether it is open. What fits best?', options: [
      { text: 'Let the slot also take a function: `end={(open) => <Arrow up={open} />}`', correct: true, because: 'The part needs something that only `Row` has. A function can receive it.' },
      { text: 'Pass `end={<Arrow />}`, and let `Arrow` find out by itself', correct: false, because: '`Arrow` has no way to ask the row around it.' },
      { text: 'Move `open` into every page', correct: false, because: 'Then each page looks after something that only concerns the row, just to draw an arrow.' },
      { text: 'Add `arrowUp` and `arrowDown` as slots', correct: false, because: 'It works for one arrow. The next page needs another pair of slots for its text.' },
    ] },
    { id: 'value', kind: 'identify', objective: 0, prompt: 'One of these props should be a value and not a slot. Which one?', options: [
      { text: 'The price in a table that adds up its rows', correct: true, because: 'The table has to calculate with it. It cannot read a number out of an element.' },
      { text: 'What appears at the top of a panel, next to its title', correct: false, because: 'The panel only places it, and pages want different things there.' },
      { text: 'The message for an empty list', correct: false, because: 'It can be a sentence, a picture or a button. The list does not need to understand it.' },
      { text: 'The buttons at the bottom of a dialog', correct: false, because: 'Each dialog has other buttons. This is a good slot.' },
    ] },
  ],

  challenge: {
    title: 'A panel with named places', kind: 'refactor', objective: 1,
    brief: 'The dashboard of the library is made of panels. `Panel` looks through its children for special parts, and loses every part that a page has wrapped. Give it named places instead, and let it decide what happens when one is empty.',
    instructions: [
      '`Panel` takes `title`, `actions`, `help`, `footer` and `children`. It shows the title, the actions, the content and the footer, in this order. Keep the section with the title as its `aria-label`.',
      'A part that is left out, `null` or `false` leaves no empty box behind. The number 0 is shown like any other.',
      'When there is `help`, show a button called “Help”. It opens and closes the help, and has `aria-expanded`. The help starts closed.',
      'The help does not run before it is opened.',
      'Without a `footer`, the panel shows “Updated today”. With `footer={null}`, it shows no footer.',
      'Change `App` to use the new props. The checks use panels of their own, so look at this part yourself.',
    ],
    hints: [
      'Each special part becomes a prop. `Panel` no longer has to search: it writes each prop where it belongs.',
      'Write a small `isFilled`, and use it for every slot: the slot is not `null` or `undefined`, and not a boolean.',
      'Whether the help is open is state of `Panel`. Put `{open && help}` where the help belongs. If you hide it with `hidden`, it is on the page, and it runs.',
      'Give the footer a default in the parameters: `footer = \'Updated today\'`. It is used when the prop is left out, and `null` stays `null`.',
    ],
    starter: ['challenge/starter/panel.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/panel.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The search through the children is gone. Each part has a name, so a page can wrap it as it likes: `footer={<LoansFooter />}` works, because `Panel` never looks at what it is.' },
      { type: 'code', sample: 'challenge/solution/panel.tsx', marks: [11, 16] },
      { type: 'prose', text: 'One question is answered in one place: **is this slot filled?** The default of the footer is used only when the page says nothing, and `{open && help}` keeps the help from running early.' },
      { type: 'code', sample: 'challenge/solution/panel.tsx', marks: [5, 7] },
    ],
  },

  references: [
    { title: 'React: Passing props to a component', url: 'https://react.dev/learn/passing-props-to-a-component' },
    { title: 'React: Conditional rendering', url: 'https://react.dev/learn/conditional-rendering' },
    { title: 'Next.js: Parallel routes', url: 'https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes' },
    { title: 'MDN: The slot element', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/slot' },
  ],
}
