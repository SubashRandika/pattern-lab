import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'server-and-client-state',
  cast: { frame: ['DayPage'], square: ['BookProvider'], circle: ['DayList'], triangle: ['DayHeader'], bar: ['loadDay'], ring: ['copies'] },

  recap: {
    idea: 'Client state belongs to the page, so keep it where it is used. Server state belongs to the server, and the page has only a copy that gets old. Keep one copy for every part that shows it, remember when you read it, and read it again after a change.',
    sample: 'recap.tsx',
    use: ['Data that other people or devices change too', 'The same data shown in several places', 'Data worth keeping when someone comes back to a page'],
    avoid: ['A menu that is open, a filter or the text being typed: that is client state', 'Copies of server data in the state of each part'],
    remember: [
      'Ask who owns the value. If it is not the page, you have a copy.',
      'One copy for each piece of data, shared by every part.',
      'After a change, read again. Do not guess what the server has now.',
      'In an app, let a library or your framework keep the copies.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A vet practice has two desks. Each has the appointment book open: the day, how many appointments it has, and the list, where an appointment can be cancelled. Both desks change the same book all day long.' },
    { type: 'evolution', steps: [
      { label: '1. Each part loads the day', note: 'The header and the list each ask the server for Monday, so it answers the same question twice. Cancel Milo, and the list has two appointments while **the header still says 3**: it has a copy of its own, and nobody told it.', sample: 'book-1.tsx', marks: [4, 12] },
      { label: '2. One state at the top', note: 'Now the page loads the day once, and the parts agree. But the other desk books Poppy, and **this page never shows it**, not even after a change of its own, because it only takes Milo out of its copy. And each visit to a day starts with “loading…”, also when it was here a second ago.', sample: 'book-2.tsx', marks: [6, 22] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**More parts, more copies.** A reminder, a calendar and a search all show appointments. Each copy can be wrong in its own way.',
      '**Somebody else changes it.** The other desk, the website and the phone app write to the same book.',
      '**A state has no age.** Nothing in `useState` says that a value was read an hour ago.',
      '**It sits next to state of another kind.** The day that is open and the text in a search field look the same in the code, and need none of this.',
    ] },
    { type: 'prose', text: 'What is different about the appointments, and where should they live?' },
  ],

  concept: [
    { type: 'prose', text: 'Ask one question about each value: **who owns it?** The page owns the day that is open. Nobody else can change it, so it is always right. This is **client state**. The server owns the appointments. The page has a **copy**, which was right when it was read, and may be wrong now. This is **server state**.' },
    { type: 'table', head: ['The value', 'Its owner', 'Where it lives'], rows: [
      ['The day that is open', 'The page', 'State where it is used, or the address of the page'],
      ['The text in Find a pet', 'The page', 'State beside the field'],
      ['The appointments', 'The server', 'One shared copy, with its age'],
      ['How many there are', 'Nobody: it is worked out', 'Nowhere. Count while rendering'],
    ] },
    { type: 'heading', text: 'One copy, with its age' },
    { type: 'prose', text: '`BookProvider` keeps `copies`: for each day what the server said, and when it was asked. When a part wants a day, the provider asks the server only if there is no copy, or if it is older than `freshFor`. Two parts that want the same day cause one request, and they show the same copy, so they cannot disagree.' },
    { type: 'code', sample: 'book-provider.tsx', marks: [15, 27] },
    { type: 'prose', text: 'An old copy is still worth showing. When someone comes back to a day, the page shows the copy it has at once, and replaces it when the new answer arrives. How long a copy counts as fresh is a choice for each kind of data: seconds for a shared appointment book, a day for a list of countries.' },
    { type: 'heading', text: 'After a change, read again' },
    { type: 'prose', text: '`DayList` cancels an appointment, waits until the server has done it, and asks for the day again. It does not take the appointment out of the copy itself. The new copy also has what the other desk did in the meantime, and any rule that only the server knows.' },
    { type: 'code', sample: 'day-parts.tsx', marks: [15, 23] },
    { type: 'prose', text: 'To show a change before the server has answered, put it on top of the copy, as Optimistic Updates does. What to do when a request fails is in Recovering from Failure.' },
    { type: 'callout', title: 'Let a library do it', text: '`BookProvider` shows the idea. A real app also has to handle failures, forget copies nobody uses, and read again when someone comes back to the window. Libraries such as TanStack Query and SWR do this, and so do some frameworks. Client state does not belong in them.' },
    { type: 'callout', title: 'Pattern or API?', text: 'Keeping the two apart is a **state technique**, a way to think about state. React has no API with either name.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Parts that always agree, with one request', 'A provider or a library around the page'],
      ['Copies that are read again when they are old', 'A decision about how old is too old'],
      ['Client state that stays small and simple', 'One place for all state'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Where State Lives** finds the place for client state.',
      '**Suspense** shows what the page shows while the first copy is on its way.',
      '**Actions** runs a change, and shows that it is running.',
      '**Recovering from Failure** keeps the old copy when a new one cannot be read.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Client state, where it is used', sample: 'practice-book.tsx',
      notes: [
        { lines: [9, 10], text: 'The page owns the day and the search. Two lines of `useState` are enough.' },
        { lines: [15, 17], text: 'The parts get the day, and not the appointments. They read those from the shared copy.' },
      ],
    },
    {
      stage: 'improved', title: 'Parts that read the copy', sample: 'day-parts.tsx',
      notes: [
        { lines: [9, 10], text: 'The count is worked out from the copy. The time says how old the numbers are.' },
        { lines: [18, 18], text: 'Server state and client state meet here, while rendering, and neither is changed.' },
        { lines: [21, 22], text: 'First the change, then the new copy. The other way round, the old day would come back.' },
      ],
    },
    {
      stage: 'recommended', title: 'One shared copy', sample: 'book-provider.tsx',
      notes: [
        { lines: [19, 20], text: 'Only the newest request may write. An older answer that arrives late is dropped.' },
        { lines: [25, 26], text: 'A request that is running or still fresh is good enough for the next part that asks.' },
        { lines: [39, 43], text: 'A part says which day it wants, and gets the copy, or `undefined` while the first one is on its way.' },
      ],
    },
    {
      stage: 'real-world', title: 'The same with TanStack Query', sample: 'with-query.tsx',
      notes: [
        { lines: [5, 5], text: 'The key names the copy, and `staleTime` says how long it is fresh. Without it, a copy is never fresh, and is read again each time a part appears or the window gets the focus back.' },
        { lines: [8, 9], text: 'Every part that uses this key shares one copy and one request. The library also says when it failed, after trying again.' },
        { lines: [16, 19], text: '`invalidateQueries` marks the copy as old, and reads it again because it is on the page.' },
      ],
    },
  ],

  playground: {
    files: ['practice-book.tsx', 'day-parts.tsx', 'book-provider.tsx', 'appointments.ts'], entry: 'practice-book.tsx', component: 'PracticeBook',
    tryThis: [
      'Let the other desk book Poppy. Nothing happens. Now cancel Milo. What does the new copy hold?',
      'Look at Tuesday, then at Monday again. Why is there no “loading…” now?',
      'In `BookProvider`, change `freshFor` to 0 and do the same. What does “Read at” say?',
    ],
  },

  applications: [
    { title: 'Shops', why: 'Prices and stock belong to the server and change while someone looks at them. The size chosen and the open menu belong to the page.' },
    { title: 'Mail and chat', why: 'The number of unread messages is shown in the menu, the title and the list. One copy keeps the three the same.' },
    { title: 'Dashboards', why: 'Each widget wants some of the same figures. The time range is client state, and part of the key of every copy.' },
    { title: 'Admin tables', why: 'Sorting, the chosen rows and the page number stay in the table, or in the address. The rows are a copy, read again after each edit.' },
  ],

  mistakes: [
    { title: 'Server data copied into state', kind: 'assumption', wrong: 'mistake-copy-wrong.tsx', right: 'mistake-copy-right.tsx', why: 'The list keeps a sorted copy in its own state, made when it first appears. The day is read again, Poppy is in the props, and the list never shows her. Work out what you need while rendering.' },
    { title: 'Client state kept with the server’s data', kind: 'maintainability', wrong: 'mistake-all-wrong.tsx', right: 'mistake-all-right.tsx', why: 'The search is in the same object as the appointments. Each time the day is read again, the object is replaced, and the text somebody is typing is gone. Keep each kind in its own place.' },
    { title: 'Always up to date', kind: 'performance', wrong: 'mistake-always-wrong.tsx', right: 'mistake-always-right.tsx', why: 'The effect reads after every render. Each answer renders the part, which reads again, and the requests never stop. Read when a part wants the day and its copy is too old, and after a change.' },
  ],

  assessment: [
    { id: 'own', kind: 'identify', objective: 0, prompt: 'Which of these is server state?', options: [
      { text: 'The number of seats left on a train', correct: true, because: 'The server owns it, and other people change it. The page has a copy.' },
      { text: 'Whether the menu is open', correct: false, because: 'Only this page knows and cares.' },
      { text: 'The text being typed in a search field', correct: false, because: 'It belongs to the page until it is sent.' },
      { text: 'The column a table is sorted by', correct: false, because: 'It is a choice of this visitor, so it is client state, in the page or in its address.' },
    ] },
    { id: 'poppy', kind: 'predict', objective: 1, prompt: 'The page shows 3 appointments. The other desk books Poppy, and then this desk cancels Milo in `DayList`. What does `DayHeader` show?', sample: 'day-parts.tsx', options: [
      { text: '3 appointments', correct: true, because: 'After the change the day is read again. Milo is gone, and Poppy came with the new copy.' },
      { text: '2 appointments', correct: false, because: 'That would be the old copy without Milo. The page reads the day again instead.' },
      { text: '4 appointments', correct: false, because: 'Milo was cancelled before the day was read again.' },
      { text: '“loading…”, and then 2 appointments', correct: false, because: 'The old copy stays on the page until the new one arrives, and Poppy is in it.' },
    ] },
    { id: 'right', kind: 'boolean', objective: 0, prompt: 'Server state that was read without an error is right for as long as the page is open.', answer: false, because: 'It was right when it was read. Anybody may have changed it since, and the page is not told.' },
    { id: 'order', kind: 'spot-bug', objective: 2, prompt: 'Milo is cancelled on the server, and the page still shows him. Which line causes it?', sample: 'question-bug.tsx', line: 9, because: 'Line 9 reads the day before the server has cancelled anything, so the new copy still has Milo. Wait for the change first, and read after it.' },
    { id: 'badge', kind: 'scenario', objective: 1, prompt: 'The badge in the menu says 5 unread messages, and the inbox shows 4. Each loads its own data. What should you do?', options: [
      { text: 'Let both read one shared copy of the messages', correct: true, because: 'With one copy, they cannot disagree, and one request is enough.' },
      { text: 'Let the inbox tell the badge about every change', correct: false, because: 'Then each new part has to be told too, and one will be forgotten.' },
      { text: 'Load the badge again every second', correct: false, because: 'The two still differ in between, and the server answers the same question all day.' },
      { text: 'Hide the badge while the inbox is open', correct: false, because: 'The other parts of the app still disagree.' },
    ] },
    { id: 'back', kind: 'single', objective: 2, prompt: 'Someone comes back to a day they saw two minutes ago, and its copy is too old. What should the page show?', options: [
      { text: 'The old copy at once, and the new one when it arrives', correct: true, because: 'Most of it is still right, and nobody has to look at an empty page.' },
      { text: '“loading…”, until the new copy arrives', correct: false, because: 'The page throws away something useful, and waits for no reason.' },
      { text: 'The old copy, until the page is loaded again', correct: false, because: 'It would never learn what the other desk did.' },
      { text: 'Nothing, because an old copy is an error', correct: false, because: 'Every copy is a little old. Show it, and say when it was read if that matters.' },
    ] },
    { id: 'typing', kind: 'single', objective: 0, prompt: 'Where should the text of Find a pet be?', options: [
      { text: 'In the state of the page that shows the field', correct: true, because: 'The page owns it, and nobody else needs it.' },
      { text: 'In the shared copy, with the appointments', correct: false, because: 'It would be replaced each time the day is read again.' },
      { text: 'On the server, so that both desks see it', correct: false, because: 'The other desk is looking for another pet.' },
      { text: 'In a library for server state, under its own key', correct: false, because: 'There is nothing to read again. `useState` is enough.' },
    ] },
  ],

  references: [
    { title: 'React: Sharing state between components', url: 'https://react.dev/learn/sharing-state-between-components' },
    { title: 'React: You might not need an effect', url: 'https://react.dev/learn/you-might-not-need-an-effect' },
    { title: 'TanStack Query: Important defaults', url: 'https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults' },
    { title: 'SWR', url: 'https://swr.vercel.app/' },
  ],
}
