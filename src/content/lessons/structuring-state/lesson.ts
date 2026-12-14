import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'structuring-state',
  cast: { square: ['Thread'], ring: ['posts'], circle: ['Post'], triangle: ['replyIds'], bar: ['closed'] },

  recap: {
    idea: 'Give state a shape that makes changes easy: what changes together in one value, nested data as a flat table of ids, and what the screen does apart from the data.',
    sample: 'recap.tsx',
    use: ['Data that is nested, such as replies, folders or comments', 'Many handlers change the same values', 'Fresh data arrives, and the page must keep what people opened or chose'],
    avoid: ['The data is a short list that you only show', 'Nothing is ever changed deep inside it'],
    remember: [
      'Values that always change together belong in one object. Values that change apart belong in separate states.',
      'In a table, a post lists the ids of its replies, not the replies.',
      'Open, closed and chosen are about the screen. Keep them in a `Set` of ids, next to the data.',
      'Copy a `Set` before you change it. React compares the old value with the new one.',
      'A flat table makes changes simpler. It does not make a render smaller.',
    ],
  },

  discover: [
    { type: 'prose', text: 'Your team discusses its releases in a thread. People write `posts`, and reply to each other, and to replies. The server sends the thread as it looks: each post with its replies inside it.' },
    { type: 'prose', text: 'So the state looks like that too. It seems the natural choice.' },
    { type: 'evolution', steps: [
      { label: '1. Replies inside posts', note: 'A like has to find the post first. `update` walks through every level, and copies every post on the way, because a post can only change if its parent changes too. It works.', sample: 'thread-1.tsx', marks: [7, 7] },
      { label: '2. Hide the replies', note: 'Long threads get a button that hides the replies of a post. You store `closed` in the post, and use the walk again. Editing and deleting would each need it too.', sample: 'thread-2.tsx', marks: [10, 10] },
      { label: '3. New posts arrive', note: 'A button loads the newer thread from the server. It replaces the posts, and with them every `closed`. **All the replies you hid are back**, and nobody sees an error.', sample: 'thread-3.tsx', marks: [14, 14] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Every change is a search.** To like, edit or delete a post, you first walk down to it. Each feature writes its own walk.',
      '**Small changes copy a lot.** A like for one reply makes a new object of every post in the thread.',
      '**Two kinds of value share one object.** What the server knows and what this screen is showing are mixed, so new data overwrites what people did.',
    ] },
    { type: 'prose', text: 'None of these bugs is in a single line. They come from the **shape** of the state. A different shape would not have them.' },
  ],

  concept: [
    { type: 'prose', text: 'React does not care what your state looks like. You do: the shape decides how many lines each change takes, and which mistakes are possible. Ask three questions about it.' },
    { type: 'table', head: ['Question', 'If yes'], rows: [
      ['Do two values always change together?', 'Put them in one object'],
      ['Is the data nested?', 'Store it as a flat table, linked by ids'],
      ['Is it about the screen rather than the data?', 'Keep it in a state of its own'],
    ] },
    { type: 'heading', text: 'Group what changes together' },
    { type: 'prose', text: 'A reply always has a post it answers and a text. If these are two states, a click on another post keeps the old text. As one object, a new reply starts with an empty text, and there is no text without a post.' },
    { type: 'code', sample: 'reply-box.tsx', marks: [3, 6] },
    { type: 'prose', text: 'Values that change **apart** belong in separate states, such as the posts and what somebody is typing. Then changing one can never undo the other.' },
    { type: 'heading', text: 'Flatten what is nested' },
    { type: 'prose', text: 'Store each post once, under its id, all at the same level. A post does not contain its replies any more. It lists their ids in `replyIds`. Databases have done this for a long time, and call it **normalizing**.' },
    { type: 'code', sample: 'flat.ts', marks: [5, 10] },
    { type: 'prose', text: 'Now a like for a reply to a reply needs no walk, because `posts[id]` finds any post at once. Only that post and the table are new. The other posts stay the very same objects.' },
    { type: 'table', head: ['To do this', 'Nested', 'Flat'], rows: [
      ['Find a post', 'Walk through every level', '`posts[id]`'],
      ['Change one post', 'Copy every post on the way', 'Replace one entry'],
      ['Draw the thread', 'Draw the replies inside each post', 'Draw the post for each id in `replyIds`'],
      ['Move a reply', 'Find it, remove it, find the new parent, add it', 'Change two lists of ids'],
    ] },
    { type: 'heading', text: 'Keep the screen apart from the data' },
    { type: 'prose', text: 'Which replies are hidden says nothing about the posts. It is about **this screen**. Keep the ids in a `Set` of their own, `closed`. The server can send new posts as often as it likes: `closed` is not part of them.' },
    { type: 'prose', text: 'The same goes for what is chosen, open, selected or being edited. Store the ids, beside the data, never inside it.' },
    { type: 'callout', title: 'Can two values say different things?', text: 'Then they should be one. A form that is “sending” and “sent” at the same time needs one `status`, and not two yes-or-no values. **Building Forms** and **Conditional Rendering** show that in detail.' },
    { type: 'callout', title: 'Pattern or API?', text: 'There is nothing to import. Structuring state is a **state technique**. React’s documentation describes the same rules under “choosing the state structure”.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['A change to any post is one step, at any depth', 'Drawing the thread follows ids, which takes a moment to read'],
      ['Fresh data keeps what people opened and chose', 'Deleting a post means deleting its replies too'],
      ['Functions that change the table can be tested without React', 'A step at the start: the server’s tree has to be flattened'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Derived State** removes values that follow from others. Do that first: there is less to structure.',
      '**Where State Lives** decides which component owns the values.',
      '**State Basics** shows how to change objects and lists without touching the old ones.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'One value for a reply', sample: 'reply-box.tsx',
      notes: [
        { lines: [6, 6], text: '`null` means nobody is replying. Otherwise there is a post and a text, always both.' },
        { lines: [10, 10], text: 'A new reply is a new object, so the text of the last one cannot stay behind.' },
        { lines: [17, 17], text: 'Cancelling is one value as well.' },
      ],
    },
    {
      stage: 'improved', title: 'A table instead of a tree', sample: 'flat.ts',
      notes: [
        { lines: [1, 2], text: 'A post knows the ids of its replies. `Posts` is the table, with a post for each id.' },
        { lines: [6, 6], text: 'The thread begins with the post called `root`. Every reply, at any depth, is one entry below it.' },
        { lines: [20, 23], text: 'A like makes a new table with one new entry. There is no search, and nothing else is copied.' },
      ],
    },
    {
      stage: 'recommended', title: 'Keep the screen apart', sample: 'thread.tsx',
      notes: [
        { lines: [5, 6], text: 'Two states: the data, and the ids of hidden replies. They change apart, so they are apart.' },
        { lines: [9, 14], text: 'A new `Set` each time. Changing the old one would leave React with nothing to compare.' },
        { lines: [18, 18], text: 'New posts replace the table, and only the table.' },
        { lines: [27, 29], text: '`Post` finds its post by id, and draws nothing if there is none. Whether its replies are hidden comes from `closed`.' },
      ],
    },
    {
      stage: 'typescript', title: 'Functions for the table', sample: 'replies.ts',
      notes: [
        { lines: [1, 3], text: 'A name for the ids makes the types say what they hold: `PostId[]` is a list of ids, not of posts.' },
        { lines: [7, 8], text: 'An id can point nowhere, for example after a delete. With the option `noUncheckedIndexedAccess`, TypeScript knows that `posts[parentId]` may be `undefined`, and makes you decide what happens then.' },
        { lines: [9, 13], text: 'A new reply touches exactly two entries. TypeScript checks that the new post has every field.' },
        { lines: [17, 20], text: 'Deleting a post also deletes everything below it. `family` lists those ids.' },
      ],
    },
    {
      stage: 'real-world', title: 'Flatten what the server sends', sample: 'normalize.ts',
      notes: [
        { lines: [4, 4], text: 'The server sends a tree. That is fine for sending, and inconvenient for changing.' },
        { lines: [9, 13], text: 'Each post becomes an entry, and its replies become ids. Then the same happens to each reply.' },
        { lines: [6, 7], text: 'Do it once, when the data arrives. Everything after that works with the table only.' },
      ],
    },
  ],

  playground: {
    files: ['thread.tsx', 'flat.ts'], entry: 'thread.tsx', component: 'Thread',
    tryThis: [
      'Hide the replies to the first reply, then load the new posts. Are they still hidden?',
      'Add a “Delete” button to each post. Which entries have to go?',
      'Count all the likes in the thread. Do you need to walk through the levels?',
      'Put `closed` inside each post instead, and load the new posts again. What happens?',
    ],
  },

  applications: [
    { title: 'Comments, chats and forums', why: 'Replies to replies, at any depth. A table of messages and lists of ids make editing, deleting and liking one line each.' },
    { title: 'Data from a server', why: 'APIs often send nested JSON. Flatten it once, when it arrives, and the rest of the page works with ids.', sample: 'normalize.ts' },
    { title: 'Boards and sortable lists', why: 'A column lists the ids of its cards. Moving a card changes two lists, and the card itself stays where it is in the table.' },
    { title: 'Selections and open panels', why: 'Selected rows, open folders and expanded sections. Keep them as a `Set` of ids, so new data never closes or clears them.' },
  ],

  mistakes: [
    { title: 'Deleting a post, and leaving its replies', kind: 'implementation', wrong: 'mistake-orphans-wrong.tsx', right: 'mistake-orphans-right.tsx', why: 'The first reply is gone, and the page still counts two replies. Its own reply is still in the table, and nothing can reach it. In a table, a post’s replies are not inside it, so deleting it does not delete them. Delete its whole family.' },
    { title: 'Changing a Set in place', kind: 'implementation', wrong: 'mistake-set-wrong.tsx', right: 'mistake-set-right.tsx', why: 'The click adds the id, and the button still says “Close”. It is the same `Set` as before, so React sees no change. The next like shows “Closed”, which makes the bug hard to find. Make a new `Set` from the old one.' },
    { title: 'Taking the order from the keys', kind: 'assumption', wrong: 'mistake-order-wrong.tsx', right: 'mistake-order-right.tsx', why: 'The messages came as 205, 87 and 1003, and the page shows the second one first. JavaScript lists keys that look like numbers in **numerical** order, whatever order they were added in. A table finds things. Keep the order in a list of ids.' },
    { title: 'One object for the whole page', kind: 'maintainability', wrong: 'mistake-one-object-wrong.tsx', right: 'mistake-one-object-right.tsx', why: 'Somebody types a reply while the new posts load. When they arrive, the reply is gone: `refresh` copied the whole page from before the typing. Posts and draft change apart, so give them separate states. An updater function would also help here, but separate states make the mistake impossible.' },
    { title: 'A table for a short list', kind: 'overengineering', wrong: 'mistake-table-wrong.tsx', right: 'mistake-table-right.tsx', why: 'Three labels that are only shown do not need ids, a table and a type cast. Nothing changes deep inside them. A table is for data that is nested or changed often.' },
    { title: 'Hiding replies without saying so', kind: 'accessibility', wrong: 'mistake-hidden-wrong.tsx', right: 'mistake-hidden-right.tsx', why: 'A screen reader announces “minus, button”, and nothing about what it does or whether the replies are visible. Say what the button shows and how many, and give it `aria-expanded`.' },
  ],

  assessment: [
    { id: 'find', kind: 'identify', objective: 1, prompt: 'Which shape finds a post by its id without searching?', options: [
      { text: 'An object with each post under its id', correct: true, because: '`posts[id]` goes straight to the post, at any depth of the thread.' },
      { text: 'Posts with their replies inside them', correct: false, because: 'To find a reply, you have to walk through every level.' },
      { text: 'One list of all posts, each with the id of its parent', correct: false, because: 'It is flat, which helps. But finding a post still goes through the list.' },
      { text: 'A list of ids, without the posts', correct: false, because: 'The ids give the order. They do not hold the posts.' },
    ] },
    { id: 'two-states', kind: 'predict', objective: 0, prompt: 'Someone clicks “Reply to Ada”, types “Hi Ada”, and then clicks “Reply to Bea”. What does the page say?', sample: 'question-two-states.tsx', options: [
      { text: 'To Bea: Hi Ada', correct: true, because: 'The post and the text are two states, and only one changed. The text for Ada is now a reply to Bea.' },
      { text: 'To Bea:', correct: false, because: 'Nothing empties the text. That would need one object for the reply, or a second line in each handler.' },
      { text: 'To Ada: Hi Ada', correct: false, because: 'The click on “Reply to Bea” sets `to`.' },
      { text: 'To : Hi Ada', correct: false, because: '`to` was set twice, and the second value was Bea.' },
    ] },
    { id: 'faster', kind: 'boolean', objective: 1, prompt: 'After a like, a flat table makes React run fewer components than nested replies would.', answer: false, because: 'The component that owns the state runs again, and so does every component inside it. A flat table makes the change simpler. Making renders smaller is a different technique.' },
    { id: 'inbox', kind: 'spot-bug', objective: 2, prompt: 'After “Refresh”, every open mail is closed again. Which line keeps something about the screen inside the data?', sample: 'question-inbox.tsx', line: 9, because: '`open` is written into the mails, and `refresh` replaces the mails. Keep the ids of open mails in a `Set` of their own.' },
    { id: 'server', kind: 'scenario', objective: 1, prompt: 'The server sends folders with files and folders inside them. People rename, move and delete files. What do you store?', options: [
      { text: 'A table of folders and files by id, made once when the data arrives', correct: true, because: 'Each change is then one or two entries, at any depth.' },
      { text: 'The tree as it arrives, with a function that walks through it for each change', correct: false, because: 'It works, and every new feature needs a walk of its own.' },
      { text: 'The tree, and a table as well, for finding things', correct: false, because: 'Then there are two copies of each file, and they will disagree.' },
      { text: 'The tree, and a table worked out from it in every render', correct: false, because: 'A table worked out while rendering cannot be changed. The changes have to go into the tree again.' },
    ] },
    { id: 'together', kind: 'single', objective: 0, prompt: 'When should two values be one object in state?', options: [
      { text: 'When they always change together, such as the start and end of a selection', correct: true, because: 'One update then changes both, and they cannot get out of step.' },
      { text: 'When the same component uses them', correct: false, because: 'Values that change apart are easier to keep apart. Changing one should not mean copying the other.' },
      { text: 'When they are shown next to each other', correct: false, because: 'Where values appear says nothing about how they change.' },
      { text: 'Always. Fewer states are better', correct: false, because: 'One object for everything means that every change copies everything, and can undo another one.' },
    ] },
    { id: 'hidden', kind: 'boolean', objective: 2, prompt: 'Whether the replies to a post are hidden belongs in the post, next to its text and likes.', answer: false, because: 'It is about this screen, not about the post. Inside the post, it is lost whenever new data arrives.' },
    { id: 'player', kind: 'scenario', objective: 0, prompt: 'A video player has two states, `isPlaying` and `isPaused`. Sometimes both are true. What do you change?', options: [
      { text: 'Use one state, such as `status`, with the value “playing” or “paused”', correct: true, because: 'One value cannot say two things at once.' },
      { text: 'Set the other one to false in every handler', correct: false, because: 'Each new handler has to remember it. The shape still allows the mistake.' },
      { text: 'Put both in one object', correct: false, because: 'The object can still hold two values that disagree.' },
      { text: 'Add an effect that corrects them', correct: false, because: 'Until it runs, the player shows both. And the effect hides the cause.' },
    ] },
  ],

  challenge: {
    title: 'A board that keeps its place', kind: 'refactor', objective: 1,
    brief: 'A sprint board keeps its columns as the server sends them: each column with its cards inside it. Moved cards appear twice. The chosen card changes when new cards arrive, and open notes close. Give the state a shape in which these mistakes are hard to make.',
    instructions: [
      'Each column shows its cards in order, and its heading counts them, such as “To do (2)”.',
      '“Move … to …” puts a card at the end of the next column, and takes it out of the old one.',
      'Renaming the chosen card changes its title in the column and in the heading.',
      'The chosen card stays chosen when it moves, and when new cards arrive.',
      'Notes that are open stay open when new cards arrive. Only those.',
      'Keep the buttons and labels as they are. The checks look for them.',
    ],
    hints: [
      'Which values are data from the server, and which are about this screen? Load the latest, and see what is lost.',
      'The chosen card is remembered as a place: a column and a position. Places change. What does not change?',
      'Store the chosen card’s id, and the ids of open notes in a `Set`. Neither belongs in the data.',
      'Flatten the columns once: a table of cards by id, and each column with a list of `cardIds`. A move then removes an id from one list and adds it to the end of the next.',
    ],
    starter: ['challenge/starter/board.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/board.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Three states, each of one kind: the board from the server, the id of the chosen card, and the ids of open notes. Loading replaces only the first.' },
      { type: 'code', sample: 'challenge/solution/board.tsx', marks: [9, 17] },
      { type: 'prose', text: 'The checks can only see what the board does. A careful nested version could pass them too. The flat one passes because the mistakes have nowhere to happen: there is no place to forget, and no copy to update.' },
    ],
  },

  references: [
    { title: 'React: Choosing the state structure', url: 'https://react.dev/learn/choosing-the-state-structure' },
    { title: 'React: Updating objects in state', url: 'https://react.dev/learn/updating-objects-in-state' },
    { title: 'Redux: Normalizing state shape', url: 'https://redux.js.org/usage/structuring-reducers/normalizing-state-shape' },
  ],
}
