import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'cancelling-requests',
  cast: { square: ['AbortController'], triangle: ['signal'], circle: ['searchFlights'], ring: ['query'], bar: ['Results'], frame: ['DepartureSearch'] },

  recap: {
    idea: 'An `AbortController` stops a request that is no longer wanted. Make one in each run of the effect, hand its `signal` to the request, and call `abort()` in the cleanup. A stopped request is not an error.',
    sample: 'recap.tsx',
    use: ['Searches and lists that change with each letter or filter', 'Requests that should stop when the person leaves, or after a time'],
    avoid: ['Changes such as booking or saving: the server may already have done them', 'One controller shared by every request: once aborted, it stays aborted'],
    remember: [
      'A new controller for each request, aborted in the cleanup.',
      'When your own controller aborted, the rejection is not an error: show nothing.',
      '`AbortSignal.timeout(ms)` gives up after a time, with a `TimeoutError`.',
      'A function between you and the request must hand the signal on.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building the departures search of an airport. Each letter typed into “Destination” asks the server for the matching flights. A search takes half a second; one letter matches many flights and takes almost a second.' },
    { type: 'evolution', steps: [
      { label: '1. Ignoring old answers', note: 'As in **Effects**, the cleanup marks the last search as old, so its answer is ignored. The page is right. But typing “lisbon” starts **six searches**, and all six run to the end: the server works for nothing, and a phone on a slow network downloads five answers that are thrown away.', sample: 'search-1.tsx', marks: [9, 14] },
      { label: '2. Waiting for a pause', note: 'The search starts only after a pause of 0.3 seconds. There are fewer searches, but every search now waits, and one started before the next pause **still runs to the end**.', sample: 'search-2.tsx', marks: [9, 18] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Ignoring is not stopping.** The request goes on: the server works, the network carries the answer, and nobody reads it.',
      '**Slow answers pile up.** On a busy server, old searches take the place of the one that matters.',
      '**Leaving does not stop anything.** A page that closes leaves its requests running.',
    ] },
    { type: 'prose', text: 'A search that is no longer wanted should stop, on the page and on the server. How?' },
  ],

  concept: [
    { type: 'prose', text: 'An `AbortController` comes from the browser. Hand its `signal` to a request, and `abort()` stops it: `fetch` stops the download and closes the request, and the promise rejects with an `AbortError`. A server that watches for closed requests can stop its work too. In an effect, make a new controller in each run, and abort it in the cleanup.' },
    { type: 'code', sample: 'basic.tsx', marks: [9, 15] },
    { type: 'list', items: [
      'The cleanup runs before the next run of the effect, so **each new letter stops the search before it**.',
      'It also runs when the component leaves the page, so **leaving stops the last search**.',
      'In Strict Mode, React runs each effect twice on purpose, so the first search is stopped at once. Only the second runs.',
      'A stopped request rejects. When your own controller aborted, that is not an error: show nothing.',
    ] },
    { type: 'heading', text: 'Your own functions' },
    { type: 'prose', text: 'A function between your component and the request must take the signal and hand it on. One that waits by itself should listen to the signal and stop. `searchFlights` stands for the server here: it stops its work when the signal aborts, and rejects with the signal’s reason.' },
    { type: 'code', sample: 'flights.ts', marks: [28, 42] },
    { type: 'heading', text: 'Giving up after a time' },
    { type: 'prose', text: '`AbortSignal.timeout(ms)` makes a signal that aborts by itself, with a `TimeoutError`. `AbortSignal.any` makes one signal from several: it aborts when the first of them does. So a stopped search and a slow one can be told apart.' },
    { type: 'code', sample: 'timeout.tsx', marks: [12, 19] },
    { type: 'heading', text: 'What to stop' },
    { type: 'table', head: ['The request', 'Stop it?'], rows: [
      ['A search, a list, a preview: anything you only read', 'Yes, when it is no longer wanted'],
      ['A request that takes too long', 'Yes, after a time, and say so'],
      ['A change, such as booking or saving', 'No: the server may already have done it. Let it finish, and show the answer'],
    ] },
    { type: 'prose', text: 'Libraries do this for you when you let them. TanStack Query hands a `signal` to your query function, and aborts it when no component needs the query any more, if the function passes the signal on.' },
    { type: 'callout', title: 'Pattern or API?', text: '`AbortController` and `AbortSignal` come from **the browser**, and work in Node too. Stopping the requests that the page no longer waits for is a **state technique**: what the page asks for stays in step with what it shows.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Requests that end when nobody wants them', 'A controller and a cleanup in each effect'],
      ['Less data on slow networks', 'Every function on the way must hand the signal on'],
      ['A time limit, with its own message', 'Rejections to tell apart: stopped, too slow, or failed'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Effects** ignores old answers, the first step. Stopping the request is the next.',
      '**Actions** sends changes to the server. Those are not stopped this way.',
      '**Suspense** reads data from a cache, which can keep an answer for the next time it is wanted.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Stop the last search', sample: 'basic.tsx',
      notes: [
        { lines: [11, 11], text: 'A new controller in each run of the effect: one for each search.' },
        { lines: [12, 14], text: 'When the controller aborted, the rejection is expected. Anything else is logged.' },
        { lines: [15, 15], text: 'The next letter, or leaving the page, runs the cleanup, which stops this search.' },
      ],
    },
    {
      stage: 'improved', title: 'Give up after a time', sample: 'timeout.tsx',
      notes: [
        { lines: [13, 13], text: 'One signal that aborts when the effect cleans up, or after `giveUpAfter` milliseconds, whichever comes first.' },
        { lines: [17, 19], text: 'Stopped by the cleanup: nothing to say. Too slow: a `TimeoutError`, with its own message. Anything else: the search failed.' },
      ],
    },
    {
      stage: 'recommended', title: 'A hook for the search', sample: 'search.tsx',
      notes: [
        { lines: [10, 23], text: '`useDepartures` keeps the controller, the time limit and the messages in one place. The page only passes `query`.' },
        { lines: [25, 25], text: 'Searching is derived: the answer kept is for another `query` than the one typed. No flag to keep in step.' },
        { lines: [35, 37], text: 'The status says “Searching…”; the results appear when the answer for the current `query` is there.' },
      ],
    },
    {
      stage: 'typescript', title: 'A function that listens to the signal', sample: 'flights.ts',
      notes: [
        { lines: [23, 26], text: 'A signal that has already aborted stops the request before it starts.' },
        { lines: [28, 32], text: 'On abort: stop the work, and reject with `signal.reason`, the `AbortError` or `TimeoutError`.' },
        { lines: [33, 35], text: 'Once it has answered, an abort no longer means anything, so the listener goes.' },
        { lines: [46, 46], text: '`{ signal }: { signal?: AbortSignal }` is the shape that `fetch` uses too, so callers pass it the same way.' },
      ],
    },
    {
      stage: 'real-world', title: 'Requests from clicks', sample: 'details.tsx',
      notes: [
        { lines: [12, 14], text: 'Outside an effect, keep the last controller in a ref, and abort it when the next click asks for something else.' },
        { lines: [9, 9], text: 'An effect with only a cleanup aborts the last request when the page closes.' },
      ],
    },
  ],

  playground: {
    files: ['search.tsx', 'flights.ts', 'results.tsx'], entry: 'search.tsx', component: 'DepartureSearch',
    tryThis: [
      'In `flights.ts`, add `console.log(\'stopped\', name)` as the first line of `stop`. Type “lisbon”, and count the searches that were stopped.',
      'Remove `return () => controller.abort()`. Type “lisbon” again. How many searches finish now?',
      'Type “xyz”. Then change `giveUpAfter = 4000` to `giveUpAfter = 1000` and type “xyz” again.',
      'Set `server.down = true` in `flights.ts`. What does the page say?',
    ],
  },

  applications: [
    { title: 'Search as you type', why: 'Each letter starts a request. Only the last one is wanted, so the others stop.' },
    { title: 'Filters and tabs', why: 'Clicking through filters or tabs asks for list after list. The one on screen is the only one worth waiting for.' },
    { title: 'Details on demand', why: 'Clicking one row after another loads details. A ref keeps the last controller, and the next click stops it.', sample: 'details.tsx' },
    { title: 'Leaving a page', why: 'The cleanup of each effect stops what the page asked for, so a closed page does not keep the network busy.' },
  ],

  mistakes: [
    { title: 'A stopped search shown as an error', kind: 'implementation', wrong: 'mistake-error-wrong.tsx', right: 'mistake-error-right.tsx', why: 'Every letter stops the search before it, and the stopped search rejects. Reported as a failure, it makes the page say “could not be loaded” while the person types. When your own controller aborted, show nothing.' },
    { title: 'One controller for every search', kind: 'implementation', wrong: 'mistake-shared-wrong.tsx', right: 'mistake-shared-right.tsx', why: 'A controller aborts once, and stays aborted. After the second letter, every search starts with a signal that has already aborted, and nothing loads again. Make a new controller in each run of the effect.' },
    { title: 'Stopping a change', kind: 'assumption', wrong: 'mistake-change-wrong.tsx', right: 'mistake-change-right.tsx', why: 'Leaving the page aborts the request, but the server had already kept the alert: aborting stops the waiting, not what the server did. The person is told nothing, or “Not saved”, about an alert that exists. Let a change finish, and show its answer.' },
    { title: 'A function that does not hand the signal on', kind: 'performance', wrong: 'mistake-pass-wrong.tsx', right: 'mistake-pass-right.tsx', why: '`findDepartures` takes the signal but does not pass it to `searchFlights`, so aborting only ignores the answer, and every search runs to the end on the server. Hand the signal on to the request.' },
  ],

  assessment: [
    { id: 'strict', kind: 'predict', objective: 0, prompt: 'The page opens in Strict Mode with the destination “lon”. How many searches does the server start, and how many does it stop?', sample: 'question-strict.tsx', options: [
      { text: 'Two start, and one is stopped', correct: true, because: 'Strict Mode runs the effect, its cleanup and the effect again. The cleanup stops the first search; the second runs to the end.' },
      { text: 'One starts, and none is stopped', correct: false, because: 'That is what happens without Strict Mode. In development, Strict Mode runs each effect twice.' },
      { text: 'Two start, and none is stopped', correct: false, because: 'The cleanup between the two runs aborts the first controller.' },
      { text: 'Two start, and both are stopped', correct: false, because: 'Nothing runs the cleanup of the second effect until `query` changes or the page closes.' },
    ] },
    { id: 'shared', kind: 'spot-bug', objective: 0, prompt: 'After the second letter, the page never shows departures again. Which line causes it?', sample: 'question-shared.tsx', line: 4, because: 'Line 4 makes one controller for every search. The first cleanup aborts it, and it stays aborted, so every later search is stopped before it starts.' },
    { id: 'ignore', kind: 'boolean', objective: 0, prompt: 'Ignoring an old answer in an effect’s cleanup also stops the request on the server.', answer: false, because: 'Ignoring only throws the answer away when it arrives. The request runs to the end, unless a signal aborts it.' },
    { id: 'error', kind: 'single', objective: 1, prompt: 'A search rejects. When should the page say that it failed?', options: [
      { text: 'When the page’s own controller did not abort it', correct: true, because: 'A search that your controller stopped rejects on purpose. Anything else is a failure, or a time limit.' },
      { text: 'Always: a rejection is an error', correct: false, because: 'Each letter stops the last search, so the page would say “failed” while the person types.' },
      { text: 'Never: rejections happen while typing', correct: false, because: 'A server that is down rejects too, and the person must be told.' },
      { text: 'Only when the error’s message contains “abort”', correct: false, because: 'Messages differ between browsers and servers. Check `signal.aborted`, or the error’s `name`.' },
    ] },
    { id: 'booking', kind: 'scenario', objective: 2, prompt: 'A page books a seat. The person clicks Book and then leaves the page at once. What should the page do with the request?', options: [
      { text: 'Let it finish: the server may already have booked the seat', correct: true, because: 'Aborting stops the waiting, not what the server did. A change should finish and give its answer.' },
      { text: 'Abort it in the cleanup, like a search', correct: false, because: 'The seat may be booked anyway, and the page would not know.' },
      { text: 'Abort it, and book again when the page opens', correct: false, because: 'That can book the seat twice.' },
      { text: 'Send it only after a pause of a second', correct: false, because: 'Waiting does not make a booking safer to stop.' },
    ] },
    { id: 'timeout', kind: 'single', objective: 2, prompt: 'What does `AbortSignal.timeout(4000)` do?', options: [
      { text: 'It aborts by itself after four seconds, with a `TimeoutError`', correct: true, because: 'Combined with your controller through `AbortSignal.any`, a slow search can be told apart from a stopped one.' },
      { text: 'It makes the request wait four seconds before it starts', correct: false, because: 'It starts nothing. It only aborts.' },
      { text: 'It retries the request every four seconds', correct: false, because: 'It aborts once, and does nothing else.' },
      { text: 'It aborts with an `AbortError`, like `abort()`', correct: false, because: 'Its reason is a `TimeoutError`, which is how you tell the two apart.' },
    ] },
    { id: 'pass', kind: 'boolean', objective: 1, prompt: 'A function that receives a signal and checks `signal.throwIfAborted()` after the request has answered stops the request on the server.', answer: false, because: 'It only throws after the work is done. To stop the request, hand the signal to it.' },
  ],

  challenge: {
    title: 'A search that stops', kind: 'fix', objective: 1,
    brief: 'The departures search ignores old answers, but every search runs to the end, nothing stops when the search is closed, a server that never answers keeps the page waiting for ever, and nothing says that it is searching. Make each search stoppable.',
    instructions: [
      'Pass a `signal` to `searchFlights`, and stop the last search before each new one.',
      'Stop the search when the component leaves the page.',
      'Do not say that anything failed when a search was stopped on purpose.',
      'Say so in `role="alert"` when the server fails, and when it does not answer within `giveUpAfter` milliseconds.',
      'While a search runs, an element with `role="status"` says “Searching…”.',
      'Keep `createDepartureSearch(searchFlights, giveUpAfter)`, the field and the list as they are. The checks give it a server of their own.',
    ],
    hints: [
      'Replace the `current` flag with an `AbortController`, made in the effect, and abort it in the cleanup.',
      'A rejection after `controller.signal.aborted` is expected: return without setting an error.',
      '`AbortSignal.any([controller.signal, AbortSignal.timeout(giveUpAfter)])` gives one signal for both.',
      'Keep the query that the answer belongs to in the state. Searching is `query !== answer.query`.',
    ],
    starter: ['challenge/starter/departure-search.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/departure-search.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'One controller for each search, aborted in the cleanup: the next letter and leaving both stop it. A second signal gives up after a time. The two are combined, and the rejection says which one happened.' },
      { type: 'code', sample: 'challenge/solution/departure-search.tsx', marks: [12, 25] },
      { type: 'prose', text: 'The answer keeps the query it belongs to, so “Searching…” is derived from it, without a flag that could go wrong.' },
      { type: 'code', sample: 'challenge/solution/departure-search.tsx', marks: [27, 33] },
    ],
  },

  references: [
    { title: 'MDN: AbortController', url: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortController' },
    { title: 'MDN: AbortSignal.timeout()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static' },
    { title: 'MDN: AbortSignal.any()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/any_static' },
    { title: 'React: Synchronizing with Effects', url: 'https://react.dev/learn/synchronizing-with-effects' },
    { title: 'TanStack Query: Query cancellation', url: 'https://tanstack.com/query/latest/docs/framework/react/guides/query-cancellation' },
  ],
}
