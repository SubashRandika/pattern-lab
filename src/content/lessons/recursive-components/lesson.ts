import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'recursive-components',
  cast: { frame: ['Tree'], square: ['Item', 'src', 'pages', 'app.tsx', 'blog', 'home.tsx', 'readme.md'], circle: ['children'], ring: ['open'] },

  recap: {
    idea: '`Item` shows one entry, and renders an `Item` for each of its `children`. It works for any depth, and ends where there are no `children`.',
    sample: 'recap.tsx',
    use: ['Data that looks the same at every level: folders, replies, categories', 'You do not know how deep it goes'],
    avoid: ['The levels look or act differently. Give each its own component', 'There are always two levels. Use a list in a list'],
    remember: [
      'Every branch needs an end: an entry without `children`.',
      'Keys must differ among siblings, not in the whole tree.',
      'A closed folder that is left out forgets what was `open` in it.',
      'Nest the lists. Indenting alone tells a screen reader nothing.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a small code viewer. On the left, it shows the files of a project. The first projects have only files, so you draw a list. Then somebody opens a project with folders.' },
    { type: 'evolution', steps: [
      { label: '1. Files', note: 'One list, one `map`. The folder `src` looks like a file, because nothing here knows about folders.', sample: 'tree-1.tsx', marks: [6, 6] },
      { label: '2. Folders', note: 'A folder has files in it, so there is a second list inside the first one. It is the same code with other names.', sample: 'tree-2.tsx', marks: [9, 13] },
      { label: '3. Folders in folders', note: 'And a third one, for `src/pages`. But `src/pages/blog` has a file as well. It is **not on the page, and nothing says so**: `blog` looks like an empty file.', sample: 'tree-3.tsx', marks: [14, 18] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**You choose a depth, and the data does not care.** Whatever number you stop at, some project goes one further.',
      '**What is missing is missing in silence.** There is no error, only a file that nobody can find.',
      '**Every change is made once for each level.** An icon, a button or a repair has to go into all three copies.',
      '**You run out of names.** After `grandchild`, what do you call the next one?',
    ] },
    { type: 'prose', text: 'Look at the three lists. Each shows a name, and then the list inside it. If one component could do that for one entry, who should draw the list inside?' },
  ],

  concept: [
    { type: 'prose', text: 'A **recursive component** renders itself. It shows one entry, and for everything inside that entry it uses the same component again. The data decides how often that happens.' },
    { type: 'heading', text: 'The tree again' },
    { type: 'code', sample: 'tree-basic.tsx', marks: [3, 14] },
    { type: 'prose', text: 'This is shorter than the version with three levels, and it shows every level there is. `Item` does not know how deep it is, and it does not need to.' },
    { type: 'heading', text: 'Three things it needs' },
    { type: 'table', head: ['Part', 'What it does', 'In the tree'], rows: [
      ['One entry', 'Shows what every entry has', 'The name'],
      ['The same again', 'Hands each entry inside to the same component', '`<Item entry={child} />`'],
      ['An end', 'Renders nothing more when there is nothing inside', 'A file has no `children`'],
    ] },
    { type: 'callout', title: 'Pattern or API?', text: 'A function that calls itself is an old idea, and React has no special support for it. Using it for components is a **component pattern**. Inside `Item`, the tag `<Item />` is only a description, as everywhere else. React runs it afterwards.' },
    { type: 'heading', text: 'What React makes of it' },
    { type: 'list', items: [
      '**Every entry has its own `Item`**, with its own state. When one folder is `open`, the folder next to it can be closed.',
      '**Only the branch that changes runs.** Opening a folder runs its `Item` and the ones it renders. The rest of the tree is not touched.',
      '**Keys are about siblings.** `index.ts` can be in every folder. Two entries may not have the same key in the **same** list.',
      '**What is left out is forgotten.** Close a folder, and React removes every `Item` in it, with its state.',
    ] },
    { type: 'heading', text: 'When to use it' },
    { type: 'table', head: ['A good fit', 'Not worth it'], rows: [
      ['Each level has the same shape: an entry with entries inside', 'A page with sections, and links in each section: two different things'],
      ['The depth is not known', 'Always two levels, and they stay that way'],
      ['Files, replies, categories, teams, menus in menus', 'A long flat list'],
    ] },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Any depth, with one component', 'Code that can be read from top to bottom'],
      ['One place for every change', 'A level that looks different needs a question in the component'],
      ['State for each entry, without any extra work', 'An overview: no single place knows what is open, unless you build one'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Structuring State** shows how to store a tree that people change. You can keep it flat, and still draw it like this.',
      '**Keys and Identity** explains why a removed `Item` forgets its state.',
      '**List Virtualization** helps when thousands of entries are open at once.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'A component that renders itself', sample: 'tree-basic.tsx',
      notes: [
        { lines: [6, 6], text: 'What every entry has in common. An icon or a link would go here, once.' },
        { lines: [7, 7], text: 'The end. A file has no `children`, so nothing more is rendered.' },
        { lines: [9, 9], text: '`Item` inside `Item`. The key has to be different only within this list.' },
      ],
    },
    {
      stage: 'improved', title: 'Folders that open', sample: 'tree.tsx',
      notes: [
        { lines: [5, 5], text: 'Each `Item` has an `open` of its own.' },
        { lines: [6, 6], text: 'A file ends the branch. The hook stays above this line, because hooks must run every time.' },
        { lines: [10, 10], text: 'A real button, so the keyboard works. `aria-expanded` says whether the folder is open.' },
        { lines: [11, 15], text: 'The list inside is made only when it is wanted. A large project costs no more than what is open.' },
      ],
    },
    {
      stage: 'recommended', title: 'Remember what is open, at the top', sample: 'tree-paths.tsx',
      notes: [
        { lines: [24, 29], text: 'One set with the paths of all open folders. Now a folder can be closed without losing what was open in it, and the set can be saved.' },
        { lines: [15, 15], text: 'Each entry hands its own path down, and every `Item` adds its name to it. Names repeat, and paths do not.' },
        { lines: [32, 32], text: '“Close all” is one line. With the state in every `Item`, it would not be possible. In return, each click now runs the whole tree that is open.' },
      ],
    },
    {
      stage: 'typescript', title: 'A tree for any data', sample: 'tree-generic.tsx',
      notes: [
        { lines: [3, 8], text: '`T` is the type of one entry. The caller says how to find its key and what is inside it, and how to show it.' },
        { lines: [11, 11], text: 'Here the end is an empty list. It also means that there is never an empty `<ul>` on the page.' },
        { lines: [17, 17], text: 'The component calls itself with the next list, and the same three functions.' },
      ],
    },
    {
      stage: 'real-world', title: 'Search in a tree', sample: 'tree-search.tsx',
      notes: [
        { lines: [6, 12], text: 'A function for the data has the same three parts. It returns a smaller tree, with the folders that lead to a match.' },
        { lines: [8, 8], text: 'When a folder itself matches, everything in it is kept.' },
        { lines: [16, 16], text: 'The result follows from the text and the project, so it is worked out and not stored.' },
      ],
    },
  ],

  playground: {
    files: ['tree.tsx', 'files.ts'], entry: 'tree.tsx', component: 'App',
    tryThis: [
      'Add a folder with a folder in it to `files.ts`. Did you have to change `Item`?',
      'Show how many entries a folder has, next to its name.',
      'Open `src` and `pages`, close `src`, and open it again. What happened to `pages`?',
      'Change `{open && …}` to `<ul hidden={!open}>`. What happens to `pages` now, and what does it cost?',
    ],
  },

  applications: [
    { title: 'Comments with replies', why: 'A reply is a comment, and can have replies. One `Comment` shows all of them. Many products stop indenting after a few levels, because a phone runs out of width, and link to the rest.' },
    { title: 'Menus and tables of contents', why: 'The menu of a documentation site has pages in pages. The current page can open every level above it, when the open ones are kept at the top.', sample: 'tree-paths.tsx' },
    { title: 'Teams and categories', why: 'A team has teams, and a category has categories. With a tree for any data, each screen only says how one entry looks.', sample: 'tree-generic.tsx' },
    { title: 'Data viewers', why: 'JSON is recursive by itself: a list or an object can hold more of them. Developer tools show it in this way. The type and the component have the same shape.', sample: 'json-view.tsx' },
  ],

  mistakes: [
    { title: 'Trusting that every branch ends', kind: 'assumption', wrong: 'mistake-cycle-wrong.tsx', right: 'mistake-cycle-right.tsx', why: 'Somebody moved “Sale” into one of its own categories. Now the data goes round in a circle. React does not stop it and shows no error: it keeps making `Item`s, and **the page freezes**. If people can edit the tree, remember the way down, and stop at an entry that is already on it.' },
    { title: 'Remembering folders by their name', kind: 'implementation', wrong: 'mistake-name-wrong.tsx', right: 'mistake-name-right.tsx', why: 'Open “may” in 2025, and “may” in 2026 opens too. A name is enough for a key, which only has to differ in its own list. A set for the whole tree needs something that differs in the whole tree: an id, or the path.' },
    { title: 'Indenting without nesting', kind: 'accessibility', wrong: 'mistake-indent-wrong.tsx', right: 'mistake-indent-right.tsx', why: 'It looks like a tree, but it is a row of lines with spaces in front. With a list in a list item, a screen reader can say that there is a list inside, and how many entries it has. Indent the nested list with CSS.' },
    { title: 'Hiding instead of leaving out', kind: 'performance', wrong: 'mistake-hidden-wrong.tsx', right: 'mistake-hidden-right.tsx', why: 'The folders look closed, but every entry of the project has been made, down to the last file. In a small tree this is fine, and it keeps what was open. In a large one, the first screen pays for everything. Leave closed folders out, and keep what is open at the top.' },
    { title: 'A memo that stops at the first level', kind: 'performance', wrong: 'mistake-memo-wrong.tsx', right: 'mistake-memo-right.tsx', why: 'Both look memoized. But inside `memo(function Item …)`, the name `Item` means the function itself, **without** `memo`. Change one name at the top, and the whole tree runs. Give the function another name, so that `Item` inside it is the memoized one.' },
    { title: 'One component for things that differ', kind: 'overengineering', wrong: 'mistake-menu-wrong.tsx', right: 'mistake-menu-right.tsx', why: 'A section has a heading, and a link has an address. They share nothing but a title, so the component has to ask how deep it is. When you see `depth === 1`, the levels are not the same thing. Write two components, or a list in a list.' },
  ],

  assessment: [
    { id: 'shape', kind: 'identify', objective: 0, prompt: 'For which of these is a recursive component the right tool?', options: [
      { text: 'Comments, where every reply can have replies', correct: true, because: 'A reply has the same shape as a comment, and nobody knows how deep a discussion goes.' },
      { text: 'A year, with months, and days in each month', correct: false, because: 'There are always three levels, and a month does not look like a day.' },
      { text: 'A list of 10,000 orders', correct: false, because: 'It is long, not deep. An order has no orders in it.' },
      { text: 'A form with five steps', correct: false, because: 'The steps come one after another, and not inside each other.' },
    ] },
    { id: 'menu', kind: 'scenario', objective: 0, prompt: 'The footer of a site has four columns. Each has a heading, and links below it. It has been like this for years. How do you build it?', options: [
      { text: 'A `Column` with a heading and a list of links', correct: true, because: 'Two levels that are different things. Two simple pieces are easier to read than one that asks where it is.' },
      { text: 'A recursive `FooterItem`, in case there are more levels later', correct: false, because: 'It would have to ask how deep it is at once, and prepares for something that nobody has asked for.' },
      { text: 'A recursive `FooterItem` with a `depth` of at most 2', correct: false, because: 'A fixed depth is a sign that the levels are known. Then they can be written down.' },
      { text: 'Four components, one for each column', correct: false, because: 'The columns do have the same shape. One component and four sets of data are enough.' },
    ] },
    { id: 'end', kind: 'single', objective: 1, prompt: 'What makes the recursion of `Item` come to an end?', options: [
      { text: 'An entry without `children`, for which it renders no further `Item`', correct: true, because: 'The data ends, and the component has nothing to hand on.' },
      { text: 'React, which stops at a certain depth', correct: false, because: 'React goes on for as long as there is something to render. Data that contains itself freezes the page.' },
      { text: 'The key, which must not appear twice', correct: false, because: 'Keys are compared only within one list. They do not stop anything.' },
      { text: 'The state `open`, which starts as `false`', correct: false, because: 'It delays the rest until somebody opens it. The version without state ends as well.' },
    ] },
    { id: 'echo', kind: 'predict', objective: 1, prompt: 'What does `App` show?', sample: 'question-echo.tsx', options: [
      { text: '3 2 1 1 2 3', correct: true, because: 'Each `Echo` shows its number, then everything inside it, and then its number again. The innermost one shows nothing.' },
      { text: '3 2 1', correct: false, because: 'The number is also there after the inner `Echo`.' },
      { text: '3 3 2 2 1 1', correct: false, because: 'The inner `Echo` is between the two numbers, and not after them.' },
      { text: '3 2 1 0 1 2 3', correct: false, because: 'For 0, the component returns `null`, so there is no 0 on the page.' },
    ] },
    { id: 'keys', kind: 'boolean', objective: 1, prompt: 'Two folders each have a file called `index.ts`. With the name as the key, React mixes the two files up.', answer: false, because: 'They are in different lists. A key has to be different only among the entries of the same list.' },
    { id: 'count', kind: 'spot-bug', objective: 1, prompt: 'There are three photos, two folders down, but the page says 1. Which line stops too early?', sample: 'question-files.tsx', line: 7, because: 'For a folder in the folder, it takes the number of entries and does not look inside them. Call `countFiles(child)` for every child: for a file, it returns 1.' },
    { id: 'again', kind: 'predict', objective: 2, prompt: 'The user opens `src`, and then `pages` inside it. They close `src`, and open it again. What do they see?', sample: 'tree.tsx', options: [
      { text: '`pages`, closed', correct: true, because: 'Closing `src` removed the `Item` of `pages`, and its state with it. The new one starts closed.' },
      { text: '`pages`, open as before', correct: false, because: 'That needs a place that remembers it while `pages` is not on the page, such as a set at the top.' },
      { text: '`pages`, open, and `blog` open as well', correct: false, because: 'Nobody opened `blog`, and nothing opens by itself.' },
      { text: 'Nothing. `src` has lost its `children`', correct: false, because: 'The entries are data, and data does not change when a folder closes.' },
    ] },
    { id: 'reload', kind: 'scenario', objective: 2, prompt: 'The viewer should open the same folders again after the page is reloaded. Where do you keep what is open?', options: [
      { text: 'In the component above the tree, as a set of paths', correct: true, because: 'One value describes the whole tree, so it can be saved and read back. Each `Item` asks whether its path is in it.' },
      { text: 'In every `Item`, which saves its own state', correct: false, because: 'Hundreds of entries would each write and read on their own, and removed ones leave their values behind.' },
      { text: 'In the entries, as `entry.open = true`', correct: false, because: 'That changes data that React has been given, and React does not notice it.' },
      { text: 'In a set of folder names', correct: false, because: 'Names repeat. Opening one folder would open every other one with the same name.' },
    ] },
  ],

  challenge: {
    title: 'Categories that go all the way down', kind: 'refactor', objective: 1,
    brief: 'A shop shows its categories as a list that opens. It was written for two levels, and only one category can be open at a time. The shop has grown, and “Boots” is nowhere to be found. Make it work for any depth.',
    instructions: [
      'Keep `Categories({ categories })`. Show every category with its name and a number in brackets, such as “Shoes (12)”, and put each list inside the list item of its category.',
      'A category with something inside is a button that opens and closes it. It starts closed, and has `aria-expanded`. One with nothing inside is plain text.',
      'Each category opens for itself. Several can be open, and two with the same name do not affect each other.',
      'The number counts the products of the category and of everything inside it, at every depth.',
      'What is inside a closed category is not made until it is opened.',
    ],
    hints: [
      'Two things repeat at every level: a list of categories, and one category. Make a component for one category. What does it render for the list inside it?',
      'Give each category its own `useState(false)`. Then nobody has to remember which of them is open.',
      'The number is recursive as well, and needs no component. The total of a category is its own `products`, and the total of each child.',
      'Write `Item({ category })`. It returns `<li>{label}</li>` when `children` is missing or empty. Otherwise it shows the button, and `{open && <Categories categories={children} />}`.',
    ],
    starter: ['challenge/starter/categories.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/categories.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Here **two components take turns**: `Categories` draws a list, and each `Item` in it draws a `Categories` for what is inside. It is the same idea as a component that renders itself, and the list is written only once.' },
      { type: 'code', sample: 'challenge/solution/categories.tsx', marks: [12, 23] },
      { type: 'prose', text: '`total` has the same shape: its own products, and the total of everything inside. It ends at a category without `children`.' },
      { type: 'code', sample: 'challenge/solution/categories.tsx', marks: [5, 5] },
    ],
  },

  references: [
    { title: 'React: Rendering lists', url: 'https://react.dev/learn/rendering-lists' },
    { title: 'React: Preserving and resetting state', url: 'https://react.dev/learn/preserving-and-resetting-state' },
    { title: 'React: memo', url: 'https://react.dev/reference/react/memo' },
    { title: 'WAI-ARIA: Disclosure pattern', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/' },
  ],
}
