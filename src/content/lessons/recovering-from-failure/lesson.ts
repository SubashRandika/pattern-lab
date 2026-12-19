import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'recovering-from-failure',
  cast: { frame: ['StationPage'], square: ['withRetries'], bar: ['fetchStation'], ring: ['snapshot'], triangle: ['Boundary'], circle: ['StationNumbers'] },

  recap: {
    idea: 'Recovering is more than catching. Retry the failures that can pass, a few times, waiting longer each time. Make Try again ask again, keep the last good data when a refresh fails, and say what failed and what to do.',
    sample: 'recap.tsx',
    use: ['Data from a server that is sometimes busy or out of reach', 'Pages that refresh by themselves, such as live numbers and dashboards'],
    avoid: ['Retrying a failure that cannot pass, such as a 404', 'Retrying, by itself, a request that must not happen twice, unless each try carries the same id'],
    remember: [
      'Try again needs a new promise. The failed one fails again at once.',
      'Wait longer before each retry, and stop after a few.',
      'A refresh that fails keeps the last data, and says how old it is.',
      'No boundary sees a promise that fails in an effect or a handler: catch it there.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building the status page of a bike-share scheme. Each station has a page with its free bikes and docks, refreshed every 30 seconds. The bike server is busy now and then, and answers 503 for a moment. Some stations have closed, and the server answers 404 for them.' },
    { type: 'evolution', steps: [
      { label: '1. One try, and Try again', note: 'The server is busy for one request, and the page says “Something went wrong.”. **Try again shows the same message at once**, without asking the server: the new boundary reads the same failed promise.', sample: 'station-1.tsx', marks: [20, 21] },
      { label: '2. A refresh that fails', note: 'The numbers load. 30 seconds later, a refresh meets a busy server, and **the numbers are replaced by the error**, although they were only half a minute old.', sample: 'station-1.tsx', marks: [14, 17] },
      { label: '3. Trying until it works', note: 'A loop asks again until the server answers. For a station that has closed, it never does: **the page says “Loading” for ever**, and asks three times a second. When the server is busy, every phone does the same, and keeps it busy.', sample: 'station-2.tsx', marks: [4, 12] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Failures are not alike.** A busy server recovers. A closed station never will.',
      '**A failed promise stays failed.** Showing it again does not ask the server again.',
      '**Every phone retries at once.** A busy server gets busier.',
    ] },
    { type: 'prose', text: 'Which failures should the page retry, how often, and what should it keep on screen while it does?' },
  ],

  concept: [
    { type: 'prose', text: 'A part can fail in three ways, and each asks for a different recovery.' },
    { type: 'table', head: ['The failure', 'Example', 'What to do'], rows: [
      ['Can pass if you wait', 'A busy server (503, 429, 502, 504), or no connection', 'Retry by itself, a few times, waiting longer each time'],
      ['Will not pass', 'A station that does not exist (404), or a request the server refuses (400, 403)', 'Do not retry. Say so, as an answer'],
      ['Not expected', 'A bug in the page, or an answer it cannot read', 'Let it reach an error boundary, which says so and offers Try again'],
    ] },
    { type: 'heading', text: 'Retries that help' },
    { type: 'prose', text: '`withRetries` tries again only after a failure that can pass. It waits 1 second, then 2, and gives up after 3 tries. Waiting longer each time gives a busy server room to recover: if every phone asked again at once, it would stay busy.' },
    { type: 'code', sample: 'retry.ts', marks: [9, 18] },
    { type: 'prose', text: '`fetch` fails with a `TypeError` when it cannot reach the server at all, so `canPass` counts that too. Data libraries retry by themselves: TanStack Query 5 tries a failed query three more times by default, waiting longer each time. Know what yours does before you add retries of your own.' },
    { type: 'heading', text: 'A Try again that tries again' },
    { type: 'prose', text: 'A boundary that starts again renders the part again, and the part reads the same promise. A promise that failed stays failed, so the boundary shows the error again at once, without a request. Try again must make a new promise, and then a new boundary.' },
    { type: 'code', sample: 'station-page.tsx', marks: [39, 42] },
    { type: 'heading', text: 'Keeping what you have' },
    { type: 'prose', text: 'A refresh that fails should not throw away numbers that were right half a minute ago. `refreshStation` tries once, and if that fails, gives the last numbers again with the time of the failure. The page says how old they are, and the next refresh is the retry.' },
    { type: 'code', sample: 'station.ts', marks: [19, 27] },
    { type: 'prose', text: 'The refresh runs in a transition, so React keeps the numbers on screen while it waits. `StationNumbers` starts it, 30 seconds after the numbers appeared, so nothing refreshes while an error is on the page.' },
    { type: 'heading', text: 'Failures that no boundary sees' },
    { type: 'prose', text: 'Error boundaries catch what is thrown while rendering, which includes a failed promise read with `use`. A promise that fails in an effect, a handler or a timer is outside rendering. Catch it there, keep the failure in state, and show it.' },
    { type: 'heading', text: 'Messages that help' },
    { type: 'prose', text: 'Say what failed and what to do: “The bike server is busy, so this station could not be loaded. Wait a minute, then try again.” Put it in an element with `role="alert"`, with the Try again button next to it.' },
    { type: 'callout', title: 'Pattern or API?', text: 'Recovering from failure is a **component pattern**: boundaries, promises and state arranged so that a part can fail and come back. It uses React’s error boundaries, `use` and transitions, and the browser’s `fetch`.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['Short failures that nobody sees', 'A page that waits longer before it says that it has failed'],
      ['A Try again that works, and numbers that stay', 'Code that decides which failures can pass'],
      ['A server that gets room to recover', 'Retries to count and test, also those of the libraries you use'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Error Boundaries** places the boundaries, and reports what they catch.',
      '**Suspense** shows the loading message while the retries go on.',
      '**Cancelling Requests** gives up on a request that takes too long.',
      '**Effects** loads data in an effect, where a failure must be caught by hand.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'A Try again that tries again', sample: 'try-again.tsx',
      notes: [
        { lines: [11, 11], text: 'The promise is kept in state, so that Try again can replace it.' },
        { lines: [14, 17], text: 'Try again makes a new request, and a new boundary with `key`. With the key alone, the new boundary would read the same failed promise.' },
      ],
    },
    {
      stage: 'improved', title: 'Retries for failures that can pass', sample: 'retry.ts',
      notes: [
        { lines: [4, 6], text: 'A busy server, or no connection. Not a 404: waiting will not make the station exist.' },
        { lines: [14, 14], text: 'Gives up after `tries`, and at once for a failure that cannot pass.' },
        { lines: [15, 15], text: 'Waits 1 second, then 2, then 4: twice as long each time.' },
      ],
    },
    {
      stage: 'recommended', title: 'Retries, Try again and refreshes', sample: 'station-page.tsx',
      notes: [
        { lines: [10, 14], text: 'The part that shows the numbers starts the refresh, 30 seconds after they appeared. Behind an error it is not on the page, so nothing refreshes.' },
        { lines: [16, 16], text: 'A station that has closed is an answer, shown like any other.' },
        { lines: [21, 21], text: 'The status says when the numbers are from, also after a refresh has failed.' },
        { lines: [39, 42], text: 'Try again: a new promise, then a new boundary.' },
      ],
    },
    {
      stage: 'typescript', title: 'A typed snapshot', sample: 'station.ts',
      notes: [
        { lines: [5, 5], text: '`station` is `null` for a station that does not exist, so TypeScript makes the part check before it shows the numbers.' },
        { lines: [8, 16], text: 'The first load retries, and turns a 404 into an answer. Every other failure reaches the boundary.' },
        { lines: [19, 27], text: 'A refresh tries once, and never fails: it gives the last numbers again, with `failedAt`.' },
      ],
    },
    {
      stage: 'real-world', title: 'Back online', sample: 'offline.tsx',
      notes: [
        { lines: [14, 14], text: '`navigator.onLine` is false when the browser has no network at all. True means a network, not that the server can be reached.' },
        { lines: [16, 19], text: 'When the connection comes back, the page tries again by itself, through `onBack`.' },
      ],
    },
  ],

  playground: {
    files: ['app.tsx', 'station-page.tsx', 'station.ts', 'retry.ts', 'bikes.ts', 'parts.tsx'], entry: 'app.tsx', component: 'App',
    tryThis: [
      'Press “Busy for 2 requests”, then open Market Square. How long does it take, and what does the page say meanwhile?',
      'Press “Busy for 5 requests”, then open Market Square. What does the page say after three tries? Then press Try again.',
      'Open “Old Mill (closed)”. Then remove `|| !canPass(error)` in `retry.ts`, and open it again. How long does it take now?',
      'In `station-page.tsx`, remove `setSnapshot(loadStation(code))` from `tryAgain`. What does Try again do now?',
    ],
  },

  applications: [
    { title: 'Live numbers and dashboards', why: 'Departures, prices and stock levels refresh by themselves. A refresh that fails keeps the last numbers, and says how old they are.' },
    { title: 'Data libraries', why: 'TanStack Query and SWR retry, keep the last data when a refresh fails, and can start a boundary again. Knowing how it works lets you set them up, and test them.' },
    { title: 'Patchy connections', why: 'Phones lose the network in lifts and tunnels. The page says that it is offline, and tries again when the connection is back.', sample: 'offline.tsx' },
    { title: 'Payments and orders', why: 'A request that must happen once carries an id of its own, so that a retry cannot charge twice.' },
  ],

  mistakes: [
    { title: 'A failure in an effect', kind: 'assumption', wrong: 'mistake-effect-wrong.tsx', right: 'mistake-effect-right.tsx', why: 'The server is busy, the promise fails, and the page says “Loading the station…” for ever. The boundary around it never hears of it: boundaries catch what is thrown while rendering, and this promise failed in an effect, where nothing caught it. Catch the failure in the effect, keep it in state, and show it.' },
    { title: '“Something went wrong”', kind: 'accessibility', wrong: 'mistake-message-wrong.tsx', right: 'mistake-message-right.tsx', why: 'The message says neither what failed nor what to do, so people press Try again at once, while the server is still busy, or give up. Say what failed and what to do: wait a minute, check the connection, or come back later.' },
    { title: 'Retrying what must happen once', kind: 'implementation', wrong: 'mistake-unlock-wrong.tsx', right: 'mistake-unlock-right.tsx', why: 'The server unlocked a bike, but its answer was lost on the way back: 504. The retry asked again, and the server unlocked a second bike, and charged for it. Make the request id once, before the first try, and send the same one with each retry: the server then does the work once.' },
  ],

  assessment: [
    { id: 'cache', kind: 'predict', objective: 1, prompt: 'The first load failed because the server was busy for a moment. The server is fine now. You press Try again. What happens?', sample: 'question-cache.tsx', options: [
      { text: 'Try again appears again at once, and the server is not asked', correct: true, because: 'The new boundary renders `Bikes`, which reads the same failed promise from the cache. Forget the entry before you start the boundary again.' },
      { text: 'The page says “Loading…”, then shows the bikes', correct: false, because: 'That needs a new promise. The cache still holds the one that failed.' },
      { text: 'The page says “Loading…” for ever', correct: false, because: 'The promise has settled: it failed. `use` throws its error at once.' },
      { text: 'Nothing happens: the button does not render the part again', correct: false, because: 'The new key makes a new boundary, which renders `Bikes` again. It fails again at once.' },
    ] },
    { id: 'effect', kind: 'boolean', objective: 2, prompt: 'An error boundary catches a promise that fails inside an effect.', answer: false, because: 'Boundaries catch what is thrown while rendering, such as a failed promise read with `use`. A promise that fails in an effect is outside rendering: catch it there.' },
    { id: 'which', kind: 'single', objective: 0, prompt: 'Which failure should the page retry by itself?', options: [
      { text: 'A 503 from a busy server', correct: true, because: 'It can pass if you wait. Retry a few times, waiting longer each time.' },
      { text: 'A 404 for a station that does not exist', correct: false, because: 'Waiting will not make it exist. Say so at once.' },
      { text: 'A 403, because the person may not see the station', correct: false, because: 'Asking again gives the same answer. Say what the person can do.' },
      { text: 'A bug that throws while rendering', correct: false, because: 'It will throw again. Let it reach an error boundary, and report it.' },
    ] },
    { id: 'retry', kind: 'spot-bug', objective: 0, prompt: 'A station that has closed takes almost 4 seconds to say so, and the server is asked 3 times. Which line should change?', sample: 'question-retry.ts', line: 6, because: 'Line 6 retries every failure, also a 404, which will never pass. Give up at once on failures that cannot pass: `if (attempt === tries || !canPass(error))`.' },
    { id: 'crowd', kind: 'scenario', objective: 0, prompt: 'The bike server goes down for a minute, and 10,000 phones fail at the same moment. Which retry rule helps the server come back?', options: [
      { text: 'Wait 1 second, then 2, then 4, and stop after a few tries', correct: true, because: 'The requests spread out and thin out, and the server gets room to recover.' },
      { text: 'Ask again at once, until it works', correct: false, because: 'Every phone asks again and again, and keeps the server down.' },
      { text: 'Ask again every second, for ever', correct: false, because: 'The server gets 10,000 requests a second for as long as it is down.' },
      { text: 'Ask again 10 times in the first second, then stop', correct: false, because: 'The requests come when the server is busiest, and stop before it has recovered.' },
    ] },
    { id: 'message', kind: 'identify', objective: 2, prompt: 'The server stayed busy after three tries. Which message helps most?', options: [
      { text: '“The bike server is busy, so this station could not be loaded. Wait a minute, then try again.”', correct: true, because: 'It says what failed and what to do.' },
      { text: '“Something went wrong.”', correct: false, because: 'It says neither what failed nor what to do.' },
      { text: '“Error 503: Service Unavailable”', correct: false, because: 'It names the failure in the server’s words, and says nothing about what to do.' },
      { text: '“Please try again later.”', correct: false, because: 'It says what to do, but not what failed, so people cannot tell a busy server from a closed station.' },
    ] },
    { id: 'refresh', kind: 'predict', objective: 1, prompt: 'The numbers loaded at 10:42:00. The refresh at 10:42:30 meets a busy server. What does the page show?', sample: 'station-page.tsx', options: [
      { text: 'The numbers from 10:42:00, and “Could not update at 10:42:30. These numbers are from 10:42:00.”', correct: true, because: '`refreshStation` gives the last numbers again, with the time of the failure. The next refresh tries again.' },
      { text: 'The error, with Try again', correct: false, because: 'That happens when a refresh throws. `refreshStation` never does.' },
      { text: '“Loading the station…” until the server answers', correct: false, because: 'The refresh runs in a transition, so React keeps the numbers on screen while it waits.' },
      { text: 'The numbers from 10:42:00, with nothing to say that they are old', correct: false, because: 'The status says when the numbers are from, so people know how far to trust them.' },
    ] },
  ],

  challenge: {
    title: 'A station page that recovers', kind: 'fix', objective: 1,
    brief: 'The station page tries once. When the bike server is busy for a moment, it says “Something went wrong.”, and its Try again shows the same failure without asking the server. A closed station looks like a failure, and a refresh that fails throws away numbers that were fine. Make it recover.',
    instructions: [
      'After a 503, ask again by itself: wait `firstWait` milliseconds before the first retry and twice as long before the next, and give up after a few tries.',
      'When it gives up, an element with `role="alert"` says that the server is busy and what to do, with a Try again button that really asks the server again.',
      'A station that does not exist (404) is not retried. Show “There is no station 1003. It may have closed: choose another one.”, with its own code.',
      'Refresh every `refreshEvery` milliseconds. When a refresh fails, keep the last numbers, and say in `role="status"` that they could not be updated.',
      'Keep `createStationPage(fetchStation, timing)`, and the texts of the numbers and of the button. The checks give it a server and times of their own.',
    ],
    hints: [
      'Write `withRetries(load, tries)`: try, and after a failure with `status` 503, wait `firstWait * 2 ** (attempt - 1)` and try again.',
      'Turn a 404 into an answer where the promise is made: catch it, and give `null` for the station.',
      'Try again needs a new promise as well as a new boundary: set the state to a new load, and change the key.',
      'For a refresh, try once. If it fails, return the last numbers with the time of the failure, instead of throwing. Start the refresh in the part that shows the numbers.',
    ],
    starter: ['challenge/starter/station-page.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/station-page.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Retries happen inside the promise, only for failures that can pass, with waits that double. A 404 becomes an answer where the promise is made.' },
      { type: 'code', sample: 'challenge/solution/station-page.tsx', marks: [30, 49] },
      { type: 'prose', text: 'A refresh never throws: it gives the last numbers again, with the time it failed. Try again makes a new promise, then a new boundary.' },
      { type: 'code', sample: 'challenge/solution/station-page.tsx', marks: [51, 59] },
      { type: 'code', sample: 'challenge/solution/station-page.tsx', marks: [85, 88] },
    ],
  },

  references: [
    { title: 'React: Catching rendering errors with an error boundary', url: 'https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary' },
    { title: 'React: use', url: 'https://react.dev/reference/react/use' },
    { title: 'React: useTransition', url: 'https://react.dev/reference/react/useTransition' },
    { title: 'MDN: 503 Service Unavailable', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/503' },
    { title: 'MDN: Navigator.onLine', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine' },
    { title: 'TanStack Query: Query retries', url: 'https://tanstack.com/query/latest/docs/framework/react/guides/query-retries' },
  ],
}
