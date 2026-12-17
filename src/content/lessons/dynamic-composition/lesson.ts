import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'dynamic-composition',
  cast: { frame: ['App'], square: ['Page'], circle: ['blocks'], triangle: ['Text', 'Quote', 'Audio'], bar: ['Fallback'], ring: ['kinds'] },

  recap: {
    idea: 'The data says which kinds of parts a page has. `Page` looks up a component for each in `kinds`, and uses `Fallback` for a kind that is not there.',
    sample: 'recap.tsx',
    use: ['Editors, users or a server decide what is on the page', 'The same kinds are shown in several places'],
    avoid: ['You know the parts while you write the code. Write JSX', 'The data would name any HTML element or any prop'],
    remember: [
      'Ask with `Object.hasOwn`. Every object also has a `constructor`.',
      'The `key` is the id from the data, so parts keep their state when they move.',
      'Save what a part **is**, never how it looks or what its component is called.',
      'Make components outside of components, also with a factory.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You build the website of a museum. Every exhibition has a page, and no two pages are alike. The editors write them in a tool of their own, from blocks: a text, a quote, another text. Your code gets a list of these blocks, and has to show them.' },
    { type: 'evolution', steps: [
      { label: '1. A switch', note: 'Two kinds of blocks, and one `case` for each. The editors can build any page from them, without a new release. This is a good start.', sample: 'page-1.tsx', marks: [5, 9] },
      { label: '2. And the same switch again', note: 'The editors need a preview, so there is a second `switch`. Then audio arrives. Somebody adds it to the preview and forgets the page. The editors see their audio guide, and **the visitors never do. There is no error.**', sample: 'page-2.tsx', marks: [15, 19] },
      { label: '3. The component from a list', note: 'One list for both, and the `switch` is gone. Then an editor tries a new block called “game”, which this version does not know. `kinds[\'game\']` is `undefined`, and React cannot render that. **One block takes the whole page down.**', sample: 'page-3.tsx', marks: [11, 12] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The page is not in the code.** You cannot read there what a visitor will see. It is decided later, by someone else.',
      '**Kinds grow on two sides.** The tool of the editors and your page are two programs, and one is always newer.',
      '**Every place that lists the kinds can forget one.** And a `switch` that ends in `null` does not tell.',
    ] },
    { type: 'prose', text: 'The list in step 3 was the right idea. What does it need, so that one strange block is not the end of the page?' },
  ],

  concept: [
    { type: 'prose', text: 'In **dynamic composition**, data decides which components make up a page, and in which order. The code no longer says “a text, then a quote”. It says how to find the component for whatever comes.' },
    { type: 'heading', text: 'The page again' },
    { type: 'code', sample: 'page.tsx', marks: [6, 17] },
    { type: 'prose', text: 'A new kind is one component and one entry in `kinds`. The preview and the page use the same list, so neither can forget it.' },
    { type: 'heading', text: 'How it works' },
    { type: 'list', items: [
      '**A component is a value.** You can keep it in an object, choose it and pass it on, like a number or a string.',
      '**A variable can be a tag.** `<Part />` renders the component that `Part` holds. The capital letter tells JSX to read the variable.',
      '**One place knows every kind.** Here it is `kinds`. Such a list is called a **registry**.',
      '**Something is ready for the rest.** Data from outside can always contain a kind that you have not heard of.',
    ] },
    { type: 'callout', title: 'Pattern or API?', text: 'This is a **component pattern**. It uses two older design patterns: a registry, where things are found by name, and a factory, which makes things on request. From React, it needs only that components are values.' },
    { type: 'heading', text: 'A component that is made by a function' },
    { type: 'prose', text: 'Sometimes several kinds differ only in a few fixed values. A **component factory** is a function that returns a component. Call it once for each kind, outside of every component. A factory called while rendering makes a new component every time, and **Keys and Identity** shows what that costs.' },
    { type: 'code', sample: 'factory.tsx', marks: [4, 8] },
    { type: 'prose', text: 'In most code, `<Notice title="Closed today" role="alert">` is simpler. A factory helps when something, such as a registry, asks for the component and not for an element.' },
    { type: 'heading', text: 'What to save' },
    { type: 'prose', text: 'Saved data lives longer than code. It may be read by next year’s design, by an app, or by a newsletter. So it should say what a part is, and leave the rest to the code that shows it.' },
    { type: 'table', head: ['In the data', 'In the code'], rows: [
      ['The kind: “quote”', 'The component, and its name'],
      ['The words, numbers and addresses', 'Classes, colours and sizes'],
      ['What it means: “important”', 'What that looks like'],
      ['The order, and an id for each part', 'Elements, and the level of headings'],
    ] },
    { type: 'heading', text: 'When to use it' },
    { type: 'table', head: ['A good fit', 'Something else is better'], rows: [
      ['Editors or users put pages together', 'Developers do: write JSX, where everyone can read the page'],
      ['A server sends a list of mixed things: events, results, messages', 'All things are of one kind: one component and `map`'],
      ['The same kinds appear in several places', 'There are two kinds, in one place: a condition is enough'],
    ] },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['New pages without new code', 'A page that can be read in the code'],
      ['One place for each kind, and one for the list', 'Types that hold everywhere: what comes from outside can always be wrong'],
      ['A page that survives what it does not know', 'Freedom for the editors: they have the kinds that exist, and no others'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Slot Pattern** also leaves places open, and the page fills them with JSX.',
      '**Keys and Identity** explains why parts keep their state when they move.',
      '**Code Splitting** loads a kind only where it is used.',
      '**Render Props** shows an error boundary. One around each block helps when a component itself fails.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'One list of kinds', sample: 'kinds-basic.tsx',
      notes: [
        { lines: [8, 8], text: 'The registry. The names on the left are those in the data.' },
        { lines: [12, 12], text: 'TypeScript cannot follow that a “quote” always meets `Quote`, so this line needs a type of your own. It is the only one.' },
        { lines: [13, 13], text: 'The fields of the block become props. The `key` comes from the data.' },
      ],
    },
    {
      stage: 'improved', title: 'An answer for every kind', sample: 'page.tsx',
      notes: [
        { lines: [4, 4], text: 'More honest than before: `kind` is any text, because it comes from another program.' },
        { lines: [14, 14], text: '`Object.hasOwn` finds only what you have put in. Write the lookup here, in place: the lint rules for hooks cannot look into a call such as `kinds.get(…)`, and report a component that is made while rendering.' },
        { lines: [8, 8], text: 'What a `Fallback` shows is a decision for the product. It should never be nothing **and** silence.' },
      ],
    },
    {
      stage: 'typescript', title: 'A list that cannot forget a kind', sample: 'kinds-typed.tsx',
      notes: [
        { lines: [5, 5], text: 'The block that belongs to a kind. For “quote”, it is the one with `by`.' },
        { lines: [7, 7], text: 'One component for every kind, each with the props of its own block. Add a kind to `Block`, and this object is an error until it has a component.' },
        { lines: [10, 10], text: 'TypeScript knows `title` and `minutes` here, without another type.' },
      ],
    },
    {
      stage: 'recommended', title: 'Let others bring kinds', sample: 'kinds-open.tsx',
      notes: [
        { lines: [15, 15], text: 'The kinds of the caller come in addition, and can replace a standard one.' },
        { lines: [26, 26], text: 'Only the children’s corner has games, so only it brings the component. Give a component that exists already. One written in this line would be a new one at every render.' },
        { lines: [27, 27], text: 'Visitors see nothing for an unknown kind. The editors see a warning, while they can still do something about it.' },
      ],
    },
    {
      stage: 'real-world', title: 'Load a kind when a page has it', sample: 'kinds-lazy.tsx',
      notes: [
        { lines: [7, 7], text: 'Few pages have a floor plan, and it brings a large library. With `lazy`, only those pages download it.' },
        { lines: [13, 13], text: 'Each block has a `Suspense` of its own. While the plan loads, the text around it is already there.' },
      ],
    },
  ],

  playground: {
    files: ['page.tsx'], entry: 'page.tsx', component: 'App',
    tryThis: [
      'Add a kind “game”: a button that counts how often it was clicked. How many places did you change?',
      'Click your game a few times, and then “Change the order”. Does it keep its number? Try it with the place in the list as the `key`.',
      'Replace the `Object.hasOwn` check with `kinds[block.kind]!`, and add a block of the kind “toString”.',
      'Give `App` a second `Page` with the same `blocks` and another list of kinds, such as one that shows only the first words.',
    ],
  },

  applications: [
    { title: 'Pages from an editor’s tool', why: 'News, shops and museums write pages in a content management system. It sends a list of blocks, and the website decides what each looks like.', sample: 'kinds-open.tsx' },
    { title: 'What has happened', why: 'A feed mixes sales, reviews and messages. Every entry has a kind and fields of its own, and all of them stand in one list.', sample: 'feed.tsx' },
    { title: 'Dashboards that people arrange', why: 'Each person chooses widgets and their order. The choice is saved as data, and has to work with next year’s widgets too.' },
    { title: 'Results of different kinds', why: 'A search finds people, places and documents. An assistant answers with a text, a table or a map. The server says which, and the page has a component for each.' },
  ],

  mistakes: [
    { title: 'Names that every object has', kind: 'implementation', wrong: 'mistake-every-key-wrong.tsx', right: 'mistake-every-key-right.tsx', why: '`?? Fallback` looks safe. But for a block called “constructor”, the object does have something: a function that every object gets from JavaScript. React takes it for a component, and the page stops. Ask whether the object **itself** has the name.' },
    { title: 'Letting the data choose any element', kind: 'assumption', wrong: 'mistake-any-tag-wrong.tsx', right: 'mistake-any-tag-right.tsx', why: 'It can show everything, and that is the problem. Saved props may contain `dangerouslySetInnerHTML`, and a tag may be an `<iframe>`. Then whoever can write data can run code on your page. Allow the kinds you know, and take only the fields you need.' },
    { title: 'Saving how it looks', kind: 'maintainability', wrong: 'mistake-look-wrong.tsx', right: 'mistake-look-right.tsx', why: 'The name of a component and its classes are now part of 400 saved pages. Rename `BigBlueQuote`, or make it green, and all of them have to be changed. The second version says what it is: a quote that is important.' },
    { title: 'Headings without a plan', kind: 'accessibility', wrong: 'mistake-heading-wrong.tsx', right: 'mistake-heading-right.tsx', why: 'Every title is an `h1`, so a page with three titles has three names. Screen readers use the levels to find their way. The order comes from the editors, but the outline has to come from you: `Page` draws the `h1`, and the blocks start below it.' },
    { title: 'Data for a page that never changes', kind: 'overengineering', wrong: 'mistake-fixed-wrong.tsx', right: 'mistake-fixed-right.tsx', why: 'The list is in the code, next to the components. Only developers change it, and they have to read three places to know what the page shows. This is JSX, written in a harder way.' },
  ],

  assessment: [
    { id: 'when', kind: 'identify', objective: 0, prompt: 'For which of these should data decide which components appear?', options: [
      { text: 'A start page that the marketing team puts together every week', correct: true, because: 'The parts and their order are decided outside the code, again and again.' },
      { text: 'A settings page with three sections', correct: false, because: 'Developers know the sections while they write the page. JSX says it best.' },
      { text: 'A list of 500 customers', correct: false, because: 'The data decides how many there are. But all are of one kind, so one component is enough.' },
      { text: 'A button that shows “Save” or “Saving…”', correct: false, because: 'Two cases that you know: a condition.' },
    ] },
    { id: 'value', kind: 'boolean', objective: 0, prompt: 'A component can be kept in an object, and used later as `<Part />`.', answer: true, because: 'A component is a function, and functions are values. The variable needs a capital letter, so that JSX does not read it as an HTML element.' },
    { id: 'video', kind: 'predict', objective: 1, prompt: 'A page has three saved blocks. What does the visitor see?', sample: 'question-unknown.tsx', options: [
      { text: 'Nothing at all', correct: true, because: 'For “video”, `Part` is `undefined`. React throws an error while rendering, and without an error boundary it removes the whole page.' },
      { text: 'The text and the photo', correct: false, because: 'React does not skip what it cannot render. The page would need a fallback for that.' },
      { text: 'The text, and nothing after it', correct: false, because: 'React puts a page on the screen when all of it is ready. An error on the way means that none of it appears.' },
      { text: 'The text, an empty place, and the photo', correct: false, because: '`null` would leave an empty place. `undefined` as a component is an error.' },
    ] },
    { id: 'in', kind: 'spot-bug', objective: 1, prompt: 'An editor calls a block “valueOf”, and the page stops. Which line lets it through?', sample: 'question-in.tsx', line: 10, because: '`in` also finds what an object inherits, and every object inherits `valueOf`. `Object.hasOwn(kinds, block.kind)` asks only for your own entries.' },
    { id: 'typed', kind: 'single', objective: 1, prompt: 'In the TypeScript version, someone adds the kind “video” to `Block` and nothing else. What happens?', options: [
      { text: '`kinds` is an error, because it has no component for “video”', correct: true, because: 'Its type asks for one component for every kind. This is how the list cannot forget one.' },
      { text: 'Nothing, until a page with a video is opened', correct: false, because: 'That is what happened with the `switch` that ended in `null`.' },
      { text: 'Videos are shown as texts', correct: false, because: 'No kind takes the place of another.' },
      { text: 'Every `Page` is an error', correct: false, because: '`Page` does not name any kind, so nothing in it has to change.' },
    ] },
    { id: 'factory', kind: 'predict', objective: 1, prompt: 'Someone clicks into the field and types “ida” without stopping. What does the field say?', sample: 'question-factory.tsx', options: [
      { text: '“i”', correct: true, because: 'The first letter makes `Search` run again, and `createField` makes a new component. React removes the old field, and the focus goes with it. The other letters go nowhere.' },
      { text: '“ida”', correct: false, because: 'The text is kept in `Search`, but the field that had the focus is gone after the first letter.' },
      { text: 'Nothing', correct: false, because: 'The first letter arrives, because the field is still the one that was clicked.' },
      { text: '“a”', correct: false, because: 'No letter replaces another. After the first one, no field has the focus.' },
    ] },
    { id: 'save', kind: 'scenario', objective: 2, prompt: 'Some quotes should look bigger. The editors will choose which. What do you add to the saved block?', options: [
      { text: '`important: true`', correct: true, because: 'It says what the editor means. Each design can decide what an important quote looks like.' },
      { text: '`className: \'text-3xl\'`', correct: false, because: 'The class belongs to today’s design. It would be saved on every page.' },
      { text: '`component: \'BigQuote\'`', correct: false, because: 'Then the name of a component can never change again.' },
      { text: '`fontSize: 32`', correct: false, because: 'A size that is right on a large screen is wrong on a phone, and the data cannot know the difference.' },
    ] },
    { id: 'html', kind: 'scenario', objective: 2, prompt: 'To save time, a teammate wants to spread the saved props onto any tag that the data names. What is the best answer?', options: [
      { text: 'No. Data could then bring its own HTML and scripts. Allow known kinds, with known fields', correct: true, because: 'Whoever can write the data could run code in the browser of every visitor.' },
      { text: 'Yes, because React makes all text safe', correct: false, because: 'React does that for text. `dangerouslySetInnerHTML` is a prop, and it would arrive with the others.' },
      { text: 'Yes, if the data comes from your own server', correct: false, because: 'Your server saves what people and programs send to it. One stolen password is enough.' },
      { text: 'Yes, if `<script>` is not allowed', correct: false, because: 'There are many other ways to run code, such as an image with an `onerror`.' },
    ] },
  ],

  challenge: {
    title: 'A dashboard from saved settings', kind: 'fix', objective: 1,
    brief: 'Everyone who works at the museum has a dashboard of their own. Its widgets are saved as data. Some have disappeared without a word, and notes turn up under the wrong title. Make it safe for whatever has been saved, and let each page bring widgets of its own.',
    instructions: [
      '`Dashboard` shows each widget with the component for its kind, in the saved order. “total”, “list” and “note” are there already.',
      'For any other kind, it shows a section with the title of the widget and the text “This widget cannot be shown here.” The section has the title as its `aria-label`.',
      'This includes kinds such as “constructor” and “toString”.',
      '`Dashboard` takes `kinds`: an object with more components, which come in addition to its own. Each gets the whole widget as its props.',
      'When the order changes, the text that someone typed stays in its note.',
      'Without any widgets, it says “No widgets yet.”',
    ],
    hints: [
      'A `switch` cannot take new kinds from outside. What could you use that can be joined with what the page brings?',
      'Put the three components into an object, outside of `Dashboard`. Inside, join it with the prop: `{ ...standardKinds, ...ownKinds }`. Then look up each widget, and render what you found with a capital letter.',
      'Write a component `Unknown`, and choose: `Object.hasOwn(kinds, widget.kind) ? kinds[widget.kind] : Unknown`.',
      'The notes are mixed up because the `key` is the place in the list. Every widget has an `id`, which moves with it.',
    ],
    starter: ['challenge/starter/dashboard.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/dashboard.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'The `switch` has become an object, and an object can grow. The kinds of the dashboard and those of the page are joined, and nothing else in the component knows a kind by name.' },
      { type: 'code', sample: 'challenge/solution/dashboard.tsx', marks: [11, 20] },
      { type: 'prose', text: 'Every widget now has **an answer**. A known kind gets its component. All others get `Unknown`, which keeps the title, so that someone can see what is missing and say so.' },
      { type: 'code', sample: 'challenge/solution/dashboard.tsx', marks: [9, 9] },
    ],
  },

  references: [
    { title: 'React: JavaScript in JSX with curly braces', url: 'https://react.dev/learn/javascript-in-jsx-with-curly-braces' },
    { title: 'React: Rendering lists', url: 'https://react.dev/learn/rendering-lists' },
    { title: 'React DOM: Dangerously setting the inner HTML', url: 'https://react.dev/reference/react-dom/components/common#dangerously-setting-the-inner-html' },
    { title: 'MDN: Object.hasOwn()', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn' },
  ],
}
