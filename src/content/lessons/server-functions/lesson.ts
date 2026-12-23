import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'server-functions',
  cast: { frame: ['ShiftList'], square: ['takeShift'], circle: ['TakeForm'], triangle: ['CancelButton'], bar: ['refresh'], ring: ['answer'] },

  recap: {
    idea: 'Mark an `async` function with `\'use server\'`, and a form or a click in the browser can call it. It is a public address, so it checks everything itself.',
    sample: 'recap.tsx',
    use: ['A person changes data on your server: takes, saves, cancels, sends', 'A form should work before its JavaScript has arrived'],
    avoid: ['You only load data. The calls of a page wait for each other', 'Other programs need the address too. Write a route file'],
    remember: [
      'Ask inside the function who is calling. Never take it from the page.',
      'Return what the person should read. The message of an error does not arrive in production.',
      'Afterwards, call `refresh`, `updateTag` or `revalidatePath`, or the page stays old.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A food bank needs helpers. Its page lists the shifts of the week and how many places are free. Beside each shift is a button to take it. The database is on the server, and the click happens in the browser.' },
    { type: 'evolution', steps: [
      { label: '1. The button', note: 'The button calls an address on the server, unpacks the answer, shows it, and asks for the page again. That is a lot of code for one line in the database. And until its JavaScript has arrived, **the button does nothing at all.**', sample: 'take-button-1.tsx', marks: [12, 18] },
      { label: '2. The address behind it', note: 'The other half is in a file of its own. **The button sends `shift`, and the address reads `shiftId`.** So every shift is “not free any more”. Each file is right by itself, and neither TypeScript nor the build says a word.', sample: 'route-2.ts', marks: [11, 12] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Two files keep one promise.** The address, the fields and the answer are written twice, and nothing compares them.',
      '**Every button brings its own pair.** Take, cancel, swap and close are four addresses, with the same code around each.',
      '**The list does not know.** Every button has to remember to ask for the page again.',
    ] },
    { type: 'prose', text: 'Could the button simply call the function that does the work?' },
  ],

  concept: [
    { type: 'prose', text: 'It can. A **Server Function** is an `async` function that stays on the server and can be called from the browser. You mark it with `\'use server\'`. `TakeForm` imports `takeShift` like any other function, and TypeScript compares both sides.' },
    { type: 'prose', text: 'The browser never gets the code. It gets a **reference**, with an id. When you call it, the id and the arguments are sent to the server. The function runs there, and what it returns is sent back.' },
    { type: 'heading', text: 'Where to write it' },
    { type: 'list', items: [
      '**In a file of its own,** with `\'use server\'` at the top. Server and Client Components can import it. Such a file may export only `async` functions, and types.',
      '**In the file of a Server Component,** with `\'use server\'` as the first line of the function. Give it to a form there, or hand it to a Client Component as a prop.',
    ] },
    { type: 'heading', text: 'Two ways to call it' },
    { type: 'prose', text: 'Give it to a form, as `action={takeShift}`. Or call it from a click, inside a transition: `startTransition(() => cancelShift(id))`.' },
    { type: 'table', head: ['What differs', 'In a form', 'From a click'], rows: [
      ['It receives', 'The fields, as `FormData`', 'What you pass'],
      ['Without JavaScript', 'Works', 'Does nothing'],
    ] },
    { type: 'prose', text: 'A form often has to send more than its fields, such as the id of the shift. Use a hidden field, or `bind`: `cancelShift.bind(null, id)` is the same function with its first argument filled in. Either way, the value is in the HTML, where the visitor can read it and change it.' },
    { type: 'heading', text: 'Treat it like a public address' },
    { type: 'prose', text: 'Your page is not the only way to call a Server Function. Anyone who has the id can send the request by hand, with any arguments. Next.js refuses requests that come from the page of another website, but not these. So the function itself asks three questions:' },
    { type: 'list', items: [
      '**Who is calling?** Read the session inside the function.',
      '**What was sent?** The type of an argument is gone when the code runs. Where you expect text, there can be a list or an object. Check it.',
      '**May they do it?** Is there still a place, and is it their shift? Let the database decide in the same step in which it writes.',
    ] },
    { type: 'callout', title: 'Every export counts', text: 'When a Server Component imports one function of a file with `\'use server\'`, every function that the file exports can be called, also those that no button uses. Next.js leaves the unused ones out only when nothing but Client Components imports the file. Keep helpers in another file.' },
    { type: 'heading', text: 'Answer, and show the change' },
    { type: 'prose', text: 'What the function returns is sent to the browser, so return only what the page shows. `useActionState` keeps it as the `answer`. A full shift is a normal answer, and not an error.' },
    { type: 'prose', text: 'The list does not change by itself, even though the database has. Before it returns, the function says what has to be made again. Which call is right depends on where the list comes from:' },
    { type: 'list', items: [
      '**The page asks the database at every visit:** `refresh()`.',
      '**It keeps the shifts with `\'use cache\'` and a tag:** `updateTag(\'shifts\')`.',
      '**It was made at the build, or is kept for a time:** `revalidatePath(\'/shifts\')`.',
    ] },
    { type: 'prose', text: 'The `answer` and the new list come back in one request. The page is not loaded again, so its state stays. Take care with the third kind of page: `refresh` shows the new number there too, but the next visit brings the old one back.' },
    { type: 'heading', text: 'Before the JavaScript arrives' },
    { type: 'prose', text: 'React writes the id into the form, so the browser can send it without help. `TakeForm` works while its code is still loading, and with JavaScript switched off. The page then loads again, with the `answer` in it. This needs the form in the first HTML. One that arrives later, inside `Suspense`, stays invisible without JavaScript.' },
    { type: 'heading', text: 'Not for loading data' },
    { type: 'prose', text: 'Next.js runs the calls of one page one after another. For changes that is right: two quick clicks cannot overtake each other. For questions it is slow, because each waits for the one before. Load data in Server Components, or in the browser with a library.' },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**It needs a server.** A site exported as plain files has none.',
      '**It looks like a function, and is a request.** It takes time, and it can fail.',
      '**Only your pages can use it.** The ids can change with a new build. A phone app or a partner needs a real address.',
      '**A page can be older than the server.** Somebody who opened it before an update may call a function that is gone. The call then fails until the page is loaded again.',
    ] },
    { type: 'callout', title: 'React or Next.js?', text: '`\'use server\'` and `useActionState` are from React, and functions in a form’s `action` from React DOM. They need a framework with a server. `refresh`, `updateTag` and `revalidatePath` are from Next.js. A Server Function that is used as an action is also called a **Server Action**.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Actions** explains `useActionState`, and what happens to errors that nobody expected.',
      '**Form Actions** covers two buttons in one form, and what is left in the fields.',
      '**The Server-Client Boundary** says which values can cross.',
      '**Fetching Data** loads the list, and keeps it with a tag.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'The function', sample: 'take-shift.ts',
      notes: [
        { lines: [1, 1], text: 'Every export of this file can now be called from the browser.' },
        { lines: [8, 9], text: '`takeShift` asks the session who is calling. No argument says it.' },
        { lines: [11, 11], text: '`String` makes text of whatever was sent. `take` looks for a free place and writes in one step, and says no to an id that does not exist.' },
        { lines: [12, 13], text: '`refresh` has the list made again, also after a no: somebody was faster, so the number on the page is wrong.' },
      ],
    },
    {
      stage: 'improved', title: 'The form', sample: 'take-form.tsx',
      notes: [
        { lines: [4, 7], text: 'The browser imports a reference here, and not the code. `useActionState` gives the function its last `answer` first, and then the form.' },
        { lines: [11, 11], text: 'The id of the shift. The visitor can change it, and gets another shift, or a no.' },
        { lines: [13, 13], text: 'The line is always there, so screen readers read out what appears in it.' },
      ],
    },
    {
      stage: 'recommended', title: 'The list', sample: 'shift-list.tsx',
      notes: [
        { lines: [4, 5], text: '`ShiftList` is a Server Component. After `refresh`, the server runs it again, in the same request.' },
        { lines: [11, 12], text: 'The number is new, and `TakeForm` keeps its state, with the `answer`.' },
      ],
    },
    {
      stage: 'typescript', title: 'Check what the type promises', sample: 'cancel-shift.ts',
      notes: [
        { lines: [7, 7], text: 'TypeScript checks every call in your code. It cannot check a request that somebody writes by hand.' },
        { lines: [9, 9], text: 'So the function checks it once more. Some databases read an object as a condition, and would cancel more than one shift.' },
        { lines: [11, 11], text: 'The name of the volunteer is part of the question. Nobody can cancel the shift of another.' },
      ],
    },
    {
      stage: 'real-world', title: 'Call it from a click', sample: 'cancel-button.tsx',
      notes: [
        { lines: [11, 11], text: 'Outside a form, call it in a transition. `isPending` then stays true until the new list is on the page.' },
        { lines: [15, 16], text: '`CancelButton` says what it is doing. `aria-disabled` keeps the focus on it, and line 10 stops a second click.' },
      ],
    },
  ],

  mistakes: [
    { title: 'Checking only on the page', kind: 'assumption', wrong: 'mistake-page-wrong.ts', right: 'mistake-page-right.ts', why: 'The button is a Client Component that shows itself to coordinators only. But its code is in a file that every visitor’s browser loads, with the id of the function in it. **A volunteer sent the request by hand, and the shift was closed.** Hiding a button is a kindness to people. The check belongs in the function.' },
    { title: 'Letting the page say who is calling', kind: 'implementation', wrong: 'mistake-who-wrong.tsx', right: 'mistake-who-right.tsx', why: '`bind` writes the name into a hidden field. Ben changes `ben` to `ada`, sends the form, and **cancels the shift of Ada.** From the page, take only what the person may choose. Who they are, the function asks the session.' },
    { title: 'Expecting the browser to get the error message', kind: 'assumption', wrong: 'mistake-message-wrong.ts', right: 'mistake-message-right.ts', why: 'On your computer, the browser catches “Use at most 200 letters.”, and all looks well. In production, the message stays on the server, because it could give something away. **The volunteer reads “Minified React error #441”.** Return what a person should read. Throw only what nobody expected: the log of the server has its message, under the same `digest` that the browser gets.' },
    { title: 'Looking first, and writing afterwards', kind: 'implementation', wrong: 'mistake-race-wrong.ts', right: 'mistake-race-right.ts', why: 'Cem and Dora see the last place, and click at the same moment. Both calls look, both find it free, and both write. **Now three people have two places.** Next.js lets the calls of one page wait for each other, but not those of two people. Let the database look and write in one step.' },
  ],

  assessment: [
    { id: 'browser', kind: 'single', objective: 0, prompt: 'A Client Component imports a function from a file with `\'use server\'`. What does the browser get?', options: [
      { text: 'A reference with an id. The code stays on the server', correct: true, because: 'Calling it sends the id and the arguments to the server.' },
      { text: 'The code of the function, which then asks the database', correct: false, because: 'The browser cannot reach the database, and must never see how you do it.' },
      { text: 'The result, worked out while the page was made', correct: false, because: 'The function runs when it is called, and not before.' },
      { text: 'Nothing. The import stops the build', correct: false, because: 'That is what `server-only` does. `\'use server\'` makes the import possible.' },
    ] },
    { id: 'refresh', kind: 'predict', objective: 2, prompt: 'The page asks the database at every visit, and shows “Free places: 2”. A volunteer who is signed in sends a form with this function. What does the page show then?', sample: 'question-refresh.ts', options: [
      { text: '“Free places: 2”, although the database has 1', correct: true, because: 'Nothing asked for the list again. Call `refresh` at the end.' },
      { text: '“Free places: 1”', correct: false, because: 'The page does not know what the function changed.' },
      { text: '“Free places: 1”, but only after an error', correct: false, because: 'There is no error. The place is taken, and the page is silent about it.' },
      { text: '“Free places: 2”, and the place is not taken', correct: false, because: 'The function has written it. Only the page is old.' },
    ] },
    { id: 'price', kind: 'spot-bug', objective: 1, prompt: 'The form has a list of sizes, and the price in a hidden field. Which line lets somebody order a shirt for nothing?', sample: 'question-price.ts', line: 11, because: 'A hidden field can be changed. Take the size from the form, and look the price up on the server.' },
    { id: 'unused', kind: 'boolean', objective: 1, prompt: 'A file with `\'use server\'` exports two functions. A Server Component imports one of them, and nothing uses the other. So the other cannot be called from outside.', answer: false, because: 'The Server Component brings the whole file with it, and each export gets an id. Whoever has the id can call the function. Move helpers to another file.' },
    { id: 'arrive', kind: 'identify', objective: 0, prompt: 'The connection is slow, and the JavaScript has not arrived. Which of these works already?', options: [
      { text: 'A form in the first HTML, with a Server Function in `action`', correct: true, because: 'The id is in the form, and the browser sends it by itself.' },
      { text: 'A button that calls a Server Function in `onClick`', correct: false, because: '`onClick` is JavaScript.' },
      { text: 'A form whose `action` is a function of a Client Component', correct: false, because: 'That function runs in the browser, and has not arrived.' },
      { text: 'A button that calls `fetch` with an address of yours', correct: false, because: 'The address is ready, but nothing calls it yet.' },
    ] },
    { id: 'suggest', kind: 'scenario', objective: 0, prompt: 'A search field shows matching shifts while somebody types. It calls a Server Function for each letter, and the list lags behind. Why, and what is better?', options: [
      { text: 'Each call waits for the one before. Ask an address with a library that drops old requests', correct: true, because: 'Only the last question matters here, and it stands at the end of the queue.' },
      { text: 'The function forgets `refresh`. Call it after each search', correct: false, because: 'A search changes nothing, so there is nothing to make again.' },
      { text: 'The calls run at the same time and block the server. Add a pause to the function', correct: false, because: 'They run one after another, and a pause makes the queue longer.' },
      { text: 'Server Functions are slower than addresses. Use a faster database', correct: false, because: 'One call is a normal request. It is the queue that takes the time.' },
    ] },
    { id: 'kept', kind: 'scenario', objective: 2, prompt: 'The list of shifts is kept with `\'use cache\'` and the tag `shifts`. A function takes a place and calls `refresh`, but the old number stays, also after the page is loaded again. What do you call instead?', options: [
      { text: '`updateTag(\'shifts\')`', correct: true, because: 'It throws the kept list away, and the page is made again with a new one.' },
      { text: '`refresh` twice', correct: false, because: '`refresh` makes the page again, with the list that was kept.' },
      { text: '`window.location.reload()` in the browser', correct: false, because: 'The old list is on the server, so the page would come back the same.' },
      { text: 'Nothing. A kept list can never change', correct: false, because: 'The tag is there for exactly this.' },
    ] },
    { id: 'type', kind: 'boolean', objective: 1, prompt: 'Because `cancelShift(shift: string)` has a type, what arrives on the server is always text.', answer: false, because: 'Types are gone when the code runs. A request made by hand can send an object or nothing.' },
  ],

  references: [
    { title: 'React: Server Functions', url: 'https://react.dev/reference/rsc/server-functions' },
    { title: 'React: \'use server\'', url: 'https://react.dev/reference/rsc/use-server' },
    { title: 'Next.js: Server Actions and Mutations', url: 'https://nextjs.org/docs/app/guides/server-actions' },
    { title: 'Next.js: Data Security', url: 'https://nextjs.org/docs/app/guides/data-security' },
  ],
}
