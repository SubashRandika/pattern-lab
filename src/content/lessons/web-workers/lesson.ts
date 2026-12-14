import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'web-workers',
  cast: { square: ['ProductSearch'], bar: ['rank'], ring: ['result'] },

  recap: {
    idea: 'JavaScript on a page runs on one thread, which also handles typing and drawing. A Web Worker runs a script on another thread, so a long calculation no longer freezes the page. The page and the worker talk only through messages, and every message is copied.',
    sample: 'recap.tsx',
    use: ['A calculation that blocks typing or scrolling, measured as slow, and that depends on what changes', 'Reading large files, searching large data, working on images'],
    avoid: ['Work that is quick, or that `useMemo` can skip', 'Work that needs the page: the DOM, React state or the elements on screen'],
    remember: [
      'Make the worker in an effect with `new Worker(new URL(\'./search.worker.ts\', import.meta.url))`, and `terminate()` it in the cleanup.',
      'Messages are copied. Send data, never functions or elements, and only what the worker needs.',
      'A reply comes later. Keep which text it answers, and show that the results are out of date until then.',
      'Measure first. A worker adds a file, messages and states to handle.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A shop’s search box ranks 100,000 products by how well their names match what you type. It runs in the browser, so results appear without asking the server. But typing feels sticky: letters appear late, and on a slow phone the box seems to stop.' },
    { type: 'evolution', steps: [
      { label: '1. Rank while rendering', note: 'Every letter ranks all 100,000 names. **Until the ranking ends, the box cannot show the letter**: the browser runs one piece of JavaScript at a time, and typing waits behind it.', sample: 'search-1.tsx', marks: [7, 7] },
      { label: '2. useMemo', note: '`useMemo` skips the work only when `query` is the same as last time. Here `query` is exactly what changed, so every letter still ranks everything.', sample: 'search-2.tsx', marks: [7, 7] },
      { label: '3. Wait for a pause', note: 'The ranking now runs once, 300 milliseconds after the last letter, so typing is quick. But when it runs, **the page freezes as before**, and a letter typed then waits for it.', sample: 'search-3.tsx', marks: [10, 13] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**The data grows.** A catalogue, a log or a file of sales gets longer, and so does the work.',
      '**Devices differ.** The laptop it was built on is quicker than the phones many people use.',
      '**React cannot split it.** React can pause between components to handle a key press, but not in the middle of one function.',
    ] },
    { type: 'prose', text: 'How can the ranking run without stopping the page?' },
  ],

  concept: [
    { type: 'prose', text: 'A page has one **main thread**. It runs your JavaScript, handles keys and clicks, and lays out and draws the page, one task at a time. While a function runs, nothing else happens. `useTransition` and `useDeferredValue` let React handle typing between components, but they cannot stop one long function in the middle either.' },
    { type: 'prose', text: 'A **Web Worker** is a browser feature that runs a script on a thread of its own. It has no `document`, no `window` and no React, so it cannot touch the page. The page and the worker talk only through messages.' },
    { type: 'table', head: ['Step', 'On the page', 'In the worker'], rows: [
      ['Start', '`new Worker(new URL(\'./search.worker.ts\', import.meta.url))`', 'The file runs once, and waits for messages'],
      ['Send', '`worker.postMessage({ query })`', '`self.onmessage` gets a copy, in `event.data`'],
      ['Reply', '`worker.onmessage` gets a copy, in `event.data`', '`self.postMessage(reply)`'],
      ['Stop', '`worker.terminate()`', 'Stops at once, even in the middle of a function'],
    ] },
    { type: 'code', sample: 'search.worker.ts', marks: [7, 11] },
    { type: 'heading', text: 'Messages are copies' },
    { type: 'prose', text: '`postMessage` copies its data with the structured clone algorithm. Objects, arrays, strings, numbers, `Date`, `Map`, `Set`, `File` and `ArrayBuffer` can be copied. Functions, DOM elements and React elements cannot: `postMessage` throws a `DataCloneError`. Copying takes time on both threads, so send only what the worker needs. An `ArrayBuffer` can also be moved instead of copied, with `postMessage(buffer, [buffer])`. Then the page’s buffer is left empty.' },
    { type: 'heading', text: 'In React and Next.js' },
    { type: 'prose', text: 'Workers exist only in the browser, so make one in an effect of a Client Component, and stop it in the cleanup. Next.js recognises `new Worker(new URL(…, import.meta.url))`, and bundles the worker file with everything it imports.' },
    { type: 'code', sample: 'product-search.tsx', marks: [11, 22] },
    { type: 'prose', text: 'A worker handles its messages one at a time, in the order they were sent, so the last reply answers the last text. Until it comes, the results on screen are out of date. `ProductSearch` keeps the text each reply answers in `result`, so it can tell, and says “Searching…”.' },
    { type: 'callout', title: 'Pattern or API?', text: 'Web Workers are a **browser API**, not part of React. Moving slow work off the main thread is a **performance practice**. Libraries such as Comlink turn the messages into function calls. They are a convenience, not a requirement.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Typing and scrolling stay smooth while the work runs', 'A second file, and messages instead of function calls'],
      ['Work that would freeze the page can run as long as it needs', 'Results that arrive later, with a state for “not yet”'],
      ['The page can show progress, or stop the work', 'Copying data both ways, and no access to the page'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Memoization** skips work whose inputs did not change. Try it first.',
      '**Effects** starts and stops things outside React, as here.',
      '**Measuring Performance** finds the long tasks that block the page.',
      '**List Virtualization** helps when the slow part is the page itself, not a calculation.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'The worker', sample: 'search.worker.ts',
      notes: [
        { lines: [1, 2], text: 'The worker imports the products and `rank` itself, so the page never sends them.' },
        { lines: [4, 5], text: 'The messages in both directions. The reply repeats the text it answers.' },
        { lines: [7, 11], text: 'For each message, rank, and send the result back. This runs on the worker’s thread.' },
      ],
    },
    {
      stage: 'improved', title: 'Start, send and stop', sample: 'search-worker.tsx',
      notes: [
        { lines: [10, 15], text: 'One worker for the life of the component, made in an effect and stopped in its cleanup.' },
        { lines: [17, 20], text: 'Typing sets the text at once, and sends it to the worker. The page does no ranking.' },
      ],
    },
    {
      stage: 'recommended', title: 'Show when results are out of date', sample: 'product-search.tsx',
      notes: [
        { lines: [8, 9], text: '`result` keeps the text it answers. When that is not the text in the box, the results are out of date.' },
        { lines: [20, 21], text: 'The type `Request` checks the message before it is sent.' },
        { lines: [28, 31], text: 'The status says “Searching…”, and the old results stay, faded and marked `aria-busy`, until the new ones arrive.' },
      ],
    },
    {
      stage: 'real-world', title: 'Read a large file', sample: 'csv-import.tsx',
      notes: [
        { lines: [10, 18], text: 'A worker that reads sales files, with its reply handled as before.' },
        { lines: [20, 24], text: 'Sending a `File` does not read it. The worker reads it with `file.text()` and adds it up, so the page never handles the text.' },
      ],
    },
  ],

  applications: [
    { title: 'Search in the browser', why: 'Ranking or filtering a large catalogue at every letter, without asking the server.', sample: 'product-search.tsx' },
    { title: 'Reading files', why: 'Spreadsheets, logs and exports that people open in the page. The worker reads and adds up the file, and replies with a summary.', sample: 'csv-import.tsx' },
    { title: 'Images', why: 'Resizing or compressing a photo before it is uploaded. Workers can draw with `OffscreenCanvas`.' },
    { title: 'Code editors', why: 'Editors such as Monaco run the services that check and complete code in workers, so typing stays quick in a large file.' },
  ],

  mistakes: [
    { title: 'A worker made while rendering', kind: 'implementation', wrong: 'mistake-render-wrong.tsx', right: 'search-worker.tsx', why: 'Every render makes another worker, and none is ever stopped: three letters leave four workers running. Make it once in an effect, and `terminate()` it in the cleanup.' },
    { title: 'Sending the whole list with every letter', kind: 'performance', wrong: 'mistake-copy-wrong.tsx', right: 'search-worker.tsx', why: '`postMessage` copies its data, so every letter copies 100,000 names, on the very thread you meant to free. Let the worker import the data, or send it once, and then send only the text.' },
    { title: 'Sending a function', kind: 'assumption', wrong: 'mistake-function-wrong.tsx', right: 'search-worker.tsx', why: 'Messages are copied, and functions cannot be. `postMessage` throws a `DataCloneError`, and nothing reaches the worker. Put the rule in the worker’s own code, and send only data.' },
    { title: 'A worker for thirty countries', kind: 'overengineering', wrong: 'mistake-small-wrong.tsx', right: 'mistake-small-right.tsx', why: 'Filtering thirty names is quick. The worker adds a file, messages, and a moment when the list shows old results, for nothing. Filter while rendering, and move work to a worker only when measuring shows it blocks the page.' },
  ],

  assessment: [
    { id: 'what', kind: 'single', objective: 0, prompt: 'What does a Web Worker give you?', options: [
      { text: 'A thread of its own, so a long calculation runs while the page keeps responding', correct: true, because: 'The main thread stays free for typing and drawing.' },
      { text: 'Faster JavaScript', correct: false, because: 'The work takes as long as before. It just no longer blocks the page.' },
      { text: 'A way to change the page from another thread', correct: false, because: 'A worker has no `document`. It can only send messages.' },
      { text: 'A way to run React components in the background', correct: false, because: 'There is no React in a worker. It runs plain JavaScript.' },
    ] },
    { id: 'memo', kind: 'boolean', objective: 0, prompt: '`useMemo` keeps typing smooth when the slow calculation depends on the text being typed.', answer: false, because: 'The text changes at every letter, so `useMemo` runs the calculation every time.' },
    { id: 'dom', kind: 'boolean', objective: 0, prompt: 'Code in a worker can change the elements on the page.', answer: false, because: 'A worker has no `document`. It sends a message, and the page changes itself.' },
    { id: 'pending', kind: 'predict', objective: 1, prompt: 'The user types “t”, “te” and “tea” quickly. So far, the worker has answered “t” and “te”. What does the page show?', sample: 'product-search.tsx', options: [
      { text: 'The matches for “te”, faded, and “Searching…”', correct: true, because: '`result.query` is “te” and the box holds “tea”, so `pending` is true until the last reply.' },
      { text: 'The matches for “tea”', correct: false, because: 'The worker has not answered “tea” yet.' },
      { text: 'No matches, and “Searching…”', correct: false, because: 'The old results stay until the new ones arrive.' },
      { text: 'The matches for “te”, and “20 best matches”', correct: false, because: 'They answer “te”, not the text in the box, so the status says “Searching…”.' },
    ] },
    { id: 'closure', kind: 'spot-bug', objective: 1, prompt: 'The worker replies to every letter, yet no result ever appears. Which line causes it?', sample: 'question-closure.tsx', line: 13, because: 'The handler was made by the effect at the first render, so `query` in it is always the empty text, and no reply matches. Keep the text each reply answers in state, as `ProductSearch` does with `result`.' },
    { id: 'send', kind: 'identify', objective: 1, prompt: 'Which of these can be sent to a worker with `postMessage`?', options: [
      { text: '`{ query: \'tea\', limit: 20 }`', correct: true, because: 'Plain data is copied.' },
      { text: '`{ query, keep: inStock }`, where `inStock` is a function', correct: false, because: 'Functions cannot be copied. It throws a `DataCloneError`.' },
      { text: '`inputRef.current`, the search box', correct: false, because: 'DOM elements cannot be copied.' },
      { text: '`<li>Tea</li>`', correct: false, because: 'A React element cannot be copied either.' },
    ] },
    { id: 'countries', kind: 'scenario', objective: 2, prompt: 'A form filters a list of thirty countries as you type. A colleague wants to move the filter to a worker, “to be safe”. What do you say?', options: [
      { text: 'Keep it while rendering. Thirty names are quick, and a worker only adds work', correct: true, because: 'Measure first. Move work to a worker when it blocks the page.' },
      { text: 'Yes, every filter belongs in a worker', correct: false, because: 'Each worker adds a file, messages and a state for “not yet”.' },
      { text: 'Yes, and send it the list with every letter', correct: false, because: 'That copies the list at every letter, and the filter was not slow.' },
      { text: 'Wrap the filter in `useMemo` and a worker', correct: false, because: 'Neither is needed for thirty names.' },
    ] },
    { id: 'file', kind: 'scenario', objective: 2, prompt: 'People open large sales files in the page, and the page freezes while it adds them up. What fits best?', options: [
      { text: 'Send the `File` to a worker, which reads it and replies with the totals', correct: true, because: 'The reading and the adding run off the main thread, and only the summary comes back.' },
      { text: 'Add them up in an effect', correct: false, because: 'An effect runs on the main thread too, so the page still freezes.' },
      { text: 'Wrap the sum in `useMemo`', correct: false, because: 'Each file is new, so there is nothing to reuse.' },
      { text: 'Use `useTransition`', correct: false, because: 'React can pause between components, not in the middle of the function that adds up the file.' },
    ] },
  ],

  references: [
    { title: 'MDN: Using Web Workers', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers' },
    { title: 'MDN: The structured clone algorithm', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Structured_clone_algorithm' },
    { title: 'MDN: Transferable objects', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Transferable_objects' },
    { title: 'Next.js: Lazy loading, new URL() and new Worker()', url: 'https://nextjs.org/docs/app/guides/lazy-loading' },
    { title: 'web.dev: Optimize long tasks', url: 'https://web.dev/articles/optimize-long-tasks' },
  ],
}
