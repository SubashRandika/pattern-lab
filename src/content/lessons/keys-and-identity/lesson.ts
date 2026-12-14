import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'keys-and-identity',
  cast: { square: ['GuestList'], ring: ['guests'], circle: ['Row'], triangle: ['key'] },

  recap: {
    idea: 'React keeps a component’s state while the same type stays in the same place. In a list, the `key` says which item is which, so give each `Row` the id of its item.',
    sample: 'recap.tsx',
    use: ['Every list whose items can be added, removed or moved', 'Starting a component again on purpose, such as an editor for another item'],
    avoid: ['The list never changes. The index then does no harm', 'You only want new data shown. Pass new props'],
    remember: [
      'A key comes from the data, such as an id. Never from the index of a list that changes, and never from `Math.random()`.',
      'Keys must be different among siblings only, not on the whole page.',
      'The key goes on the element in the `map`, not inside the component.',
      'Never define a component inside another one. It is a new type at every render, and starts again each time.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building the guest list for a dinner. Each `Row` shows a guest and a field for a note, such as “vegan” or “arrives late”. The note is state inside the row.' },
    { type: 'evolution', steps: [
      { label: '1. A key from the index', note: 'React wants a `key` for each row, and the index is at hand. The list never changes yet, so all is well.', sample: 'guests-1.tsx', marks: [5, 5] },
      { label: '2. Guests can be removed', note: 'Ada writes that she arrives late, and then cancels. After removing her, **Bea arrives late**. The note belonged to the first row, and Bea is now the first row.', sample: 'guests-2.tsx', marks: [7, 7] },
      { label: '3. A key that is always new', note: 'A colleague makes every key different with `Math.random()`. Notes no longer move. Instead, **removing one guest empties every note**, because each row is made anew at every render of the list.', sample: 'guests-3.tsx', marks: [7, 7] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The bug hides in the data.** With a list that never changes, index keys work. They break the day someone adds a remove button or a sort.',
      '**The wrong guest gets the note.** No error appears. The page simply shows something that is not true.',
      '**The obvious repair is worse.** New keys at every render make React throw away every row, with its state and its focus.',
    ] },
    { type: 'prose', text: 'React needs to know which row is Ada’s, also when she is no longer first. How does it decide?' },
  ],

  concept: [
    { type: 'prose', text: 'React keeps state **per place in the tree**, not per component function. After each render it compares the new tree with the last one, place by place. Three things decide whether a component is the same one as before.' },
    { type: 'table', head: ['After a render', 'What React does'], rows: [
      ['Same type in the same place', 'Keeps the component and its state, and gives it the new props'],
      ['Another type in that place', 'Removes the old one with its state, and makes a new one'],
      ['Same type, but another key', 'Removes the old one, and makes a new one'],
      ['In a list, a key it has seen before', 'Finds that component wherever it is now, and moves it'],
    ] },
    { type: 'heading', text: 'Keys in a list' },
    { type: 'prose', text: 'Items in a list have no fixed place: they can be added, removed and sorted. The `key` gives each one a name that stays the same. With the guest’s id as the key, React sees that g1 is gone and g2 is still there, wherever g2 is now.' },
    { type: 'code', sample: 'guests.tsx', marks: [12, 12] },
    { type: 'list', items: [
      '**It comes from the data.** An id from the server or the database, or one made when the item was created.',
      '**It stays the same.** Not the index, which changes when an item above is removed. Not `Math.random()`, which changes at every render.',
      '**It is different among siblings.** Two lists on one page may both have a key 1.',
      '**It belongs to React.** The component does not receive `key` as a prop.',
    ] },
    { type: 'heading', text: 'Starting again on purpose' },
    { type: 'prose', text: 'Sometimes you want a fresh component, such as an editor whose draft belongs to one guest only. Give it the guest’s id as its key. Another guest means another key, so React makes a new editor with a new draft.' },
    { type: 'heading', text: 'Types are compared too' },
    { type: 'prose', text: 'A component defined **inside** another one is a new function at every render, so React sees a new type in the same place and starts it again, with empty state. Define components at the top level of a file. The official lint rules of React report this, and also `Math.random()` while rendering.' },
    { type: 'callout', title: 'Pattern or API?', text: '`key` is part of React itself. Choosing keys well, and using them to keep or reset state, is a **rendering technique**. React calls the comparison of two trees **reconciliation**.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['State that stays with its item when the list changes', 'Every item needs an id, also new ones'],
      ['Moving rows instead of making them anew', 'A key that is wrong fails without an error'],
      ['A clean start for a component, with one prop', 'Everything inside it starts again, including its focus'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**How React Renders** shows which components run. This lesson shows which ones keep their state.',
      '**Conditional Rendering** uses keys to tell two fields in the same place apart.',
      '**Effects** starts again for another person with a key, instead of an effect that resets the state.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'A key from the data', sample: 'guests.tsx',
      notes: [
        { lines: [12, 12], text: 'The guest’s id is the key. It is the same in every render, wherever the guest is in the list.' },
        { lines: [6, 7], text: 'Removing and reversing change the list. Neither has to care about the rows, because the keys do.' },
        { lines: [17, 18], text: 'The note is state inside the row. It stays with the key, so with the guest.' },
      ],
    },
    {
      stage: 'improved', title: 'An id for a new item, when it is made', sample: 'add-guest.tsx',
      notes: [
        { lines: [9, 9], text: 'A new guest gets an id in the handler, once. From then on it is part of the data, like an id from a server.' },
        { lines: [4, 4], text: '`crypto.randomUUID()` comes with the browser, on pages served over HTTPS or from your own computer. Here it can be replaced, so that a test knows the ids.' },
      ],
    },
    {
      stage: 'recommended', title: 'Starting again on purpose', sample: 'editor.tsx',
      notes: [
        { lines: [11, 11], text: 'The key is the guest’s id. Choose another guest, and React makes a new `Invitation`.' },
        { lines: [17, 17], text: 'The draft starts from the guest’s name. Without the key, it would keep the text written for the last guest.' },
      ],
    },
    {
      stage: 'typescript', title: 'A list that demands ids', sample: 'keyed-list.tsx',
      notes: [
        { lines: [3, 3], text: '`T extends { id: string }` accepts any item, as long as it has an id. A list of plain names does not compile.' },
        { lines: [7, 7], text: 'The key is taken care of here, once, for every list that uses this component.' },
      ],
    },
    {
      stage: 'real-world', title: 'Older messages above', sample: 'messages.tsx',
      notes: [
        { lines: [10, 10], text: 'Older messages are added at the **start**. With index keys, every message would take the state of the one that was there before.' },
        { lines: [11, 11], text: 'With the message’s id, an open message stays open, wherever it moves.' },
      ],
    },
  ],

  playground: {
    files: ['guests.tsx', 'guests-data.ts'], entry: 'guests.tsx', component: 'GuestList',
    tryThis: [
      'Write a note for Ada, then reverse the order. Where is the note?',
      'Change the key to `index`, and do the same. Then remove Ada.',
      'Change the key to `Math.random()`, and write a note. Then reverse the order.',
      'Move `Row` into `GuestList`, as a function inside it. What happens when you remove a guest?',
    ],
  },

  applications: [
    { title: 'Lists that change', why: 'To-do lists, baskets, playlists, results that can be sorted. Every item that has state, or a field, needs a key from the data.' },
    { title: 'Editors and detail views', why: 'A form for the chosen customer should start again for another customer. A key with the customer’s id does that in one prop.', sample: 'editor.tsx' },
    { title: 'Chats and feeds', why: 'New items arrive at the top or the bottom, and old ones are loaded above. Keys from the message ids keep what is open, played or being read.', sample: 'messages.tsx' },
    { title: 'Animations', why: 'Libraries that animate items in and out of lists use the keys to know which item came, which left and which only moved.' },
  ],

  mistakes: [
    { title: 'A component defined inside another', kind: 'implementation', wrong: 'mistake-inside-wrong.tsx', right: 'mistake-inside-right.tsx', why: 'Show the password and type an email, and the password field is hidden and empty again. `PasswordField` is a new function at every render of the form, so React sees a new type and starts it again. Define it outside.' },
    { title: 'Names as keys', kind: 'assumption', wrong: 'mistake-names-wrong.tsx', right: 'mistake-names-right.tsx', why: 'Two guests are called Sam. React warns about two children with the same key, and cannot tell them apart: removing one may remove the other’s row. Names are not unique. Ids are.' },
    { title: 'The key inside the component', kind: 'maintainability', wrong: 'mistake-key-inside-wrong.tsx', right: 'mistake-key-inside-right.tsx', why: 'The key is on the `li` inside `Row`, where React does not look. The `Row`s in the `map` have none, so React warns and uses the index, and the note moves again. The key goes on the element that the `map` returns.' },
    { title: 'A key to show new data', kind: 'performance', wrong: 'mistake-refresh-wrong.tsx', right: 'mistake-refresh-right.tsx', why: 'Each new day changes the key, so the chart is thrown away and made anew. Its zoom goes back to 1×, and all its work is done again. New data is a new prop: the chart runs with it and keeps its state.' },
    { title: 'A div to carry the key', kind: 'accessibility', wrong: 'mistake-wrapper-wrong.tsx', right: 'mistake-wrapper-right.tsx', why: 'Each guest has two rows, and a `div` around them takes the key. But a `div` in a table body breaks the table: screen readers no longer find the rows. `Fragment` takes a key and adds nothing to the page.' },
  ],

  assessment: [
    { id: 'place', kind: 'predict', objective: 0, prompt: 'The counter shows “Visitors: 2”. Then the title is switched off. What does the counter show?', sample: 'question-place.tsx', options: [
      { text: 'Visitors: 2', correct: true, because: 'When the title is off, `{showTitle && …}` is `false`, which still holds its place. The counter stays in the same place, so it keeps its state.' },
      { text: 'Visitors: 0', correct: false, because: 'It would start again only if something else took its place.' },
      { text: 'Visitors: 1', correct: false, because: 'Nothing takes one away. The state is kept, or it starts again at 0.' },
      { text: 'The counter is removed with the title', correct: false, because: 'Only the heading depends on `showTitle`.' },
    ] },
    { id: 'unique', kind: 'boolean', objective: 1, prompt: 'A key must be different from every other key on the page.', answer: false, because: 'Only from its siblings, the other items of the same list. Two lists may use the same keys.' },
    { id: 'which', kind: 'identify', objective: 1, prompt: 'Messages come from a server. Which is the best key?', options: [
      { text: 'The id that the server gives each message', correct: true, because: 'It belongs to the message, and stays the same wherever the message is in the list.' },
      { text: 'The index in the list', correct: false, because: 'It changes when older messages are loaded above.' },
      { text: '`Math.random()`', correct: false, because: 'It changes at every render, so every message is made anew each time.' },
      { text: 'The text of the message', correct: false, because: 'Two messages can say “OK”.' },
    ] },
    { id: 'inside', kind: 'spot-bug', objective: 0, prompt: 'Every letter typed into the search box disappears. Which line causes it?', sample: 'question-inside.tsx', line: 6, because: '`SearchBox` is defined inside `SearchPage`, so it is a new type at every render. A letter changes the results, `SearchPage` runs, and React makes a new, empty `SearchBox`.' },
    { id: 'fresh', kind: 'scenario', objective: 2, prompt: 'A form edits the chosen contact. When another contact is chosen, the form still shows the draft for the last one. What is the simplest repair?', options: [
      { text: 'Give the form the contact’s id as its key', correct: true, because: 'Another contact means another key, so React makes a new form, with a draft from the new contact.' },
      { text: 'An effect that resets the draft when the contact changes', correct: false, because: 'It works, but the form first shows the old draft, and every new field needs another line.' },
      { text: 'Give the form a key from `Math.random()`', correct: false, because: 'Then it starts again at every render, also while someone types.' },
      { text: 'Move the draft into the parent', correct: false, because: 'Then the parent has to reset it, which is the same problem in another place.' },
    ] },
    { id: 'compare', kind: 'single', objective: 0, prompt: 'What does React look at to decide that a component is the same one as in the last render?', options: [
      { text: 'Its place in the tree, its type and its key', correct: true, because: 'If all three match, React keeps the component and its state.' },
      { text: 'Its props', correct: false, because: 'Props may change completely. The component is kept and gets the new ones.' },
      { text: 'The name of the variable it was stored in', correct: false, because: 'React never sees your variable names.' },
      { text: 'Whether its state has changed', correct: false, because: 'State belongs to the component that React found, not the other way round.' },
    ] },
    { id: 'key-prop', kind: 'boolean', objective: 1, prompt: '`Row` can read its own key as `props.key`.', answer: false, because: 'The key is for React only. If the row needs the id, pass it as another prop as well.' },
    { id: 'new-rows', kind: 'scenario', objective: 1, prompt: 'People add rows to a table that have no id yet. What do you use as the key?', options: [
      { text: 'An id made in the handler that adds the row, such as `crypto.randomUUID()`', correct: true, because: 'It is made once, stored with the row, and stays the same from then on.' },
      { text: 'The index', correct: false, because: 'It works until a row is removed or moved.' },
      { text: '`crypto.randomUUID()` in the `map`', correct: false, because: 'That makes a new id at every render, which is the same as `Math.random()`.' },
      { text: 'Nothing. React makes one', correct: false, because: 'Without a key, React uses the index, and warns.' },
    ] },
  ],

  challenge: {
    title: 'A reading list that knows its books', kind: 'fix', objective: 1,
    brief: 'A ranking of books has a note for each book and an editor for the chosen one. Notes jump to the wrong book when one is removed or moved, and the editor loses its draft when the list changes. Make every piece of state belong to the right book.',
    instructions: [
      'A note stays with its book when a book above it is removed, and when the book moves up.',
      'A book added at the top starts with an empty note. The others keep theirs.',
      'Renaming a book keeps its note.',
      'The editor starts fresh when another book is chosen, and keeps its draft while the list changes.',
      'Keep the labels and buttons as they are. The checks look for them.',
    ],
    hints: [
      'Two kinds of state are lost: the notes in the rows, and the draft in the editor. Each has its own cause.',
      'Look at the key of each `Row`. What happens to it when the book above is removed? What would stay the same?',
      'Look at where `Editor` is defined. A function made during each render is a new type each time.',
      'Use `book.id` as the key of each row. Move `Editor` out of `Ranking`, give it the chosen book’s id as its key, and pass it a function to save.',
    ],
    starter: ['challenge/starter/ranking.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/ranking.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Two keys, and one move. The rows are known by their book, so their notes go wherever the books go. The editor is a component of its own, kept while the list changes, and new for each book.' },
      { type: 'code', sample: 'challenge/solution/ranking.tsx', marks: [26, 30] },
      { type: 'prose', text: 'A key from the title would have passed most checks, and failed the last: a new title is a new key, and the note was gone. Only an id stays the same whatever happens to the book.' },
    ],
  },

  references: [
    { title: 'React: Preserving and resetting state', url: 'https://react.dev/learn/preserving-and-resetting-state' },
    { title: 'React: Rendering lists', url: 'https://react.dev/learn/rendering-lists' },
    { title: 'React: Fragment', url: 'https://react.dev/reference/react/Fragment' },
    { title: 'MDN: crypto.randomUUID()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID' },
  ],
}
