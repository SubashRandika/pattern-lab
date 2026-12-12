import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'derived-state',
  cast: { square: ['Basket'], ring: ['items'], circle: ['total'], triangle: ['found'] },

  recap: {
    idea: 'If a value follows from others, do not store it. Work it out while rendering, and it is always right.',
    sample: 'recap.tsx',
    use: ['Sums, counts, filtered and sorted lists', 'Yes or no questions, such as “Is the form complete?”'],
    avoid: ['A person sets the value. Then it is state', 'It has to remember an earlier moment, such as a first price'],
    remember: [
      'Store as little as possible. Everything else is a constant in the component.',
      'An effect that only sets state from other state is nearly always unnecessary.',
      'Store the id of what was chosen, not a copy of it.',
      '`useMemo` is for calculations that are slow. You know that they are, because you measured.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building the basket of a small shop. It shows the `items`, how many there are, and what they cost together.' },
    { type: 'prose', text: 'The page has to remember the total, so you put it in state. That sounds reasonable.' },
    { type: 'evolution', steps: [
      { label: '1. Store the total', note: 'When an item is added, you add its price to the total. It works, and the review takes a minute.', sample: 'basket-1.tsx', marks: [5, 11] },
      { label: '2. Another button', note: 'A colleague adds a button that removes the last item. They did not know about the total. The basket has two items now, and **still costs 19**. Nobody sees an error.', sample: 'basket-2.tsx', marks: [12, 12] },
      { label: '3. Let an effect do it', note: 'An effect now works out the total whenever the items change, so no button can forget it. But the effect runs **after** the page has changed. For a moment, three items cost 0, and every click renders the basket twice.', sample: 'basket-3.tsx', marks: [6, 10] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Each stored value is a promise.** Everyone who changes the items has to keep it, also those who have never heard of it.',
      '**The values multiply.** After the total come the discount, the shipping and the filtered list. Four values make many ways to disagree.',
      '**Effects set each other off.** One changes the list, the next one the total, a third the shipping. To follow a single click, you have to read all of them.',
    ] },
    { type: 'prose', text: 'The total is not something that anybody decides. It **follows** from the items. So why store it at all?' },
  ],

  concept: [
    { type: 'prose', text: 'A value that can be worked out from props and state is called **derived**. It does not need a place of its own. A component runs whenever its state changes, and that is exactly the moment to work out everything that depends on it.' },
    { type: 'code', sample: 'basket.tsx', marks: [6, 10] },
    { type: 'prose', text: '`total` and `found` are ordinary constants. Nobody can forget to update them, because nobody updates them. They are made new in every run, from the values of that run.' },
    { type: 'heading', text: 'Is it state?' },
    { type: 'prose', text: 'Ask these questions about each value. If the answer to one of them is yes, it is **not** state.' },
    { type: 'table', head: ['Question', 'Then it is'], rows: [
      ['Can you work it out from other values?', 'A constant in the component'],
      ['Does the parent pass it in?', 'A prop'],
      ['Does it stay the same for ever?', 'A constant outside the component'],
    ] },
    { type: 'prose', text: 'What is left is usually little: what somebody typed, chose or added. That is the state of your page.' },
    { type: 'heading', text: 'Why not an effect?' },
    { type: 'list', items: [
      '**It is late.** Effects run after React has changed the page. Until then, the old value is there.',
      '**It costs a second run.** The effect sets state, so the component has to run again.',
      '**It hides the reason.** A reader sees the total change, and has to look for who changed it.',
    ] },
    { type: 'prose', text: 'An effect is for connecting to something **outside** React. A sum is not outside.' },
    { type: 'heading', text: 'Remember which one, not what it looks like' },
    { type: 'prose', text: 'When somebody chooses a product, it is tempting to store the product. But that is a copy from the moment of the click. When the price changes, the copy does not. Store the **id**, and look the product up while rendering.' },
    { type: 'code', sample: 'chosen-id.tsx', marks: [6, 7] },
    { type: 'heading', text: 'What if it is slow?' },
    { type: 'prose', text: 'Adding up a hundred prices takes less than a thousandth of a second. If you have measured a calculation and it really is slow, `useMemo` keeps its result until the values it uses have changed. It is still derived: you could take `useMemo` away, and the page would be slower, but not wrong. The React Compiler can do this for you.' },
    { type: 'callout', title: 'When it really is state', text: 'Sometimes a value **starts** from a prop and then goes its own way, such as a title that somebody edits before saving. That is a draft, and drafts are state. The difference: from now on, a person decides.' },
    { type: 'callout', title: 'Pattern or API?', text: 'There is nothing to import. Deriving values is a **state technique**, and perhaps the one that prevents the most bugs. The name “derived state” is a little odd, because the point is that it is not state.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Values that cannot contradict each other', 'Nothing, for small calculations'],
      ['Handlers that change one thing', 'Some time in each run, for very large ones'],
      ['Calculations that can be tested without a component', 'The history: a derived value knows only the present'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Where State Lives** is about the values that remain, and who should own them.',
      '**State Basics** shows how to change them.',
      '**Conditional Rendering** uses derived values, such as “is the list empty?”.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'One value from another', sample: 'delivery.tsx',
      notes: [
        { lines: [5, 5], text: 'A subtraction. It is done in each run, so it always fits the price.' },
        { lines: [10, 10], text: 'Whether delivery is free is derived as well. It does not even need a name.' },
      ],
    },
    {
      stage: 'improved', title: 'A sum and a search', sample: 'basket.tsx',
      notes: [
        { lines: [6, 7], text: 'The state: what is in the basket, and what somebody typed. A person decides about both.' },
        { lines: [9, 10], text: 'Everything else. Read these two lines, and you know all there is to know about the total.' },
        { lines: [16, 16], text: 'Removing an item is about the items only.' },
      ],
    },
    {
      stage: 'recommended', title: 'Name the calculation', sample: 'summary.ts',
      notes: [
        { lines: [4, 9], text: 'When there are more rules, move them to a function. It knows nothing about React, so you can test it with a list and nothing else.' },
        { lines: [6, 6], text: 'The shipping depends on the total, and the total on the items. In one function, the order is easy to see.' },
      ],
    },
    {
      stage: 'typescript', title: 'Store the id', sample: 'chosen-id.tsx',
      notes: [
        { lines: [6, 6], text: '`Product[\'id\']` is the type of the id, whatever that is. If it becomes a text one day, this line stays right.' },
        { lines: [7, 7], text: 'The product as it is now. If it was deleted, this is `undefined`, and TypeScript makes you think about that.' },
      ],
    },
    {
      stage: 'real-world', title: 'Search, sort and pages', sample: 'table.tsx',
      notes: [
        { lines: [6, 7], text: 'Two states: the search text, and the page that somebody asked for.' },
        { lines: [9, 12], text: 'Four steps, each one building on the last. Sorting makes a new list here, so the names of the parent keep their order.' },
        { lines: [11, 11], text: 'On page 3, a search may leave a single page. Nobody has to reset anything: the page that is shown can never be higher than the last one.' },
      ],
    },
  ],

  playground: {
    files: ['basket.tsx'], entry: 'basket.tsx', component: 'Basket',
    tryThis: [
      'Show the average price. How many lines does it take?',
      'Add shipping: 5, and nothing from a total of 15 on.',
      'Sort the items by price. Which list do you sort, and where?',
      'Now put `total` in state instead, and try to keep it right. How many places did you have to change?',
    ],
  },

  applications: [
    { title: 'Forms', why: 'Is everything filled in? Do the two passwords match? How many characters are left? All of that follows from what was typed, so none of it has to be stored.' },
    { title: 'Tables', why: 'Search, sorting and pages work on the same rows. Store what people asked for, and work out the rows to show.', sample: 'table.tsx' },
    { title: 'Baskets and invoices', why: 'Sums, taxes, discounts and shipping depend on each other. One function from items to amounts keeps the rules together.', sample: 'checkout.tsx' },
    { title: 'Selections', why: 'The chosen message, the open folder, the marked rows. Store ids. Then a new name appears at once, and a deleted one is simply not found.' },
  ],

  mistakes: [
    { title: 'Effects that set each other off', kind: 'maintainability', wrong: 'mistake-chain-wrong.tsx', right: 'mistake-chain-right.tsx', why: 'One click, and the page says “Paris in Italy” twice before it is right. The country sets the list, and the list sets the city. The list follows from the country, so it is no state. The city is changed by the click, so change it there.' },
    { title: 'Storing a copy of what was chosen', kind: 'implementation', wrong: 'mistake-object-wrong.tsx', right: 'mistake-object-right.tsx', why: 'The price goes up, and the page still shows the old one. `chosen` is the product from the moment of the click. With the id, the component finds the product as it is now.' },
    { title: 'A position that points nowhere', kind: 'assumption', wrong: 'mistake-range-wrong.tsx', right: 'mistake-range-right.tsx', why: 'You look at the third photo, and somebody deletes two of them. The position is still the third, and the page is empty. Keep what was wanted, and work out what is possible.' },
    { title: 'useMemo for an addition', kind: 'overengineering', wrong: 'mistake-memo-wrong.tsx', right: 'mistake-memo-right.tsx', why: 'React now stores two values and compares them at every run, to avoid adding them. That is more work, and more to read. Use `useMemo` for what you have measured to be slow.' },
    { title: 'Doing slow work for nothing', kind: 'performance', wrong: 'mistake-slow-wrong.tsx', right: 'mistake-slow-right.tsx', why: 'Imagine that `analyse` takes half a second. Opening the help runs it again, although the sales are the same. Here `useMemo` helps: it works the result out again only when the sales have changed.' },
    { title: 'A list that shrinks in silence', kind: 'accessibility', wrong: 'mistake-quiet-wrong.tsx', right: 'mistake-quiet-right.tsx', why: 'Those who see the list notice that it gets shorter. Those who use a screen reader hear nothing after typing. You already have the number, because it is derived. Put it on the page, in an element with `role="status"`.' },
  ],

  assessment: [
    { id: 'which', kind: 'identify', objective: 0, prompt: 'A page shows a list of songs, a search field, and the line “12 songs found”. Which of these belongs in state?', options: [
      { text: 'The text in the search field', correct: true, because: 'A person decides about it. You cannot work it out from anything else.' },
      { text: 'The list of songs that were found', correct: false, because: 'It follows from all songs and the search text.' },
      { text: 'The number 12', correct: false, because: 'It is the length of the list that was found.' },
      { text: 'Whether anything was found', correct: false, because: 'That follows from the number.' },
    ] },
    { id: 'offer', kind: 'predict', objective: 1, prompt: 'The button says “1 for 10, or 10”. What does it say after one click?', sample: 'question-discount.tsx', options: [
      { text: '2 for 10, or 20', correct: true, because: '`price` was worked out once, for the first render, and then stored. `total` is worked out every time.' },
      { text: '2 for 20, or 20', correct: false, because: 'The starting value of a state is used only once. It does not follow the amount.' },
      { text: '2 for 20, or 10', correct: false, because: 'It is the other way round: `total` follows, and `price` does not.' },
      { text: '1 for 10, or 10', correct: false, because: 'The amount is state and was set to 2, so the component runs again.' },
    ] },
    { id: 'effect', kind: 'boolean', objective: 1, prompt: 'An effect that sets a total whenever the items change shows the right total from the very first moment.', answer: false, because: 'Effects run after React has changed the page. Until then, the page shows the old total.' },
    { id: 'forgot', kind: 'spot-bug', objective: 0, prompt: 'After a click on “Remove the last one”, the basket has fewer items and still the old total. Which line creates a value that everyone has to remember?', sample: 'basket-2.tsx', line: 6, because: 'The total is stored, although it follows from the items. Work it out while rendering, and no button can forget it.' },
    { id: 'id', kind: 'scenario', objective: 2, prompt: 'People choose a contact from a list, and can change its name in a form. The heading shows the chosen contact, but keeps the old name. What is the best repair?', options: [
      { text: 'Store the id of the contact, and look the contact up while rendering', correct: true, because: 'Then the heading shows the contact as it is now, whoever changed it.' },
      { text: 'Update the stored contact in the form as well', correct: false, because: 'It works for this form. The next place that changes a contact has to remember it too.' },
      { text: 'Add an effect that copies the contact whenever the list changes', correct: false, because: 'That keeps the copy, and corrects it a moment too late.' },
      { text: 'Give the heading a `key`', correct: false, because: 'The heading would start again, with the same old copy.' },
    ] },
    { id: 'slow', kind: 'scenario', objective: 1, prompt: 'A component filters 200 names at every letter. Someone suggests storing the result in state, to save time. What do you do?', options: [
      { text: 'Keep filtering while rendering, and measure if typing feels slow', correct: true, because: '200 names take next to no time. If a measurement says otherwise, `useMemo` is the next step.' },
      { text: 'Store the result, and set it in an effect', correct: false, because: 'The filtering still happens at every letter, and now the component runs twice.' },
      { text: 'Filter only when somebody presses a button', correct: false, because: 'That changes how the page works, to solve a problem that nobody has seen.' },
      { text: 'Store the result in a variable outside the component', correct: false, because: 'Two of these lists would share it, and React would not know when it changes.' },
    ] },
    { id: 'draft', kind: 'boolean', objective: 0, prompt: 'A form starts with the saved title, and somebody edits it before saving. The edited title can be derived from the saved one.', answer: false, because: 'From the first letter on, a person decides about it. It is a draft, and that belongs in state.' },
    { id: 'memo', kind: 'single', objective: 1, prompt: 'What changes if you remove a `useMemo` around a calculation?', options: [
      { text: 'The component may be slower. The result is the same', correct: true, because: '`useMemo` only keeps a result to save time. Never rely on it for anything else.' },
      { text: 'The value is lost between renders', correct: false, because: 'It is worked out again in each render, so it is always there.' },
      { text: 'The component no longer runs when the value changes', correct: false, because: 'What makes a component run is state, its parent or a context.' },
      { text: 'Nothing. It has no effect at all', correct: false, because: 'For a slow calculation, you would notice it.' },
    ] },
  ],

  challenge: {
    title: 'Five states too many', kind: 'refactor', objective: 1,
    brief: 'A task list keeps nearly everything in state: the tasks, the number of open ones, the list on the screen and the chosen task. You tick a box, and nothing seems to happen. You rename a task, and the heading keeps the old name. Repair it by storing less.',
    instructions: [
      'The page says how many tasks are open, such as “2 open”. That number does not depend on the filter.',
      'A tick is visible at once.',
      'With “Only open tasks”, a task disappears as soon as it is done.',
      'The heading and the field show the chosen task as it is now, also while its title is being changed.',
      'The chosen task stays chosen when the filter hides it.',
      'Each click changes the page in a single step. No effect corrects it afterwards.',
    ],
    hints: [
      'Go through the states one by one, and ask: could I work this out from the others? Only three remain.',
      'The number of open tasks and the list on the screen follow from `tasks` and the filter. Make them constants, and remove the effect.',
      'For the chosen task, store its `id`. Then find the task while rendering, with `tasks.find(…)`.',
      'What remains in state: `tasks`, `onlyOpen` and `chosenId`. The button for the filter now only has to change `onlyOpen`.',
    ],
    starter: ['challenge/starter/tasks.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/tasks.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Nothing was repaired. The broken values were **removed**. Three things remain that a person decides about: the tasks, the filter, and which task is chosen.' },
      { type: 'code', sample: 'challenge/solution/tasks.tsx', marks: [6, 12] },
      { type: 'prose', text: 'The chosen task is found in **all** tasks, not only in those on the screen. Otherwise it would vanish when the filter hides it.' },
    ],
  },

  references: [
    { title: 'React: You might not need an effect', url: 'https://react.dev/learn/you-might-not-need-an-effect' },
    { title: 'React: Choosing the state structure', url: 'https://react.dev/learn/choosing-the-state-structure' },
    { title: 'React: useMemo', url: 'https://react.dev/reference/react/useMemo' },
  ],
}
