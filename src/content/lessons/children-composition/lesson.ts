import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'children-composition',
  cast: { frame: ['App'], square: ['Card'], circle: ['children'], triangle: ['Members'], bar: ['<button>'] },

  recap: {
    idea: '`Card` draws what is always the same, and puts `children` where the page’s own content belongs.',
    sample: 'recap.tsx',
    use: ['Many pages need the same frame around different content', 'A component gets a new prop every time a page wants something else in it'],
    avoid: ['The component must read or calculate with the value. Use a prop with a clear type', 'The content is always the same. Then it belongs in the component'],
    remember: [
      '`children` is a prop. What you write between the tags is its value.',
      'The page makes the content, even when the component decides not to show it.',
      'When only the state of `Card` changes, React skips the content.',
      'Hiding content keeps what the user typed. Removing it does not.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building the settings page of a small product. Every part of the page sits in a box with a title. You make a `Card` component, so that all the boxes look the same.' },
    { type: 'prose', text: 'The first box has a title and some text, so `Card` gets two props. Then the other boxes arrive.' },
    { type: 'evolution', steps: [
      { label: '1. Text', note: 'A title and a text. Nothing could be simpler.', sample: 'card-1.tsx', marks: [1, 1] },
      { label: '2. A link', note: 'The Plan box needs a link after its text. That takes **two more props**, and the link can only ever be at the end.', sample: 'card-2.tsx', marks: [1, 7] },
      { label: '3. A list', note: 'The Team box shows names instead of text. Now `text` is optional too, and a card with nothing in it is allowed.', sample: 'card-3.tsx', marks: [7, 8] },
      { label: '4. A button', note: 'Team wants a button above the list, and Plan wants one below its text. `buttonFirst` is born, and the button **appears in the code twice**.', sample: 'card-4.tsx', marks: [7, 14] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**It never ends.** The next box needs a picture, the one after that two buttons. Each is another change to `Card`.',
      '**Every page pays.** A change for the Team box can break the Plan box, because they share one long component.',
      '**Props depend on each other.** `linkHref` does nothing without `linkText`, and nothing tells you.',
      '**You are writing HTML again, but worse.** `linkText` and `linkHref` together are an `<a>` with fewer abilities.',
    ] },
    { type: 'prose', text: 'Look at what all the boxes share: a border, a title and some space. The rest belongs to the page. What if `Card` drew its frame, and left a gap for the page to fill?' },
  ],

  concept: [
    { type: 'prose', text: 'You already know the idea from HTML. A `<div>` does not need a prop for everything it can hold. You put things **inside** it. Your own components can work in the same way.' },
    { type: 'prose', text: 'Whatever you write between the tags of a component reaches it as a prop called `children`. The component puts `children` somewhere in what it returns. Building larger pieces from smaller ones like this is called **composition**.' },
    { type: 'heading', text: 'The card again' },
    { type: 'code', sample: 'card-children.tsx', marks: [3, 10] },
    { type: 'prose', text: 'All the props from before are gone except `title`. A link in the middle of a sentence, a button above a list: the page can write any of it, and `Card` stays as it is.' },
    { type: 'heading', text: 'How it works' },
    { type: 'list', items: [
      '**The page makes the content.** `App` writes it, so it can use everything `App` knows, such as its state and its functions.',
      '**The content travels as a prop.** `<Card><p>Hi</p></Card>` and `<Card children={<p>Hi</p>} />` mean the same.',
      '**The component chooses the place.** It can also leave the content out, or hide it. It does not need to know what the content is.',
      '**`children` can be anything React can show.** Text, a number, one element or many, or nothing at all.',
    ] },
    { type: 'callout', title: 'Pattern or API?', text: '`children` is an ordinary prop that JSX fills in for you. Using it to keep a component open is a **component pattern**. It is also the base of most other component patterns.' },
    { type: 'heading', text: 'Who made it, and who holds it' },
    { type: 'prose', text: 'On the page, `Members` sits inside `Card`. But `App` made it. This difference is useful in two ways.' },
    { type: 'list', items: [
      '**Data takes a shorter way.** `App` can give a value straight to `Members`. `Card` does not have to pass it on.',
      '**The card can change without its content.** When state in `Card` changes, React runs `Card` again. The content is still the one that `App` made, so React skips it. When `App` itself runs again, it makes new content, and that runs too.',
    ] },
    { type: 'heading', text: 'When to use it' },
    { type: 'table', head: ['Use children', 'Use an ordinary prop'], rows: [
      ['The content is different on every page', 'The content is always one kind of thing, such as a price or a date'],
      ['The component only needs to place it', 'The component needs to read it, count it or change it'],
      ['Example: cards, dialogs, page layouts', 'Example: a title, an amount, whether a button is disabled'],
    ] },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['A component that does not change for new content', 'Control: a page can put anything in the card, also things that look wrong'],
      ['A short list of props', 'Slightly longer code on each page'],
      ['Less passing of data from layer to layer', 'One gap only. More gaps need more props'],
    ] },
    { type: 'heading', text: 'Related patterns' },
    { type: 'list', items: [
      '**Compound Components** are several components made to be arranged inside each other. They share state as well.',
      '**Render Props** pass a function as the content, for when the component has something to hand back to the page.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Leave a gap for the page', sample: 'card-children.tsx',
      notes: [
        { lines: [3, 3], text: '`ReactNode` is the type for anything React can show. It is nearly always the right type for `children`.' },
        { lines: [7, 7], text: 'The gap. Whatever the page wrote appears here.' },
        { lines: [15, 21], text: 'Two very different boxes, and `Card` knows nothing about either.' },
      ],
    },
    {
      stage: 'improved', title: 'Give the frame some behaviour', sample: 'board.tsx',
      notes: [
        { lines: [4, 4], text: 'Only `Card` needs to know whether it is pinned, so the state lives here and not on the page.' },
        { lines: [8, 8], text: 'Every card gets this button, without any work for the page. `aria-pressed` tells screen readers whether it is on.' },
        { lines: [21, 23], text: 'The page says only what belongs in the card.' },
      ],
    },
    {
      stage: 'recommended', title: 'A second gap, when you need one', sample: 'card-actions.tsx',
      notes: [
        { lines: [3, 3], text: 'A prop can hold elements, just like `children`. This one is optional, because not every card has buttons.' },
        { lines: [8, 11], text: '`actions` goes next to the title. With `children` alone, the page could not reach this place.' },
        { lines: [19, 19], text: 'Keep `children` for the main content, and name the other places after what belongs there.' },
      ],
    },
    {
      stage: 'typescript', title: 'Accept what a section accepts', sample: 'card-typed.tsx',
      notes: [
        { lines: [3, 3], text: '`ComponentProps<\'section\'>` holds every prop of a `<section>`, including `className`, `id` and `children`.' },
        { lines: [5, 5], text: '`rest` is everything you did not name. Line 8 passes it on.' },
        { lines: [6, 9], text: '`useId` makes an id that no other card has. With it, the title becomes the name of the section for screen readers.' },
      ],
    },
    {
      stage: 'real-world', title: 'The layout of a whole page', sample: 'layout.tsx',
      notes: [
        { lines: [3, 12], text: 'The layout knows where the menu and the main part go, and whether the menu is open. It knows nothing about users.' },
        { lines: [8, 8], text: '`hidden` takes the menu off the screen but keeps it. If the user typed something there, it would still be there later.' },
        { lines: [20, 22], text: '`App` gives the name straight to the two components that need it. Without composition, `Layout` would have to take it and pass it on.' },
      ],
    },
  ],

  playground: {
    files: ['board.tsx'], entry: 'board.tsx', component: 'App',
    tryThis: [
      'Put a paragraph above `Members` in `App`. Did `Card` have to change?',
      'Add a second `Card` with different content, and pin only one of them.',
      'Move `{children}` above the title. Who decides where the content goes?',
      'Add `console.log` to `Card` and to `Members`, then click Pin. Which one runs?',
    ],
  },

  applications: [
    { title: 'Page layouts', why: 'The header, the menu and the margins are the same on every page. The layout draws them, and each page is its content. In Next.js, a `layout.tsx` file receives the page as `children`.' },
    { title: 'Dialogs', why: 'A dialog has the same title and buttons everywhere. What it asks is different each time: one sentence, a list of files to delete, or a form.', sample: 'dialog.tsx' },
    { title: 'Context providers', why: 'A provider shares a value with everything inside it. It usually draws nothing itself, and only places its `children`.' },
    { title: 'Design system parts', why: 'Cards, panels, banners and form rows set the spacing and the colours for a whole company. They stay useful because they do not say what goes in them.' },
  ],

  mistakes: [
    { title: 'Thinking that hidden content is never made', kind: 'assumption', wrong: 'mistake-show-wrong.tsx', right: 'mistake-show-right.tsx', why: 'Without a user, this crashes. `Show` would have left the paragraph out, but the page has already made it, and read `user.name` to do so. TypeScript warned about it, and the `!` silenced the warning. Check before you make the content.' },
    { title: 'Reading the content as data', kind: 'implementation', wrong: 'mistake-price-wrong.tsx', right: 'mistake-price-right.tsx', why: 'The first price works. The second shows “€NaN”, because “12.5 each” is not a number. `children` can be anything, so a component should place it and not calculate with it. A value that you need to read deserves a prop with its own type.' },
    { title: 'Making the wrapper inside the page', kind: 'implementation', wrong: 'mistake-inside-wrong.tsx', right: 'mistake-inside-right.tsx', why: 'Type a name and click Save, and the name disappears. Each time the page runs, it makes a new `Card` function. React takes it for a different component, removes the old one and everything in it, and starts again. Make components outside other components.' },
    { title: 'Keeping the state above the wrapper', kind: 'performance', wrong: 'mistake-state-wrong.tsx', right: 'mistake-state-right.tsx', why: 'Only the box needs to know its width. With the state in the page, the slow chart runs again at every click. Move the state into the wrapper and pass the chart as `children`, and React skips it.' },
    { title: 'Passing data through components that do not need it', kind: 'maintainability', wrong: 'mistake-drill-wrong.tsx', right: 'mistake-drill-right.tsx', why: '`Layout` and `Header` take a user only to pass it on. Anything the avatar needs later must go through both of them. Let `App` make the avatar and put it inside, and the two in the middle need to know nothing.' },
    { title: 'Wrapping everything in a button', kind: 'accessibility', wrong: 'mistake-button-wrong.tsx', right: 'mistake-button-right.tsx', why: 'The page can put anything into the card, also another button. A button inside a button is not valid HTML, and a click on Delete **also opens the project**. Make the card a plain section, and let the page put real buttons in it.' },
  ],

  assessment: [
    { id: 'what', kind: 'single', objective: 1, prompt: 'What is `children`?', options: [
      { text: 'A prop. Its value is what was written between the component’s tags', correct: true, because: 'JSX fills it in for you. Otherwise it is a prop like any other.' },
      { text: 'A list of the components that a component returns', correct: false, because: 'It comes from outside, from whoever uses the component.' },
      { text: 'A hook that reads what is inside the component', correct: false, because: 'It is not a function, and you do not call it.' },
      { text: 'The elements that are already on the page', correct: false, because: 'It only describes what should be there. Nothing is on the page until the component places it.' },
    ] },
    { id: 'place', kind: 'boolean', objective: 1, prompt: 'What you write between the tags of `Card` is always shown, even if `Card` never uses `children`.', answer: false, because: 'The component has to place it. If `children` is nowhere in what `Card` returns, the content never appears.' },
    { id: 'click', kind: 'predict', objective: 2, prompt: 'The card is on the page, and the user clicks Pin. Which components run?', sample: 'board.tsx', options: [
      { text: 'Only `Card`', correct: true, because: 'The state is in `Card`. `App` did not run, so the content is the same as before, and React skips it.' },
      { text: '`Card`, then `Members`', correct: false, because: '`Members` is inside `Card` on the page, but `App` made it. `App` did not run, so it is unchanged.' },
      { text: '`App`, then `Card`, then `Members`', correct: false, because: 'A state change runs the component that holds the state. It does not start from the top.' },
      { text: 'None of them', correct: false, because: 'The border has to change, and for that `Card` has to run.' },
    ] },
    { id: 'spot', kind: 'identify', objective: 0, prompt: 'Which of these components has outgrown its props, and should take `children`?', options: [
      { text: '`<Banner text="…" linkText="…" linkHref="…" boldWord="…" />`', correct: true, because: 'These props describe, piece by piece, what could simply be written inside the banner.' },
      { text: '`<Avatar src="…" alt="…" size={40} />`', correct: false, because: 'An avatar is always one picture. These props describe it well.' },
      { text: '`<Price amount={12.5} currency="EUR" />`', correct: false, because: 'The component has to read the amount to format it. That needs a prop.' },
      { text: '`<Toggle on={dark} onChange={setDark} />`', correct: false, because: 'These are a value and a function. There is no content here.' },
    ] },
    { id: 'crash', kind: 'spot-bug', objective: 1, prompt: 'This crashes when `user` is `null`. Which line reads the name too early?', sample: 'mistake-show-wrong.tsx', line: 10, because: 'The page makes the paragraph before `Show` gets to decide. Making it means reading `user.name`.' },
    { id: 'drill', kind: 'scenario', objective: 2, prompt: '`App` knows the user. `Page`, `Sidebar` and `Menu` each take `user` only to pass it on to `Avatar`. What is the simplest improvement?', options: [
      { text: 'Let `App` make the `Avatar`, and pass it down as content', correct: true, because: 'Then the components in between only place what they are given. They no longer need to know about users.' },
      { text: 'Store the user in a variable outside all components', correct: false, because: 'React would not notice when it changes, so the avatar would show an old user.' },
      { text: 'Load the user again in `Avatar`', correct: false, because: 'That is a second request for something `App` already has.' },
      { text: 'Copy `Avatar` into `App`, `Page` and `Sidebar`', correct: false, because: 'It would appear in three places, and the data would still not reach `Menu`.' },
    ] },
    { id: 'typed', kind: 'scenario', objective: 1, prompt: 'A card holds a form. When the user closes the card and opens it again, the text they typed should still be there. What should the card do when it is closed?', options: [
      { text: 'Keep `children` in place, and hide them', correct: true, because: 'The content stays, and so does its state. The user just cannot see it.' },
      { text: 'Return the title only, and leave `children` out', correct: false, because: 'React removes the form, and forgets what was typed in it.' },
      { text: 'Copy `children` into state before closing', correct: false, because: '`children` only describes the form. The typed text is not in there.' },
      { text: 'Nothing. React remembers it in any case', correct: false, because: 'React keeps state only for components that stay in place.' },
    ] },
    { id: 'same', kind: 'boolean', objective: 1, prompt: '`<Card><p>Hi</p></Card>` and `<Card children={<p>Hi</p>} />` give the same result.', answer: true, because: 'Both fill the same prop. The first form is easier to read, so that is the one to write.' },
  ],

  challenge: {
    title: 'Open up the card', kind: 'refactor', objective: 1,
    brief: 'The settings page uses a `Card` with a prop for everything that could be in it. New boxes keep asking for more. Let the page decide what goes in the card, and give every card a button that hides its content.',
    instructions: [
      'Show the title in a heading, and below it whatever the page puts between the tags. Remove the other props.',
      'Add a button to every card. A card starts open, and the button is called “Hide” and the title, such as “Hide Team”.',
      'A click hides the content. The button is then called “Show Team”, and another click brings the content back.',
      'Set `aria-expanded` on the button, so that screen readers know whether the card is open.',
      'Whatever the user typed in the card is still there after hiding and showing it.',
      'Change `App` to use the new card. The checks use cards of their own, so look at this part yourself.',
    ],
    hints: [
      'Two things change. One comes from the page: the content. The other belongs to the card itself: whether it is open. Which of them is a prop, and which is state?',
      'Take `title` and `children`, with the type `ReactNode` for the second. Keep `open` in `useState(true)`, and change it when the button is clicked.',
      'If typed text disappears, look at how you hide the content. With `open && children`, React removes it. HTML has an attribute that only hides.',
      'Put the content in `<div hidden={!open}>`. Give the button `aria-expanded={open}`, and begin its text with `{open ? \'Hide\' : \'Show\'}`.',
    ],
    starter: ['challenge/starter/card.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/card.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The card now owns only what every card has: a title, a button and whether it is open. Four props that described content became **one gap that the page fills**.' },
      { type: 'prose', text: 'The content is **hidden, not removed**. React keeps it in place, so the text box keeps its text. A card inside a card works too, because each one has its own state.' },
      { type: 'code', sample: 'challenge/solution/card.tsx', marks: [8, 9] },
    ],
  },

  references: [
    { title: 'React: Passing props to a component', url: 'https://react.dev/learn/passing-props-to-a-component' },
    { title: 'React: Passing data deeply with context', url: 'https://react.dev/learn/passing-data-deeply-with-context' },
    { title: 'React: Preserving and resetting state', url: 'https://react.dev/learn/preserving-and-resetting-state' },
  ],
}
