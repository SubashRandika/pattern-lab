import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'server-and-client-components',
  cast: { frame: ['HutPage'], square: ['Fold'], circle: ['RouteNotes'], ring: ['payload'], bar: ['UnitsProvider'], triangle: ['Height'] },
  scene,

  recap: {
    idea: 'Start with Server Components, which read data and send only their result. Make a small part a Client Component when it needs state, events or the browser, and hand server parts to it as `children`.',
    sample: 'recap.tsx',
    use: ['A page mostly shows data, with a few parts that people use', 'The framework supports it, as the App Router of Next.js does'],
    avoid: ['The whole screen is one tool, such as a drawing board. Make it one Client Component', 'Your framework or bundler does not support Server Components'],
    remember: [
      '`\'use client\'` marks an entry. What that file imports becomes client code too.',
      'A Client Component also runs on the server, for the first HTML.',
      'State, effects, context and event handlers need a Client Component.',
      'Server parts inside client parts: hand them over, never import them.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A mountain club shows its huts on a website. The page of a hut reads the number of beds from the database, and the way up as a long text. Now hikers ask for one thing: hide the text until somebody wants it.' },
    { type: 'evolution', steps: [
      { label: '1. Before the button', note: 'The page is a Server Component. It waits for the hut and returns the finished page. Its code, and the large library that formats the text, stay on the server.', sample: 'hut-1.tsx', marks: [4, 5] },
      { label: '2. With the button', note: 'Open or closed is state, and the build says that `useState` needs a Client Component. So `\'use client\'` goes to the top of the page. **Now the page cannot read the database.** It needs an address to ask, an effect, and a loading message. The library is sent to every phone. All that for one button.', sample: 'hut-2.tsx', marks: [1, 18] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**It spreads.** Everything that the page imports becomes client code with it.',
      '**Each new wish pulls the same way.** A print button, a switch for feet: each needs the browser, and each time the page seems to be the place.',
      '**It still works.** Nobody sees an error. The page is only slower, with more code to look after.',
    ] },
    { type: 'prose', text: 'Only the button needs the browser. The page around it, and the text inside it, do not.' },
  ],

  concept: [
    { type: 'prose', text: 'With React Server Components, a tree has two kinds of components. In the App Router of Next.js, a component is a Server Component until you say otherwise.' },
    { type: 'table', head: ['Question', 'Server Component', 'Client Component'], rows: [
      ['Where does it run?', 'On the server only', 'On the server for the first HTML, then in the browser'],
      ['Where is its code?', 'Stays on the server', 'Is sent to the browser'],
      ['What can it do?', 'Wait for data, read a database', 'Keep state, handle events, use effects and the browser'],
    ] },
    { type: 'callout', title: 'The names mislead', text: '“Client” does not mean “only in the browser”. It means “**also** in the browser”. Before Server Components, every React component was what is now called a Client Component.' },
    { type: 'heading', text: 'Where client code begins' },
    { type: 'prose', text: '`\'use client\'` at the top of a file, before the imports, marks an entry from the server into client code. `Fold` has it. Whatever that file imports is client code as well, and needs no mark of its own.' },
    { type: 'prose', text: 'So a file without the mark is not always a server file. `RouteNotes` has no mark. Imported by `HutPage`, it runs on the server. Imported by a client file, it would be client code. Components that need neither side can be used on both.' },
    { type: 'heading', text: 'What the server sends' },
    { type: 'prose', text: 'The server runs the Server Components and writes down their results. In place of each Client Component it writes which file to load, and its props. React calls this the RSC `payload`. From it, the server makes the HTML, and the browser learns the tree.' },
    { type: 'prose', text: 'When you follow a link, the browser asks only for the `payload` of the next page. React changes what is different, and the state of the client parts that stay is kept.' },
    { type: 'heading', text: 'Server parts inside client parts' },
    { type: 'prose', text: '`Fold` cannot import `RouteNotes` without making it client code. But it can receive it. `HutPage` writes `RouteNotes` between the tags of `Fold`. The server runs it, and `Fold` gets the finished paragraphs as `children`. It decides **whether** they are shown, and never knows how they were made.' },
    { type: 'prose', text: 'It follows that `Fold` cannot make `RouteNotes` run again. If the text had to change with every letter that somebody types, it would need client code, or a new page from the server.' },
    { type: 'heading', text: 'Context' },
    { type: 'prose', text: 'Server Components have no context: they do not live on in the browser, where a value could change. Put the provider in a client file and let it take `children`. The page stays on the server, and every client part inside, however deep, can read the value.' },
    { type: 'heading', text: 'How to decide' },
    { type: 'list', items: [
      '**Start on the server.** Most of a page only shows something.',
      '**Look for what needs the browser:** state, an event, an effect, a browser API, or a hook that uses one of these.',
      '**Move the smallest part that holds it** into a file of its own, with `\'use client\'`.',
      '**Is there server content inside that part?** Hand it over as `children`, or as another prop.',
    ] },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**Two worlds in one tree.** You have to know for each file where it runs, and the file does not always say.',
      '**It needs a framework** or a bundler that supports it. React alone cannot do it.',
      '**Not every library is ready.** One that uses state and has no `\'use client\'` needs a small client file of yours around it.',
      '**It gains little where all is interactive.** A drawing board is one large Client Component, and that is fine.',
    ] },
    { type: 'callout', title: 'React or Next.js?', text: 'Server Components, Client Components and `\'use client\'` belong to React, and are stable since React 19. Next.js provides the server, the bundler and the pages. Dividing an app this way is a question of **architecture**.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Children Composition** explains `children`, on which all of this rests.',
      '**Rendering Strategies** decides when the server makes a page. Server Components may run at the build as well as for each visit.',
      '**Bundles and Assets** measures what client code costs.',
      '**Context Provider** explains providers.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'The part that needs the browser', sample: 'fold.tsx',
      notes: [
        { lines: [1, 1], text: 'Marks the entry into client code. It has to come before the imports.' },
        { lines: [5, 6], text: '`Fold` owns one thing: whether it is open. It knows nothing about huts.' },
        { lines: [13, 13], text: 'Shows what it was given. The way up, or anything else.' },
      ],
    },
    {
      stage: 'recommended', title: 'The page stays on the server', sample: 'hut-page.tsx',
      notes: [
        { lines: [5, 6], text: '`HutPage` reads the database itself. No address, no effect, no loading state.' },
        { lines: [12, 14], text: 'A Server Component writes both, so `RouteNotes` runs on the server, and its library stays there. `Fold` receives the result.' },
      ],
    },
    {
      stage: 'typescript', title: 'A provider and a part that reads it', sample: 'units.tsx',
      notes: [
        { lines: [1, 5], text: 'The context lives in a client file, together with everything that uses it. It is not exported.' },
        { lines: [7, 13], text: '`UnitsProvider` keeps the choice, and takes `children` of any kind: `ReactNode` also covers what the server has made.' },
        { lines: [18, 19], text: '`Height` is as small as it can be: one number that changes with the choice.' },
      ],
    },
    {
      stage: 'real-world', title: 'Client parts around and inside', sample: 'huts-page.tsx',
      notes: [
        { lines: [4, 5], text: 'Still a Server Component that reads its data.' },
        { lines: [10, 11], text: '`UnitsProvider` stands around the list. The list itself is made on the server.' },
        { lines: [14, 14], text: 'Inside the list, one `Height` for each hut. It finds the provider, although a Server Component stands between them.' },
      ],
    },
  ],

  mistakes: [
    { title: 'Importing a server part into a client file', kind: 'performance', wrong: 'mistake-import-wrong.tsx', right: 'mistake-import-right.tsx', why: 'It works, and that is why it stays. But the import makes `RouteNotes` client code, and the large library goes to the browser with it. Let a Server Component write both, and hand one to the other. Then only `Fold` is sent.' },
    { title: 'Expecting client code to run in the browser only', kind: 'assumption', wrong: 'mistake-window-wrong.tsx', right: 'mistake-window-right.tsx', why: 'A Client Component also runs on the server, for the first HTML, and there is no `window` there. The build stops with “window is not defined”. Read the browser in an event handler or in an effect. Those run in the browser only.' },
    { title: 'A handler in a Server Component', kind: 'implementation', wrong: 'mistake-click-wrong.tsx', right: 'mistake-click-right.tsx', why: 'The code of this page never reaches the browser, so nothing could run at the click. React says so: “Event handlers cannot be passed to Client Component props.” Do not mark the page. Move the button into a client file of its own.' },
  ],

  assessment: [
    { id: 'log', kind: 'predict', objective: 0, prompt: '`NightCounter` stands on a page that is made for each visit. Somebody opens the address. Where does the message appear before any click?', sample: 'question-log.tsx', options: [
      { text: 'In the terminal of the server, and then in the browser’s console', correct: true, because: 'A Client Component runs on the server for the HTML, and again in the browser, where React connects it to that HTML.' },
      { text: 'Only in the browser’s console', correct: false, because: '`\'use client\'` does not keep it off the server. The first HTML has to come from somewhere.' },
      { text: 'Only in the terminal of the server', correct: false, because: 'That would be a Server Component. This one also runs in the browser.' },
      { text: 'Nowhere, until the first click', correct: false, because: 'The function runs at every render, also at the first.' },
    ] },
    { id: 'unmarked', kind: 'boolean', objective: 0, prompt: 'A component whose file has no `\'use client\'` is always a Server Component.', answer: false, because: 'It depends on who imports it. Imported by a client file, it is client code too.' },
    { id: 'spot', kind: 'spot-bug', objective: 0, prompt: 'The build of this page fails. Which line is to blame?', sample: 'question-spot.tsx', line: 6, because: '`Heading` is a Server Component here, and those cannot read a context. Give it a client file of its own, or hand the language down as a prop.' },
    { id: 'which', kind: 'identify', objective: 1, prompt: 'Which of these has to be a Client Component?', options: [
      { text: 'A search field that shows how many letters are left', correct: true, because: 'The number changes while somebody types. That is state and an event.' },
      { text: 'A table of 500 bookings from the database', correct: false, because: 'It only shows data, however much there is.' },
      { text: 'A footer with links', correct: false, because: 'Links work without any code of yours.' },
      { text: 'A `<details>` element that opens and closes', correct: false, because: 'The browser does that by itself.' },
    ] },
    { id: 'reviews', kind: 'scenario', objective: 1, prompt: 'A page shows 80 reviews of a hut. Each has a “Helpful” button that counts up. What do you mark with `\'use client\'`?', options: [
      { text: 'The file of the button', correct: true, because: 'Only the button needs state and a click. The texts stay on the server.' },
      { text: 'The page, because it has a button', correct: false, because: 'Then the page and all it imports are sent, and it can no longer read the database.' },
      { text: 'The list, because it holds the buttons', correct: false, because: 'A Server Component may hold Client Components. That is the usual case.' },
      { text: 'Every file that the button imports as well', correct: false, because: 'One mark at the entry is enough. What the file imports follows.' },
    ] },
    { id: 'tabs', kind: 'scenario', objective: 2, prompt: '`HutTabs` keeps the open tab in state. Each panel shows data that only the server can read. How do you put them together?', options: [
      { text: 'A Server Component writes the panels and hands them to `HutTabs` as props', correct: true, because: 'The server makes the panels, and `HutTabs` chooses which one is shown.' },
      { text: '`HutTabs` imports the panels', correct: false, because: 'Then they are client code, and cannot read the data.' },
      { text: 'The open tab moves into a Server Component', correct: false, because: 'A Server Component has no state.' },
      { text: 'Each panel loads its data in an effect', correct: false, because: 'It works, with an address, a loading state and a wait for each panel. The server had the data already.' },
    ] },
    { id: 'server', kind: 'boolean', objective: 0, prompt: '`\'use server\'` at the top of a file makes its components Server Components.', answer: false, because: 'It marks Server Functions, which the browser can call. A Server Component needs no mark.' },
    { id: 'click', kind: 'single', objective: 2, prompt: 'Somebody opens `Fold` on the hut page. What does the browser ask the server for?', options: [
      { text: 'Nothing. The notes came with the page', correct: true, because: 'They are in the payload from the start, whether `Fold` is open or closed.' },
      { text: 'The result of `RouteNotes`', correct: false, because: '`RouteNotes` ran before the page was sent, and its result was sent with it.' },
      { text: 'The code of `RouteNotes`', correct: false, because: 'That code never goes to the browser.' },
      { text: 'A new payload for the whole page', correct: false, because: 'A change of state in a Client Component stays in the browser.' },
    ] },
  ],

  references: [
    { title: 'Next.js: Server and Client Components', url: 'https://nextjs.org/docs/app/getting-started/server-and-client-components' },
    { title: 'Next.js: The Server and Client Boundary', url: 'https://nextjs.org/docs/app/guides/server-and-client-boundary' },
    { title: 'React: Server Components', url: 'https://react.dev/reference/rsc/server-components' },
    { title: 'React: \'use client\'', url: 'https://react.dev/reference/rsc/use-client' },
  ],
}
