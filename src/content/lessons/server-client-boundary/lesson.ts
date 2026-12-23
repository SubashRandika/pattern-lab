import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'server-client-boundary',
  cast: { frame: ['CheckInPage'], square: ['getArrivals'], circle: ['ArrivalList'], ring: ['payload'], bar: ['server-only'] },

  recap: {
    idea: 'Whatever a Server Component hands to a Client Component, the visitor can read. Choose the fields on the server, and send only what is shown.',
    sample: 'recap.tsx',
    use: ['A Server Component gives data to a Client Component', 'A page has private data, a key or a role behind it'],
    avoid: ['Nothing on the page needs the browser. Then there is no boundary to plan'],
    remember: [
      'A type does not remove fields. Name the fields you send.',
      'Hidden is not private: decide on the server who gets what.',
      'Put `import \'server-only\'` in files with keys or database access.',
      'Functions and instances of a class do not cross.',
    ],
  },

  discover: [
    { type: 'prose', text: 'At the desk of a youth hostel, a screen lists the guests who arrive today: name and room. It also hangs in the hall, so that guests can find their room. Now the desk asks for a search field.' },
    { type: 'evolution', steps: [
      { label: '1. The list', note: 'The page is a Server Component. It reads whole records from the database and shows two fields of each. What it does not show never leaves the server.', sample: 'check-in-1.tsx', marks: [8, 11] },
      { label: '2. The search', note: 'A search field needs state, so the list becomes a Client Component, and the page hands it the guests. The screen looks right, and TypeScript is content.', sample: 'check-in-2.tsx', marks: [5, 7] },
      { label: '3. What was sent', note: 'The list now runs in the browser, so its data has to be there: the whole records. **Anyone who opens the source of the page can read every passport number** and what the desk wrote about each guest.', sample: 'received-2.ts', marks: [8, 9] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Nothing shows it.** The screen is right, the types are right, and no test of the screen fails.',
      '**One word did it.** `guests` was safe on one side of the line, and public on the other.',
      '**It grows by itself.** Add a column to the database next year, and it is sent too.',
    ] },
    { type: 'prose', text: 'Between the two kinds of components runs a line. You need to know what crosses it, and to decide it on purpose.' },
  ],

  concept: [
    { type: 'prose', text: 'The boundary lies where a server file imports a file with `\'use client\'`. Two things cross it, each in its own way:' },
    { type: 'list', items: [
      '**Code crosses through imports.** What a client file imports is sent to the browser.',
      '**Data crosses through props.** React writes the props of each Client Component into the `payload`, which is part of the page.',
    ] },
    { type: 'callout', title: 'Treat props like the answer of a public address', text: 'A prop of a Client Component can be read by the visitor, whether the component shows it, hides it or ignores it.' },
    { type: 'heading', text: 'Send only what is shown' },
    { type: 'prose', text: 'Let one function on the server choose the fields. `getArrivals` reads the records and builds new objects with the four fields that `ArrivalList` needs. A new column in the database then stays where it is, until somebody adds it here. This is also the place to ask who is asking, and whether they may see it.' },
    { type: 'prose', text: 'The type of a prop is no protection. TypeScript checks that the fields you need are there. It lets more fields pass, and removes none.' },
    { type: 'heading', text: 'Keep a file on the server' },
    { type: 'prose', text: 'Import `server-only` in a file with a key or a database. If a client file ever imports it, also through other files, the build stops, and the error lists the imports that lead to it. A client file may still take a **type** from it, with `import type`, because types are gone after the build.' },
    { type: 'heading', text: 'Keys and settings' },
    { type: 'prose', text: 'A variable whose name begins with `NEXT_PUBLIC_` is written into the code for the browser. Any other is left out of it. But a Client Component also runs on the server, for the first HTML, and there it can read every variable. If it shows one, or puts it in an address, the key is in the HTML. So read keys in files with `server-only`, and nowhere else.' },
    { type: 'heading', text: 'What can cross' },
    { type: 'list', items: [
      '**Crosses as it is:** text, numbers, plain objects, lists, `Date`, `Map`, `Set` and `undefined`.',
      '**Crosses too:** elements, also those made by Server Components, and promises, which the browser reads with `use`.',
      '**Changes on the way:** a `URL` becomes text. An `Error` loses its message in production, because it could name your tables.',
      '**Does not cross:** functions, instances of your own classes, and patterns such as `/a/`. React stops with an error that names the prop.',
    ] },
    { type: 'prose', text: 'For a function, ask what it was for. If it formats, format on the server and send the text. If it responds to a click, it belongs in the client file. If it changes data on the server, mark it with `\'use server\'`: then React sends a reference to it, and not the function.' },
    { type: 'heading', text: 'Where to put the boundary' },
    { type: 'prose', text: 'Put it where little has to cross. A filter for rooms needs only the floor of each room to decide. It does not have to know how a room looks:' },
    { type: 'code', sample: 'floor-filter.tsx', marks: [5, 5] },
    { type: 'prose', text: 'The server makes each `card`, with whatever library it needs, and the filter chooses which ones to show. All cards are sent, also the hidden ones. For a hundred rooms this is fine. For ten thousand, let the server filter, and send one page of them.' },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**One more function** for each kind of data, with fields to name twice.',
      '**Look at the source of the page** now and then, or test it. Nothing else shows what is sent.',
      '**Finished cards are larger** than the data they were made from. For a short list with a simple look, send the fields.',
    ] },
    { type: 'callout', title: 'React or Next.js?', text: 'The boundary and what may cross it are rules of React. The `NEXT_PUBLIC_` names are from Next.js, which also stops the build at `server-only`. That a visitor can read what you send is true for every website.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Server and Client Components** explains the two kinds, and what each may do.',
      '**Reading Resources with `use`** reads a promise that the server has started.',
      '**Compound Components** shows why names with a dot, such as `Tabs.Tab`, do not cross.',
      '**Bundles and Assets** measures the code that crosses.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'Choose the fields on the server', sample: 'arrivals.ts',
      notes: [
        { lines: [1, 1], text: 'With `server-only`, this file can never become client code by accident.' },
        { lines: [4, 4], text: 'The type says what may leave. The browser may know all four.' },
        { lines: [6, 11], text: '`getArrivals` builds new objects and names each field. This, and not the type, keeps the rest back.' },
      ],
    },
    {
      stage: 'recommended', title: 'Hand over the result', sample: 'check-in-page.tsx',
      notes: [
        { lines: [5, 5], text: '`CheckInPage` never holds a whole record, so it cannot hand one on.' },
        { lines: [10, 10], text: 'The boundary is here. `arrivals` goes into the `payload`.' },
      ],
    },
    {
      stage: 'typescript', title: 'The client side', sample: 'arrival-list.tsx',
      notes: [
        { lines: [4, 4], text: '`import type` takes only the type. The file itself, with its `server-only`, is not imported.' },
        { lines: [6, 6], text: 'The date crossed as a real `Date`. A fixed time zone gives the same text on the server and in every browser.' },
        { lines: [8, 10], text: '`ArrivalList` keeps the search text, and filters what it has.' },
      ],
    },
    {
      stage: 'real-world', title: 'Hand over finished cards', sample: 'rooms-page.tsx',
      notes: [
        { lines: [6, 8], text: 'For each room, the filter gets what it needs to decide: the floor.' },
        { lines: [9, 14], text: 'The card is made on the server. An element may stand inside an object, and crosses with it.' },
        { lines: [20, 20], text: 'The filter works in the browser, and knows nothing about beds.' },
      ],
    },
  ],

  mistakes: [
    { title: 'Taking a type for a filter', kind: 'assumption', wrong: 'mistake-type-wrong.tsx', right: 'mistake-type-right.tsx', why: 'It looks as if only the fields of `Arrival` go on. But a type is gone when the code runs, and the objects are still whole: the passport numbers are in the page. TypeScript allows it, because a record with more fields fits a type with fewer. Build new objects.' },
    { title: 'Hiding in the browser what is private', kind: 'assumption', wrong: 'mistake-hidden-wrong.tsx', right: 'mistake-hidden-right.tsx', why: 'A guest does not see the number, but it was sent: `ShowWhen` decides in the browser, and by then its `children` are there. Decide on the server. Then a guest’s page never holds it.' },
    { title: 'A key in a Client Component', kind: 'implementation', wrong: 'mistake-secret-wrong.tsx', right: 'mistake-secret-right.tsx', why: 'The key is not in the code for the browser, so a search there finds nothing. But the component runs on the server first, and writes the key into the HTML. Ask from a Server Component, in a file with `server-only`, and send only the times.' },
    { title: 'Handing over a function', kind: 'implementation', wrong: 'mistake-function-wrong.tsx', right: 'mistake-function-right.tsx', why: 'React stops: “Functions cannot be passed directly to Client Components”. The price does not change in the browser, so use the function on the server and send its result. If the browser has to format, import the function in the client file.' },
  ],

  assessment: [
    { id: 'class', kind: 'predict', objective: 0, prompt: '`StayPrice` is a Client Component. What happens?', sample: 'question-class.tsx', options: [
      { text: 'React stops with an error, because `price` is an instance of a class', correct: true, because: 'Only plain objects and a few built-in ones cross. Send the text, or the cents.' },
      { text: 'The page shows €28.50', correct: false, because: 'For that, the method would have to reach the browser. Code does not cross through props.' },
      { text: '`price` arrives as `{ cents: 2850 }`, and `text` is missing', correct: false, because: 'React does not drop the methods in silence. It refuses the object.' },
      { text: 'TypeScript reports an error', correct: false, because: 'The types fit. TypeScript does not know that a boundary lies between them.' },
    ] },
    { id: 'unused', kind: 'boolean', objective: 0, prompt: 'If a Client Component never uses one of its props, React does not send that prop.', answer: false, because: 'React sends every prop. The server does not look inside the Client Component.' },
    { id: 'spot', kind: 'spot-bug', objective: 1, prompt: 'The result of `getArrivals` goes to a Client Component that shows the label. Which line sends too much?', sample: 'question-spread.ts', line: 9, because: 'The spread copies every field of the record, with the passport number. Name the fields: `id: guest.id`.' },
    { id: 'which', kind: 'identify', objective: 0, prompt: 'Which of these can a Server Component hand to a Client Component as a prop?', options: [
      { text: '`arrives={new Date()}`', correct: true, because: 'A `Date` crosses, and is a `Date` on the other side.' },
      { text: '`format={(price) => price.toFixed(2)}`', correct: false, because: 'A function does not cross. Send its result.' },
      { text: '`pattern={/^[A-Z]/}`', correct: false, because: 'A pattern does not cross. Send its text, or keep it in the client file.' },
      { text: '`money={new Money(2850)}`', correct: false, because: 'An instance of your own class does not cross.' },
    ] },
    { id: 'only', kind: 'scenario', objective: 1, prompt: 'A file reads the database and begins with `import \'server-only\'`. A colleague imports a function from it into a client file. What happens?', options: [
      { text: 'The build stops, and names the file', correct: true, because: 'That is its whole purpose. The mistake is found before anything is sent.' },
      { text: 'The function is sent, and fails in the browser', correct: false, because: 'That could happen without `server-only`.' },
      { text: 'The client file becomes a server file', correct: false, because: '`\'use client\'` decides that, and it still stands there.' },
      { text: 'React calls the function on the server for the browser', correct: false, because: 'That is a Server Function, marked with `\'use server\'`.' },
    ] },
    { id: 'public', kind: 'boolean', objective: 1, prompt: 'A key called `NEXT_PUBLIC_BUS_KEY` stays on the server as long as only one component uses it.', answer: false, because: 'The beginning `NEXT_PUBLIC_` writes the value into the code for the browser. Never use it for a secret.' },
    { id: 'staff', kind: 'scenario', objective: 1, prompt: 'Only staff may see the price that the hostel pays for breakfast. Where do you check who is asking?', options: [
      { text: 'On the server, before the price is put on the page', correct: true, because: 'What is not sent cannot be found.' },
      { text: 'In the Client Component that shows the price', correct: false, because: 'The price has arrived by then, and anyone can read it in the source.' },
      { text: 'With a style that hides it from guests', correct: false, because: 'It would still be in the page.' },
      { text: 'In an effect that removes it', correct: false, because: 'It was in the HTML before the effect ran.' },
    ] },
    { id: 'where', kind: 'single', objective: 2, prompt: 'A page shows 60 walks, each with a formatted description from a large library. A filter shows only the short ones. What crosses the boundary?', options: [
      { text: 'For each walk its length, and a card made on the server', correct: true, because: 'The filter needs the length to decide. The library stays on the server.' },
      { text: 'The whole records, and the filter formats them', correct: false, because: 'The library would be sent to the browser, and every field with it.' },
      { text: 'A function that says whether a walk is short', correct: false, because: 'A function does not cross. The filter can compare the length itself.' },
      { text: 'Nothing. The whole page becomes a Client Component', correct: false, because: 'Then all of it crosses, as code and as data.' },
    ] },
  ],

  references: [
    { title: 'Next.js: The Server and Client Boundary', url: 'https://nextjs.org/docs/app/guides/server-and-client-boundary' },
    { title: 'Next.js: Data Security', url: 'https://nextjs.org/docs/app/guides/data-security' },
    { title: 'React: \'use client\'', url: 'https://react.dev/reference/rsc/use-client' },
  ],
}
