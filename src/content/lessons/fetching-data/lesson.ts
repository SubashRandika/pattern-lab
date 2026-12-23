import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'fetching-data',
  cast: { frame: ['MemberPage'], square: ['getMember'], circle: ['CourseList'], triangle: ['KilnTimes'], bar: ['getCourses'], ring: ['member'] },

  recap: {
    idea: 'Let each part ask for the data it shows. Start together what does not depend on each other, and let `cache` ask once for each visit.',
    sample: 'recap.tsx',
    use: ['A Server Component shows data from a database or a service', 'Several parts of a page need the same record'],
    avoid: ['The data depends on what somebody does in the browser, such as typing. Load it there, with a library'],
    remember: [
      'Two `await`s in a row are two waits. Use `Promise.all` when neither needs the other.',
      '`cache` lasts for one visit. `\'use cache\'` lasts longer, and is shared by everyone.',
      'Never keep a person’s data in a variable of a server file.',
      'Do not ask your own server for its own data. Call the function.',
    ],
  },

  discover: [
    { type: 'prose', text: 'Members of a pottery studio open their page before they come in. It greets them, lists the courses at their price, and says when the kiln is fired and which shelf is theirs. The page is a Server Component, so it can ask the database itself.' },
    { type: 'evolution', steps: [
      { label: '1. One after the other', note: 'The page asks for the member, then for the courses, then for the kiln times. Each `await` holds up the next line. With 200 milliseconds for an answer, **the page takes 600, although the courses and the kiln do not need each other.**', sample: 'member-page-1.tsx', marks: [5, 7] },
      { label: '2. Each part for itself', note: 'Every part now asks for what it shows. React starts them all, so the courses and the kiln times load side by side: 400 milliseconds. But all three need the member, and **the database is asked for the same person three times.** Each part also still waits for the member before it asks its own question.', sample: 'member-page-2.tsx', marks: [10, 11] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The waits hide in the code.** Three short lines look fast, and nothing says that they stand in a queue.',
      '**It grows with the page.** Every new part adds a wait, or one more question about the same member.',
      '**The obvious way out is worse.** Load everything at the top, and every part between has to pass it on.',
    ] },
    { type: 'prose', text: 'Can each part ask for what it needs, without waiting for the others and without asking twice?' },
  ],

  concept: [
    { type: 'prose', text: 'A Server Component may be `async`. It asks for its data, waits, and returns the finished part. There is no effect, no loading state and no address on your server to call. That leaves three questions: where to ask, when to start, and how long to keep the answer.' },
    { type: 'heading', text: 'Ask where it is shown' },
    { type: 'prose', text: '`CourseList` shows courses, so it asks for them. `MemberPage` then only puts parts together. You can move a part to another page, or remove it, and its question goes with it.' },
    { type: 'heading', text: 'Start together' },
    { type: 'prose', text: 'A question starts when you call the function. `await` only waits for the answer. So call first, and wait afterwards: `Promise.all` takes several questions that are on their way, and waits until all have been answered.' },
    { type: 'list', items: [
      '**Neither needs the other:** start them together. The part takes as long as the slowest.',
      '**One needs the answer of the other,** such as the bookings of a person you have to find first: then the wait is real. Ask one after the other, or let the database answer both at once.',
    ] },
    { type: 'prose', text: 'Parts beside each other start together without your help. React does not wait for one before it starts the next. A part **inside** another one that waits starts only when that one is done.' },
    { type: 'heading', text: 'Ask once for each visit' },
    { type: 'prose', text: '`cache` from React wraps a function. While one page is made for one visit, the first call asks, and every other call gets the same promise. So `CourseList` and `KilnTimes` may both call `getMember`, and the database is asked for the `member` once.' },
    { type: 'list', items: [
      '**It ends with the visit.** The next visitor asks again, and gets their own `member`.',
      '**It compares what you pass.** The text `\'m1\'` is the same twice. Two objects are two questions, even when they look alike, so pass simple values.',
      '**Wrap it once,** at the top of a file, and import it from there. A new function wrapped inside a component starts with nothing at every call.',
      '**`fetch` does it already.** Several parts that ask for the same address in one visit make one request.',
    ] },
    { type: 'heading', text: 'Keep it for longer' },
    { type: 'prose', text: 'The courses change twice a year and are the same for everyone. With Cache Components, `\'use cache\'` keeps the answer of `getCourses` for the next visitors too:' },
    { type: 'list', items: [
      '**`cacheLife(\'days\')`** says how old it may be.',
      '**`cacheTag(\'courses\')`** gives it a name. When a teacher saves a course, the function that saves it calls `updateTag(\'courses\')`, and the next visit asks again.',
      '**Everyone shares it.** Next.js stops with an error when you read a cookie inside. Read it outside, and pass in what you need. Each value passed in then has an answer of its own.',
    ] },
    { type: 'table', head: ['What differs', 'React’s cache', 'Next.js’s use cache'], rows: [
      ['Needs', 'A Server Component', 'Cache Components switched on'],
      ['Lasts', 'For one visit', 'As long as you say'],
      ['Shared by', 'The parts of one page', 'All visitors'],
      ['Good for', 'Who is signed in', 'Courses, opening hours'],
    ] },
    { type: 'heading', text: 'Show what is ready' },
    { type: 'prose', text: 'Put a part that waits inside `Suspense`. The rest of the page is sent first, and the part follows in the same answer. Without it, the slowest question holds up the whole page.' },
    { type: 'heading', text: 'When the browser should ask' },
    { type: 'prose', text: 'Suggestions while somebody types, a list that loads more as you scroll, or a number that must stay up to date: these depend on what happens in the browser. Load them there with a library that keeps and refreshes the answers.' },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**Questions are spread over the files.** To see all that a page asks, you have to look into its parts.',
      '**A list can ask too often.** Fifty rows that each ask for their own teacher are fifty questions. Ask once for all of them, in the part that makes the list.',
      '**What you keep can be old.** Decide how old together with the people who write it.',
    ] },
    { type: 'callout', title: 'React or Next.js?', text: '`async` components, `cache` and `Suspense` are from React. `cache` works in Server Components only. `\'use cache\'`, `cacheLife`, `cacheTag` and `updateTag` are from Next.js. `Promise.all` is JavaScript.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Rendering Strategies** decides when a whole page is made, and how old it may be.',
      '**The Server-Client Boundary** decides which fields go on to the browser.',
      '**Reading Resources with `use`** starts a question on the server and reads the answer in a Client Component.',
      '**Server State and Client State** loads and refreshes data in the browser.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'Ask once for each visit', sample: 'member.ts',
      notes: [
        { lines: [6, 6], text: '`cache` wraps the function once, for the whole app. Every part imports `getMember` from here.' },
        { lines: [7, 7], text: 'It takes no arguments and finds out itself who is there. So no part can ask for the wrong person, and every call is the same question.' },
      ],
    },
    {
      stage: 'improved', title: 'Start together', sample: 'course-list.tsx',
      notes: [
        { lines: [5, 5], text: 'Both functions are called before anything waits. `getMember` may be on its way already, for another part.' },
        { lines: [11, 11], text: '`CourseList` needs both answers here. A part that needs only one should not wait for two.' },
      ],
    },
    {
      stage: 'recommended', title: 'Put the parts together', sample: 'member-page.tsx',
      notes: [
        { lines: [11, 11], text: '`MemberPage` waits for nothing, so its heading is sent at once.' },
        { lines: [15, 17], text: 'Each part has a fallback of its own, and appears when its own data is there.' },
        { lines: [18, 23], text: '`CourseList` and `KilnTimes` start side by side. The database is asked for the `member` once, and the page takes as long as its slowest question.' },
      ],
    },
    {
      stage: 'real-world', title: 'Keep what is the same for all', sample: 'courses.ts',
      notes: [
        { lines: [7, 8], text: 'Next.js keeps the answer of `getCourses`. This needs Cache Components.' },
        { lines: [9, 9], text: 'After a day, the next visit starts a new question.' },
        { lines: [10, 10], text: 'The name for “ask again now”. A change to a course then shows at once, and not after a day.' },
      ],
    },
  ],

  mistakes: [
    { title: 'A person’s data in a variable of the file', kind: 'implementation', wrong: 'mistake-shared-wrong.ts', right: 'mistake-shared-right.ts', why: 'On the server, a file is loaded once for all visitors. Ines opens the page, and the variable keeps the answer. **Kofi opens it next, and reads the name and the shelf of Ines.** At your own desk you never see it, because you are the only visitor. `cache` keeps the answer for one visit only.' },
    { title: 'Taking cache for a store', kind: 'assumption', wrong: 'mistake-store-wrong.ts', right: 'mistake-store-right.ts', why: '`cache` forgets when the page has been made. A thousand visits are still a thousand questions about the same courses. To keep an answer between visits, use `\'use cache\'`, and say for how long.' },
    { title: 'Loading at the top and handing it down', kind: 'maintainability', wrong: 'mistake-down-wrong.tsx', right: 'mistake-down-right.tsx', why: '`Sidebar` takes a member that it does not use, only to pass it on, and its link waits for the database. Let `Shelf` ask. Another part that needs the member can ask too, and `cache` makes it one question.' },
    { title: 'Asking your own server over the network', kind: 'overengineering', wrong: 'mistake-own-wrong.tsx', right: 'mistake-own-right.tsx', why: 'This component runs on the server already. The request leaves the server only to come back to it, and the answer is turned into text and back. While the site is being built, there may be nobody to answer. Call the function that the address would call.' },
  ],

  assessment: [
    { id: 'time', kind: 'single', objective: 0, prompt: 'A part asks for the weather (300 ms), the opening hours (200 ms) and the news (100 ms), each with its own `await`, one line after the other. None needs another. How long does it wait, and how long with `Promise.all`?', options: [
      { text: '600 ms, and 300 ms with `Promise.all`', correct: true, because: 'In a row the waits add up. Together, the slowest one counts.' },
      { text: '300 ms both times, because the component is `async`', correct: false, because: '`async` allows waiting. It does not start the next line earlier.' },
      { text: '600 ms, and 200 ms with `Promise.all`', correct: false, because: 'It waits until all have answered, so for the slowest, not for the average.' },
      { text: '600 ms both times. `Promise.all` only makes the code shorter', correct: false, because: 'All three questions are on their way before the waiting begins.' },
    ] },
    { id: 'args', kind: 'predict', objective: 1, prompt: 'How often is the database asked during one visit?', sample: 'question-args.tsx', options: [
      { text: 'Twice, because each call passes a new object', correct: true, because: '`cache` compares what you pass, as `Object.is` does. Two objects are never the same. Pass the id itself.' },
      { text: 'Once, because both ask for `\'m1\'`', correct: false, because: 'React does not look into the objects.' },
      { text: 'Once, because both parts are on the same page', correct: false, because: 'That is needed, but not enough: they must also pass the same value.' },
      { text: 'Never. `cache` answers', correct: false, because: 'The first question of every visit has to be asked.' },
    ] },
    { id: 'depends', kind: 'scenario', objective: 0, prompt: 'A page finds a workshop by the name in its address. Then it needs the seats left, by the id of the workshop, and the news of the studio. What do you start together?', options: [
      { text: 'The workshop and the news. The seats follow when the id is known', correct: true, because: 'Only the seats depend on another answer. The news needs nothing.' },
      { text: 'All three, with `Promise.all`', correct: false, because: 'The question about the seats needs an id that is not there yet.' },
      { text: 'Nothing. One dependency means that all wait in a row', correct: false, because: 'The news would wait for two answers that it does not need.' },
      { text: 'The seats and the news. The workshop follows', correct: false, because: 'Without the workshop there is no id to ask for its seats.' },
    ] },
    { id: 'inside', kind: 'spot-bug', objective: 1, prompt: 'Both parts show the same shelf, but the database is asked twice. Which line causes it?', sample: 'question-inside.tsx', line: 5, because: 'Every call of `Shelf` wraps a new function, which knows nothing of the other. Wrap it once, outside the components.' },
    { id: 'parts', kind: 'boolean', objective: 1, prompt: 'If four parts of a page call the same function wrapped in `cache` without arguments, you should load the data once at the top instead.', answer: false, because: 'They share one question already. Loading it at the top would only make the parts between pass it on.' },
    { id: 'which', kind: 'identify', objective: 2, prompt: 'Which of these may a function with `\'use cache\'` and no arguments keep?', options: [
      { text: 'The list of courses with their usual prices', correct: true, because: 'It is the same for everyone, and may be a day old.' },
      { text: 'The name of the person who is signed in', correct: false, because: 'It differs for each visitor, and the answer is shared by all of them.' },
      { text: 'The messages of a member', correct: false, because: 'They are private, and a shared answer is the wrong place for them.' },
      { text: 'Whether a payment has just arrived', correct: false, because: 'That must be right now, and must not be a kept answer.' },
    ] },
    { id: 'tag', kind: 'scenario', objective: 2, prompt: 'The courses are kept for days. A teacher corrects a price and wants to see it at once. What do you do?', options: [
      { text: 'Give the kept answer a tag, and call `updateTag` with it when a course is saved', correct: true, because: 'The answer is thrown away exactly when it is wrong, and kept for days otherwise.' },
      { text: 'Keep the courses for one second only', correct: false, because: 'Then the database is asked almost all the time, for a change that happens twice a year.' },
      { text: 'Use `cache` from React instead', correct: false, because: 'It would show the new price, but ask the database at every visit.' },
      { text: 'Tell the teacher to load the page again', correct: false, because: 'The kept answer is on the server. Loading the page again gives the same one.' },
    ] },
    { id: 'shared', kind: 'boolean', objective: 2, prompt: 'On the server, a variable at the top of a file is safe for the data of the person who is signed in, because every visit loads the file again.', answer: false, because: 'The file is loaded once and serves everyone. The next visitor would read the data of the one before.' },
  ],

  references: [
    { title: 'Next.js: Fetching Data', url: 'https://nextjs.org/docs/app/getting-started/fetching-data' },
    { title: 'Next.js: use cache', url: 'https://nextjs.org/docs/app/api-reference/directives/use-cache' },
    { title: 'React: cache', url: 'https://react.dev/reference/react/cache' },
  ],
}
