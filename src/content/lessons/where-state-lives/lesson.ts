import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'where-state-lives',
  cast: { square: ['Page'], ring: ['chosen'], circle: ['List'], triangle: ['Details'] },

  recap: {
    idea: 'Each value has one owner: the closest component that contains everyone who needs it.',
    sample: 'recap.tsx',
    use: ['Two components have to show or change the same value', 'A value has to survive when a part of the page goes away'],
    avoid: ['Only one component uses the value. Leave it there', 'The whole application needs it. Passing it down through ten components gets tiring. Look at context'],
    remember: [
      'Values go down as props. Requests go up as function calls.',
      'Start low. Move the state up when a second component needs it, and down when it does not any more.',
      'Two copies of one value will differ one day.',
      'State lives as long as its owner is on the page.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a page for recipes. On the left is a `List` to choose from, and next to it are the `Details` of the chosen recipe.' },
    { type: 'prose', text: 'Each part is easy to write. The trouble begins between them.' },
    { type: 'evolution', steps: [
      { label: '1. The list remembers', note: 'The list keeps the choice in its own state and marks the recipe. But `Details` stands **beside** it and cannot look inside. It says “Choose a recipe” for ever.', sample: 'page-1.tsx', marks: [5, 11] },
      { label: '2. Both remember', note: 'So `Details` gets a state of its own, and a button for the next recipe. Click it, and the details are about bread, while the list still marks the soup. **Both are sure that they are right.**', sample: 'page-2.tsx', marks: [5, 15] },
      { label: '3. The page remembers everything', note: 'Now you are careful, and move **all** state to the top. The two agree. But every letter in the newsletter field runs the whole page, and to find out who uses `large` you have to read three components.', sample: 'page-3.tsx', marks: [5, 16] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Components do not see each other.** Two that stand side by side can only meet in a component above them.',
      '**Copies need care for ever.** Each new button has to change both, and one will be forgotten.',
      '**At the top, everything depends on everything.** A component that needs six props from above cannot be used anywhere else.',
    ] },
    { type: 'prose', text: 'Too low, and the parts disagree. Too high, and everything hangs together. How do you find **the right place for a value**?' },
  ],

  concept: [
    { type: 'prose', text: 'Every value on the page should have **one owner**: one component that keeps it in state. Everyone else gets it from there. This is also called having a single source of truth.' },
    { type: 'heading', text: 'Finding the owner' },
    { type: 'list', items: [
      '**Who needs it?** Find every component that shows the value or changes it.',
      '**Who contains them all?** Go up to the closest component that has all of them inside.',
      '**That one is the owner.** If there is only one component that needs it, it is the owner itself.',
    ] },
    { type: 'prose', text: 'Moving state up to a common parent is called **lifting state up**. Keeping it close to where it is used is called **colocation**. They are the same rule, seen from two sides: as low as possible, and as high as necessary.' },
    { type: 'heading', text: 'Down and up' },
    { type: 'code', sample: 'recipes.tsx', marks: [21, 29] },
    { type: 'prose', text: '`Page` passes the value **down** as a prop. When somebody chooses, `List` calls a function that it was given, and the request goes **up**. `List` never changes the value itself. It asks, and the owner decides.' },
    { type: 'prose', text: 'Look at what did not move. The search text is still in `List`. Nobody else needs it, so nobody else has to know.' },
    { type: 'heading', text: 'Signs of the wrong place' },
    { type: 'table', head: ['What you notice', 'What it means'], rows: [
      ['Two components show different answers', 'There are two owners. Lift the state up'],
      ['An effect copies a value from one state to another', 'The same. Remove one of them'],
      ['A component passes on props that it never uses', 'The state may be too high, or the content should be passed as `children`'],
      ['Typing somewhere runs the whole page', 'Too high. Move the state down'],
      ['What somebody typed is gone when they come back', 'Too low. The owner leaves the page together with it'],
    ] },
    { type: 'heading', text: 'How long state lives' },
    { type: 'prose', text: 'State disappears together with its owner. If a draft should survive when its tab is closed, the owner has to be a component that stays. If it should survive when the browser is closed, state is not enough, and you have to store it.' },
    { type: 'callout', title: 'What about context?', text: 'If a value is needed in many places, far apart, passing it down gets tiring. Then the owner can offer it through **context**. The question of the owner stays the same. Context only changes the way down.' },
    { type: 'callout', title: 'Pattern or API?', text: 'React has no function for this. Lifting state up is a **state technique**: a way to decide where `useState` goes.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['Place', 'You gain', 'You give up'], rows: [
      ['Low, in one component', 'It can be moved and used anywhere, and little runs', 'Nobody else can use the value'],
      ['In the common parent', 'Everyone agrees', 'A few props, and more runs at each change'],
      ['At the very top', 'It can be reached from everywhere', 'Every change concerns the whole page'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Controlled and Uncontrolled Components** looks at the same question from inside one component.',
      '**Derived State** is about values that need no owner at all, because they follow from others.',
      '**How React Renders** explains why state at the top makes so much run.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Keep it where it is used', sample: 'note.tsx',
      notes: [
        { lines: [4, 4], text: 'Whether the tip is open concerns nobody else. This is where it belongs, and it can stay here until somebody asks for it.' },
      ],
    },
    {
      stage: 'improved', title: 'Lift what two components need', sample: 'recipes.tsx',
      notes: [
        { lines: [22, 22], text: 'The one place where the choice is stored.' },
        { lines: [11, 11], text: 'The list shows what it is given, and reports what somebody clicked.' },
        { lines: [6, 6], text: 'The search text stays here. Do not move state “to be on the safe side”.' },
      ],
    },
    {
      stage: 'recommended', title: 'Not higher than necessary', sample: 'kitchen.tsx',
      notes: [
        { lines: [1, 1], text: 'The list and the details have an owner of their own: a component that contains these two, and nothing else.' },
        { lines: [7, 12], text: 'The page has no state. Choosing a recipe does not run it, nor the tip beside it.' },
      ],
    },
    {
      stage: 'typescript', title: 'Describe the way down and the way up', sample: 'portions.tsx',
      notes: [
        { lines: [4, 4], text: 'A value and a function that asks for another one. Together they say all about who decides.' },
        { lines: [3, 3], text: 'Only these three numbers exist. A request for 3 portions is an error in the editor.' },
        { lines: [11, 11], text: '`Pick` takes one prop out of the type, so the two components cannot drift apart.' },
      ],
    },
    {
      stage: 'real-world', title: 'A list in the header and on the shelf', sample: 'shopping.tsx',
      notes: [
        { lines: [13, 15], text: '`Shop` owns the list, and the one function that changes it.' },
        { lines: [19, 21], text: 'The header, the shelf and the button all use it. None of them keeps a copy.' },
        { lines: [19, 19], text: 'The header gets a number, not the whole list. Pass on what is needed, and nothing more.' },
      ],
    },
  ],

  playground: {
    files: ['recipes.tsx'], entry: 'recipes.tsx', component: 'Page',
    tryThis: [
      'Add a button to `Details` that shows the next recipe. Which props does it need?',
      'Add a heading that says how many recipes were found. Where does `text` have to live now?',
      'Show two `List` components. What do they share, and what does each have for itself?',
      'Move `text` to `Page` without a reason. What runs now when you type?',
    ],
  },

  applications: [
    { title: 'A list and its details', why: 'Mail, files, customers, recipes. Both sides need to know what is selected, so the component around them keeps it.' },
    { title: 'Filters and results', why: 'The filter changes the value, and the results use it. If a button elsewhere can clear the filter, it is the third one, and the owner must contain all three.' },
    { title: 'A basket in the header', why: 'Products are added far down on the page, and counted at the top. The owner is a component around both. In a large shop it passes the basket on through context.', sample: 'shopping.tsx' },
    { title: 'Steps of a form', why: 'Only one step is on the page at a time. The answers have to live in the component around the steps, or they vanish with each step.' },
  ],

  mistakes: [
    { title: 'Telling the parent with an effect', kind: 'implementation', wrong: 'mistake-tell-wrong.tsx', right: 'mistake-tell-right.tsx', why: 'There are two owners now, and an effect runs after them to keep them equal. It also calls `onChoose` when the page opens, before anybody has chosen. Let the parent own the day, and call the function in the click handler.' },
    { title: 'Changing the parent’s object', kind: 'assumption', wrong: 'mistake-mutate-wrong.tsx', right: 'mistake-mutate-right.tsx', why: 'You click, and nothing happens. The object did change, but nobody told React, so `Page` does not run. Props are for reading. Ask the owner to make the change.' },
    { title: 'An owner that leaves', kind: 'implementation', wrong: 'mistake-leaves-wrong.tsx', right: 'mistake-leaves-right.tsx', why: 'Someone writes a long review, looks at the recipe once more, and comes back to an empty field. The text lived in `Review`, and left together with it. `Tabs` stays on the page, so the text is safe there.' },
    { title: 'Passing on the whole state', kind: 'maintainability', wrong: 'mistake-shape-wrong.tsx', right: 'mistake-shape-right.tsx', why: 'Opening a recipe should also note that it was seen. `Open` changes the state itself and knows nothing about that, so the soup is never noted. Give it a function that says what happened. How the state looks is the owner’s business.' },
    { title: 'Context for the component next door', kind: 'overengineering', wrong: 'mistake-context-wrong.tsx', right: 'mistake-context-right.tsx', why: 'Two components, one step below their parent, and a context between them. Nobody can see any more what `Left` needs, and it works only inside this one. Two props say the same. Context pays off when the way down is long.' },
    { title: 'Only bold', kind: 'accessibility', wrong: 'mistake-mark-wrong.tsx', right: 'mistake-mark-right.tsx', why: 'The list knows what is chosen, and tells only those who can see the bold letters. A screen reader reads two ordinary buttons. `aria-pressed` passes the same value on to everyone.' },
  ],

  assessment: [
    { id: 'owner', kind: 'single', objective: 0, prompt: 'Two components side by side need the same value. Where should its state live?', options: [
      { text: 'In the closest component that contains both', correct: true, because: 'From there it can be passed down to both, and nobody else is concerned.' },
      { text: 'In the first one, which passes it to the second', correct: false, because: 'They stand side by side. Props go down, not across.' },
      { text: 'In both, with an effect to keep them equal', correct: false, because: 'Those are two owners. There is always a moment when they differ.' },
      { text: 'In the component at the very top', correct: false, because: 'It works, but every change then concerns the whole page. Go up only as far as you have to.' },
    ] },
    { id: 'type', kind: 'predict', objective: 1, prompt: 'The page is on the screen, and the user types one letter into the search field. Which components run?', sample: 'recipes.tsx', options: [
      { text: 'Only `List`', correct: true, because: 'The search text lives in `List`. Nothing above or beside it is involved.' },
      { text: '`Page`, `List` and `Details`', correct: false, because: 'That happens when `chosen` changes, because `Page` owns it. The text belongs to `List`.' },
      { text: '`List` and `Details`', correct: false, because: '`Details` is beside `List`. A change in one does not reach the other.' },
      { text: 'Only `Page`', correct: false, because: '`Page` does not know about the text at all.' },
    ] },
    { id: 'gone', kind: 'predict', objective: 2, prompt: 'The user clicks “Trays 0” once and “Cakes 0” once, then switches the oven off and on again. What do the two counters say?', sample: 'question-two.tsx', options: [
      { text: 'Trays 1, Cakes 0', correct: true, because: 'The cakes were off the page for a moment, and their state went with them.' },
      { text: 'Trays 1, Cakes 1', correct: false, because: 'State lives only as long as its component is on the page.' },
      { text: 'Trays 0, Cakes 0', correct: false, because: 'The trays were on the page the whole time, so they keep their count.' },
      { text: 'Trays 0, Cakes 1', correct: false, because: 'It is the other way round. The trays stayed, and the cakes left.' },
    ] },
    { id: 'seen', kind: 'spot-bug', objective: 1, prompt: 'A recipe that was opened should appear under “Seen”, but it never does. Which line changes the state without knowing all that belongs to it?', sample: 'mistake-shape-wrong.tsx', line: 6, because: 'The button changes the owner’s state directly, and knows only about `chosen`. It should say that a recipe was opened, and leave the rest to the owner.' },
    { id: 'low', kind: 'boolean', objective: 0, prompt: 'State should always be in the component at the top, so that it can be reached from everywhere.', answer: false, because: 'Then every change concerns the whole page, and the components below cannot be used without it. Keep state as low as you can.' },
    { id: 'sign', kind: 'identify', objective: 0, prompt: 'Which of these is a sign that a value has two owners?', options: [
      { text: 'An effect copies a prop into state whenever it changes', correct: true, because: 'The parent has the value, and so does the state. The effect runs after one to repair the other.' },
      { text: 'A component gets a value and a function to change it', correct: false, because: 'That is the normal way. The component asks, and the owner decides.' },
      { text: 'Two components get the same value as a prop', correct: false, because: 'Both read it from one owner, so they always agree.' },
      { text: 'A component has two states', correct: false, because: 'Two different values may well live in the same component.' },
    ] },
    { id: 'wizard', kind: 'scenario', objective: 2, prompt: 'An order form has three steps, and only one is on the page at a time. When people go back a step, their answers are gone. What do you do?', options: [
      { text: 'Keep the answers in the component around the steps', correct: true, because: 'It stays on the page the whole time, so the answers do too.' },
      { text: 'Keep the answers in each step, and ask people not to go back', correct: false, because: 'People do go back, above all to check what they wrote.' },
      { text: 'Give each step a `key`', correct: false, because: 'A key decides when React starts again. It cannot bring back a step that has left the page.' },
      { text: 'Copy the answers into the parent when the form is sent', correct: false, because: 'By then the earlier steps are gone, and their answers too.' },
    ] },
    { id: 'move', kind: 'scenario', objective: 1, prompt: 'A `Tip` opens and closes, and keeps that in its own state. Now the page needs a button that closes all tips. What changes?', options: [
      { text: 'The state moves up to the page. Each `Tip` gets `open` and a function to change it', correct: true, because: 'A second component needs the value, so it goes to the one that contains all of them.' },
      { text: 'Each `Tip` gets a prop called `close`, and an effect that watches it', correct: false, because: 'Then there are two that decide, and you have to think about who was last.' },
      { text: 'The page finds the tips in the document and hides them', correct: false, because: 'Each `Tip` would still believe that it is open.' },
      { text: 'Nothing. State can be changed from outside', correct: false, because: 'Only the component that owns state can change it.' },
    ] },
  ],

  challenge: {
    title: 'Two fields, one amount', kind: 'refactor', objective: 1,
    brief: 'A travel page has a small calculator. You type euros and see rupees, or the other way round. At least, that is the idea. At the moment each field keeps its own text, and neither knows about the other. The Clear button does nothing at all.',
    instructions: [
      'Typing euros fills in the rupees, and typing rupees fills in the euros. `rate` says how many rupees one euro is worth.',
      'The field that somebody types in keeps exactly what they typed.',
      'If there is no number in it, the other field is empty.',
      'Clear empties both fields.',
      'When the rate changes, the amount that was typed stays, and the other one follows.',
    ],
    hints: [
      'Both fields and the button need the amount. Which component contains all three?',
      'You could keep two texts in `Exchange`, one for each field. But what happens to them when the rate changes? One of the two can always be calculated.',
      'Store what was typed, and in which field: a text, and the name of the field. Everything else follows from these and the rate.',
      'For the field that was typed in, show the text itself. For the other one, calculate it while rendering: `(amount * rate).toFixed(2)`, or an empty text if the amount is not a number.',
    ],
    starter: ['challenge/starter/exchange.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/exchange.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: '`Exchange` is the closest component around both fields and the button, so it owns the amount. The fields show what they get, and report what is typed.' },
      { type: 'prose', text: 'It keeps **one** amount and not two. With a text for each field, everything looks fine until the rate changes. Then the second text is still the one from the old rate, and somebody has to remember to correct it.' },
      { type: 'code', sample: 'challenge/solution/exchange.tsx', marks: [17, 19] },
    ],
  },

  references: [
    { title: 'React: Sharing state between components', url: 'https://react.dev/learn/sharing-state-between-components' },
    { title: 'React: Thinking in React', url: 'https://react.dev/learn/thinking-in-react' },
    { title: 'React: Choosing the state structure', url: 'https://react.dev/learn/choosing-the-state-structure' },
  ],
}
