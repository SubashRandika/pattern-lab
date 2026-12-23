import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'streaming',
  cast: { square: ['Suspense'], frame: ['ResortPage'], triangle: ['SnowReport'], circle: ['Lifts'], ring: ['HTML'] },

  recap: {
    idea: 'The server sends the page in pieces: first everything outside `Suspense`, then each waiting part when it is ready. The status goes with the first piece.',
    sample: 'recap.tsx',
    use: ['A page made for each visit has a part that is slow', 'The rest of the page is useful without that part'],
    avoid: ['The page is made early and kept. It is already there', 'Nothing on the page makes sense before the slow part has arrived'],
    remember: [
      'An `await` above `Suspense` holds back everything below it.',
      'Decide between 200 and 404 before the first piece. Later is too late.',
      'Put an error boundary around a part, or its failure takes the page with it.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A ski resort’s page shows which lifts are open and how much snow there is. The lifts answer in half a second. The weather station needs one and a half. Both are new for each visit, so the server makes the page when somebody asks for it.' },
    { type: 'evolution', steps: [
      { label: '1. Ask for both, then answer', note: 'The two questions start together, as they should. But the server sends nothing until both are answered. **For a second and a half, the visitor looks at an empty window,** although the title was known from the start.', sample: 'page-1.tsx', marks: [4, 7] },
      { label: '2. Put a Suspense around the snow', note: 'It has a fallback now, and nobody ever sees it. The page still waits at its top, before it gets to `Suspense`. **The first piece leaves as late as before.**', sample: 'page-2.tsx', marks: [5, 8] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The slowest part decides.** Every new question can only make the page later.',
      '**An empty window says nothing.** The visitor cannot tell a slow page from a broken one.',
      '**The browser waits too.** It learns which styles, fonts and scripts to load only when the page arrives.',
    ] },
    { type: 'prose', text: 'How can the server send what it knows, and add the rest later?' },
  ],

  concept: [
    { type: 'prose', text: 'An answer over HTTP does not have to arrive in one go. **Streaming** means that the server sends the first piece of the `HTML` while it still works on the rest. The browser shows each piece as it comes. It is one request and one answer.' },
    { type: 'heading', text: 'Where React cuts' },
    { type: 'prose', text: '`Suspense` is where the page may be cut. React first sends everything outside of it, with the fallbacks. This first piece is called the **shell**. When a waiting part is ready, React sends its `HTML` at the end of the answer, with a small script that puts it in place of the fallback.' },
    { type: 'list', items: [
      '**The order is free.** What is ready first is sent first, wherever it stands on the page.',
      '**A boundary appears as a whole.** Two parts in the same `Suspense` wait for the slower one.',
      '**It does not need the code of your app.** The small script is in the answer. But with JavaScript off, the fallbacks stay.',
    ] },
    { type: 'heading', text: 'Where the wait belongs' },
    { type: 'prose', text: 'Let each part ask for its own data, inside its `Suspense`. An `await` in the page itself holds back everything below it. So the page waits only for what the shell needs.' },
    { type: 'heading', text: 'What the first piece decides' },
    { type: 'prose', text: 'The status and the headers go out before the first piece, and cannot be changed after it. What happens later has to be said in the page:' },
    { type: 'table', head: ['In a waiting part', 'What happens'], rows: [
      ['Nothing found', 'The status stays 200. Next.js shows the not-found page, and asks search engines not to list it'],
      ['A redirect', 'The status stays 200. The browser moves on when it reads that piece'],
      ['An error', 'The fallback stays until React runs in the browser. Then the nearest error boundary takes over'],
    ] },
    { type: 'prose', text: 'So first ask what decides about the whole page, such as whether this resort exists. Keep that question quick, and wait for it.' },
    { type: 'callout', title: 'With Cache Components', text: 'Next.js then makes the shell at the build and sends it before your code runs. Even a check at the top of the page comes too late, and an unknown address answers 200. For a real 404, check in `proxy.ts`, which runs before the page.' },
    { type: 'heading', text: 'When nothing arrives early' },
    { type: 'list', items: [
      '**An `await` above.** Look in the page and in every layout around it.',
      '**The page is made at the build.** Then it is complete, and there is nothing to stream.',
      '**Something on the way collects the answer.** A proxy, a CDN or compression may keep the pieces and pass them on together. It works on your computer, and not on the site. Nginx stops this when the answer has the header `X-Accel-Buffering: no`.',
    ] },
    { type: 'heading', text: 'What React DOM offers' },
    { type: 'prose', text: 'A framework calls these for you:' },
    { type: 'list', items: [
      '`renderToReadableStream` gives the answer as soon as the shell is ready. Its `allReady` waits for everything, for readers that cannot run a script. `renderToPipeableStream` does the same with the streams of Node.js.',
      '`prerender` waits for everything, and is for pages made early. Stopped halfway, it also gives what is left to do, and `resume` does that at the visit.',
      '`renderToString` cannot wait. It sends the fallback, and leaves the part to the browser.',
    ] },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**The page moves.** Every part that arrives late can push away what somebody is reading. Keep room for it.',
      '**More states to design:** each part waits, arrives or fails on its own.',
      '**It is not faster.** The slow part takes as long as before. The visitor just does not wait for it with an empty window.',
    ] },
    { type: 'callout', title: 'React or Next.js?', text: 'The cuts at `Suspense` and the functions above are from React and React DOM. `prerender` is new in React 19, and `resume` in 19.2. `loading.tsx`, `error.tsx`, `notFound` and `redirect` are from Next.js.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Suspense** decides what appears together.',
      '**Fetching Data** starts the questions of a page together.',
      '**Rendering Strategies** decides whether a page is made for each visit at all.',
      '**Hydration** connects the pieces to React in the browser, one by one.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'One file for the whole page', sample: 'loading.tsx',
      notes: [
        { lines: [1, 2], text: 'Next.js puts the page beside it into a `Suspense`, with this as the fallback. The page itself does not change.' },
        { lines: [5, 6], text: 'It is sent at once. Say what is certain, such as the title, and not only that something is loading.' },
      ],
    },
    {
      stage: 'improved', title: 'Each part on its own', sample: 'resort-page.tsx',
      notes: [
        { lines: [5, 8], text: '`ResortPage` waits for nothing, so the title is in the first piece.' },
        { lines: [9, 11], text: '`SnowReport` asks for its own data. Only this place waits for it.' },
        { lines: [12, 14], text: '`Lifts` is ready a second earlier, and appears a second earlier.' },
      ],
    },
    {
      stage: 'recommended', title: 'First decide, then stream', sample: 'any-resort.tsx',
      notes: [
        { lines: [11, 13], text: 'One quick question, before anything is sent. An unknown resort still gets a real 404.' },
        { lines: [18, 18], text: 'If the weather station fails, this message stands in place of the report. The rest of the page stays.' },
        { lines: [23, 25], text: '`Lifts` has a fallback but no boundary for errors. If it fails, `error.tsx` replaces the page: here, a resort without lifts is no use.' },
      ],
    },
    {
      stage: 'real-world', title: 'Without a framework', sample: 'server.tsx',
      notes: [
        { lines: [8, 9], text: 'Waits until the shell is ready, and no longer. An error in the shell ends up in `catch`, while the status is still open.' },
        { lines: [11, 11], text: 'The code that hydrates the page. The browser can load it while the server is still working.' },
        { lines: [12, 12], text: 'When the visitor leaves, React stops waiting for the parts.' },
        { lines: [13, 13], text: 'Called for every error, also for those after the first piece. Nobody else would tell you about them.' },
        { lines: [17, 20], text: 'Only here can the server still answer 500.' },
      ],
    },
  ],

  mistakes: [
    { title: 'Finding out too late that there is no such page', kind: 'assumption', wrong: 'mistake-status-wrong.tsx', right: 'mistake-status-right.tsx', why: 'The page shows “not found” in the end, so it looks right. But the fallback has been sent with the status 200. **Search engines and tools that watch your site see a page that works.** Ask the one quick question first, and stream what is slow.' },
    { title: 'Leaving a failing part to error.tsx', kind: 'implementation', wrong: 'mistake-error-wrong.tsx', right: 'mistake-error-right.tsx', why: '`error.tsx` stands around the page, not around the part. The title and the text have arrived, and the visitor is reading. Then the weather station fails, and **everything is replaced by “Something went wrong”.** A boundary around the part replaces only the part. Next.js can make one for you with `catchError`.' },
    { title: 'A layout that waits', kind: 'performance', wrong: 'mistake-layout-wrong.tsx', right: 'mistake-layout-right.tsx', why: '`loading.tsx` is there, but the window stays empty for half a second. The layout stands around the loading page, so **both wait for the number of open lifts.** And it happens on every page of this layout. Put the part that waits into a `Suspense` of its own.' },
    { title: 'A fallback without room', kind: 'accessibility', wrong: 'mistake-jump-wrong.tsx', right: 'mistake-jump-right.tsx', why: 'One line stands in for a list of four. When the list arrives, **the link moves down just as somebody wants to press it.** Give the place the height that the part will need, or a fallback of the same size.' },
  ],

  assessment: [
    { id: 'order', kind: 'predict', objective: 0, prompt: 'The lifts take 0.5 seconds and the snow takes 1.5. What does the visitor see after one second?', sample: 'question-order.tsx', options: [
      { text: '“Today” and “One moment…”', correct: true, because: 'Both parts are in the same `Suspense`, so they appear together, with the slower one.' },
      { text: '“Today” and the lifts', correct: false, because: 'That would need a `Suspense` around each part.' },
      { text: 'An empty window', correct: false, because: 'The title is outside `Suspense`. It is in the first piece.' },
      { text: 'Only “One moment…”', correct: false, because: 'The title does not wait for anything, so it is there too.' },
    ] },
    { id: 'line', kind: 'spot-bug', objective: 0, prompt: 'The visitor sees nothing for 1.5 seconds. Which line holds the page back?', sample: 'question-line.tsx', line: 6, because: 'The page waits here, before it gets to anything it could send. The lifts even start only afterwards. Move the snow into a part of its own, inside `Suspense`.' },
    { id: 'status', kind: 'boolean', objective: 1, prompt: 'A part inside `Suspense` calls `notFound()` half a second after the first piece. The answer then has the status 404.', answer: false, because: 'The status was sent with the first piece, and it was 200. The page can still say that nothing was found.' },
    { id: 'above', kind: 'single', objective: 1, prompt: 'A shop’s product page is made for each visit. Which question should it wait for before it sends anything?', options: [
      { text: 'Whether this product exists', correct: true, because: 'It decides about the whole answer: 200 or 404. It is also quick.' },
      { text: 'What others have bought with it', correct: false, because: 'The page is useful without it. Let it follow.' },
      { text: 'How many are left in each shop', correct: false, because: 'It matters, but it does not change the status. It can wait in its own place.' },
      { text: 'All of them, to be safe', correct: false, because: 'Then the slowest decides when the visitor sees anything.' },
    ] },
    { id: 'proxy', kind: 'scenario', objective: 2, prompt: 'On your computer, the page arrives in pieces. On the real site, it arrives complete after 1.5 seconds. The code is the same. Where do you look first?', options: [
      { text: 'At what stands between the server and the browser, such as a proxy', correct: true, because: 'It may collect the pieces and pass them on together. Many do so unless they are told not to.' },
      { text: 'At the `Suspense` boundaries', correct: false, because: 'They work: on your computer, the pieces are there.' },
      { text: 'At the weather station, which may be slower there', correct: false, because: 'Then the snow would be late, but the title would still come first.' },
      { text: 'At hydration', correct: false, because: 'It connects the page to React. The pieces appear without it.' },
    ] },
    { id: 'fails', kind: 'single', objective: 2, prompt: 'A slow part fails after the first piece. It has a `Suspense`, but no error boundary of its own, and there is an `error.tsx` beside the page. What does the visitor end up with?', options: [
      { text: '`error.tsx` in place of the whole page', correct: true, because: 'It is the nearest boundary, and it stands around the page.' },
      { text: 'The page, with `error.tsx` in place of the part', correct: false, because: 'That needs a boundary around the part.' },
      { text: 'The page, with the fallback for ever', correct: false, because: 'Only while React is not running. Then the error reaches the nearest boundary.' },
      { text: 'The browser’s own error page, for the status 500', correct: false, because: 'The status 200 has been sent already.' },
    ] },
    { id: 'which', kind: 'identify', objective: 0, prompt: 'Which of these pages gains from streaming?', options: [
      { text: 'A bank’s overview: the name at once, the balance from a slow system', correct: true, because: 'It is made for each visit, and most of it does not need the slow answer.' },
      { text: 'A blog post that is made at the build', correct: false, because: 'It is complete before anybody asks. There is nothing to wait for.' },
      { text: 'A page with one number that takes a second, and nothing else', correct: false, because: 'There is nothing useful to send first, apart from the message that it is loading.' },
      { text: 'A calculator that works in the browser only', correct: false, because: 'The server has no slow part to send later.' },
    ] },
  ],

  references: [
    { title: 'React DOM: renderToReadableStream', url: 'https://react.dev/reference/react-dom/server/renderToReadableStream' },
    { title: 'React: Suspense', url: 'https://react.dev/reference/react/Suspense' },
    { title: 'Next.js: Streaming', url: 'https://nextjs.org/docs/app/guides/streaming' },
    { title: 'Next.js: loading.js', url: 'https://nextjs.org/docs/app/api-reference/file-conventions/loading' },
    { title: 'Next.js: catchError', url: 'https://nextjs.org/docs/app/api-reference/functions/catchError' },
  ],
}
