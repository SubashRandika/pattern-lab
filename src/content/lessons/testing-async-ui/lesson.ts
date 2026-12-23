import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'testing-async-ui',
  cast: { frame: ['test'], square: ['FreeTimes'], circle: ['server'], ring: ['answer'], bar: ['findByText'] },

  recap: {
    idea: 'Decide in the test what the server answers and when, and wait for what should appear, never for an amount of time.',
    sample: 'recap.tsx',
    use: ['A component loads, sends or waits, and people see it load, fail and try again'],
    avoid: ['Everything is there at once. A plain query is enough', 'You want to know whether the real server works. MSW stands in for it'],
    remember: [
      'Wait with `findBy`. Look for what must not be there only after that.',
      'Act once, outside `waitFor`. It can run many times.',
      'For `use` and `Suspense`: `await act(async () => { render(…) })`.',
      'Fake timers with user-event need `shouldAdvanceTime`.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A blood-donation centre shows its free times on a page. They come from the server, so they arrive a moment after the page. Someone wrote a test that waits for them.' },
    { type: 'evolution', steps: [
      { label: '1. The page', note: 'It loads the times and shows them. When the server says no, `response.ok` is false and nothing more happens. **The donor reads “Loading times…” for ever.**', sample: 'free-times-1.tsx', marks: [7, 10] },
      { label: '2. Its test', note: 'It replaces `fetch`, waits half a second, and looks. On your computer it passes. On a busy one the page once needs 600 ms, and **the test fails though nothing is broken**. It waits the full half second even when the page is ready at once. And it never asks what happens when the server says no.', sample: 'free-times-1.test.tsx', marks: [8, 10] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**No waiting time is right.** A short one fails on a slow day. A long one makes every run slow.',
      '**A test that sometimes fails is soon ignored**, also on the day when it is right.',
      '**The good answer is one of many.** The server can be slow, say no, or not be there. Each shows something else to the donor.',
    ] },
    { type: 'prose', text: 'You need to wait for the page and not for the clock, and to decide in the test what the server says.' },
  ],

  concept: [
    { type: 'prose', text: 'A test of async UI has two jobs. It decides what the `server` answers and when, and it waits until the page shows the result.' },
    { type: 'heading', text: 'Wait for what appears' },
    { type: 'prose', text: '`findByText` looks at the page, looks again when something changes, and goes on as soon as the text is there. After about one second it gives up and says what it could not find. A fast page makes a fast test, and a slow day does no harm.' },
    { type: 'list', items: [
      '**`findBy…`** waits for a part to appear. Use this first.',
      '**`waitFor`** runs a function again and again until it no longer throws. Use it when there is no part to look for, such as a function that must be called. Only check in it. Never click in it.',
      '**`queryBy…`** does not wait. Use it for what must be gone, after you have waited for something else.',
    ] },
    { type: 'heading', text: 'A server inside the test' },
    { type: 'prose', text: 'MSW (Mock Service Worker) catches requests as they leave, and answers them. The component uses the real `fetch`, with its real address, status and body. A request to an address that you did not describe is a mistake, and MSW can report it.' },
    { type: 'code', sample: 'server.ts', marks: [5, 13] },
    { type: 'prose', text: 'The handlers at the top are the usual answers. A `test` that needs another one calls `server.use`, and `resetHandlers` takes it away afterwards.' },
    { type: 'callout', title: 'New name in MSW 3', text: 'The setting `onUnhandledFrame` was called `onUnhandledRequest` before version 3. Many articles still show the old name. MSW 3 ignores it without a word, and the unknown request goes out to the network.' },
    { type: 'heading', text: 'The page under test' },
    { type: 'code', sample: 'free-times.tsx', marks: [22, 24] },
    { type: 'prose', text: '`FreeTimes` can show three things, so it needs a test for each: it loads, it failed, and here are the times.' },
    { type: 'heading', text: 'Hold the answer back' },
    { type: 'prose', text: 'The loading message is there only for a moment. To see it for certain, make a promise in the test and let the server wait for it. Check the message, then give the `answer` yourself. `Promise.withResolvers()` makes such a promise. It needs Node 22 or newer.' },
    { type: 'heading', text: 'Suspense and error boundaries' },
    { type: 'prose', text: 'When a component reads a promise with `use`, React waits for the promise as part of rendering. After a plain `render`, the test stays at the fallback, and `findBy` does not help. Render inside an awaited `act`: `await act(async () => { render(…) })`.' },
    { type: 'prose', text: 'An error boundary is tested like any other part: let the promise fail, and look for the message. React also reports the error to the console. Give `render` an `onCaughtError` function, and the report goes there, where the test can check it.' },
    { type: 'heading', text: 'Timers' },
    { type: 'prose', text: 'Nobody wants a test that takes five minutes. Fake timers let the test move the clock. user-event itself waits for a timer between its steps, so with a clock that stands still, a click never ends. `shouldAdvanceTime: true` keeps the clock running, and you can still jump ahead.' },
    { type: 'heading', text: 'What it costs' },
    { type: 'list', items: [
      '**You see every answer**, also those that the real server gives once a year.',
      '**The answers are yours.** When the real server changes, these tests go on passing. Keep the handlers next to the types that the app uses.',
      '**It is more to set up** than a function that returns a list. For a component that takes its data as props, do not use it.',
    ] },
    { type: 'callout', title: 'Pattern or practice?', text: 'Testing is an **engineering practice**. `act` and `onCaughtError` come from React. MSW, Vitest and Testing Library are separate packages.' },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Testing Components** explains queries, user-event and `await`.',
      '**Suspense** and **Error Boundaries** explain the parts that are tested here.',
      '**Cancelling Requests** explains why `FreeTimes` stops its request when it leaves.',
      '**Recovering from Failure** decides what Try again should do.',
    ] },
  ],

  implementation: [
    {
      stage: 'basic', title: 'Wait for the page', sample: 'free-times.test.tsx',
      notes: [
        { lines: [7, 7], text: 'Starts the `server` before the tests of this file, and stops it after them.' },
        { lines: [11, 12], text: '`findByText` waits for the first time. The second arrived with it, so `getByText` is enough.' },
        { lines: [16, 20], text: 'For this `test` only, the server waits for `answer` before it speaks.' },
        { lines: [22, 24], text: 'The page has to say that it loads: there is no answer yet. Then the test gives it.' },
        { lines: [25, 26], text: 'First wait for the time, then check that the message is gone.' },
      ],
    },
    {
      stage: 'improved', title: 'Let the server say no', sample: 'try-again.test.tsx',
      notes: [
        { lines: [12, 13], text: '`once: true` says no to the first request only. The next one gets the usual answer.' },
        { lines: [15, 15], text: 'Wait for the message, as a donor would.' },
        { lines: [17, 19], text: 'One click, then the times, and the message is gone.' },
        { lines: [23, 23], text: 'No answer at all is a different case from an answer that says no: `fetch` itself fails.' },
      ],
    },
    {
      stage: 'recommended', title: 'Suspense and an error boundary', sample: 'donor-card.test.tsx',
      notes: [
        { lines: [6, 7], text: '`DonorCard` takes a promise, reads it with `use`, and has a `Suspense` and an error boundary inside. The awaited `act` lets React start to wait for it.' },
        { lines: [10, 11], text: 'Give the answer inside `act`, and the card is there on the next line.' },
        { lines: [17, 17], text: '`onCaughtError` takes the report that React would write to the console.' },
        { lines: [19, 21], text: 'The promise fails. The donor reads the message, and the error was reported once.' },
      ],
    },
    {
      stage: 'real-world', title: 'Five minutes in a moment', sample: 'held-time.test.tsx',
      notes: [
        { lines: [6, 7], text: '`shouldAdvanceTime` keeps the clock going, so that user-event can work. Give the real timers back after each test.' },
        { lines: [12, 12], text: '`HeldTime` holds a time for a donor, with a `setTimeout` of five minutes.' },
        { lines: [14, 15], text: 'Jump four minutes ahead. The timer may change state, so the jump is inside `act`. The time is still held.' },
        { lines: [17, 18], text: 'One minute more, and it can be held again.' },
      ],
    },
  ],

  mistakes: [
    { title: 'Looking for an error before there can be one', kind: 'assumption', wrong: 'mistake-early-wrong.tsx', right: 'mistake-early-right.tsx', why: 'Right after `render` the page is still loading, so there is never an alert. Let the server say no, and the first test still passes. Wait for the times first. Then no alert means that all went well.' },
    { title: 'A click inside waitFor', kind: 'implementation', wrong: 'mistake-waitfor-wrong.tsx', right: 'mistake-waitfor-right.tsx', why: '`waitFor` runs its function until it passes. The booking takes a moment, so the first run throws, and the next one clicks again. The time is booked more than once. Click once, outside, and wait for the result.' },
    { title: 'A fetch that says yes to everything', kind: 'maintainability', wrong: 'mistake-fetch-wrong.tsx', right: 'mistake-fetch-right.tsx', why: 'The function in place of `fetch` does not look at the address. Write `/api/tims` in the component, and the first test still passes. MSW answers `/api/times` only, so the second one fails.' },
    { title: 'A clock that stands still', kind: 'implementation', wrong: 'mistake-timers-wrong.tsx', right: 'mistake-timers-right.tsx', why: 'user-event waits for a timer between its steps, and with fake timers nobody moves it. The click never ends, and the test fails with a timeout that does not say why. `shouldAdvanceTime: true` keeps the clock going.' },
  ],

  assessment: [
    { id: 'suspense', kind: 'predict', objective: 2, prompt: '`DonorCard` reads the promise with `use`, inside `Suspense`. What happens in this test?', sample: 'question-suspense.tsx', options: [
      { text: 'It fails: the page stays at the fallback', correct: true, because: 'A plain `render` does not wait for what suspends. Render inside `await act(async () => { … })`.' },
      { text: 'It passes, because the promise is ready', correct: false, because: 'React has not read it yet, so it shows the fallback first, and here nothing makes it go on.' },
      { text: 'It passes, because `findByText` waits', correct: false, because: '`findByText` waits for the page to change. Here the page does not change.' },
      { text: 'It fails, because `use` works only on the server', correct: false, because: '`use` reads promises in the browser as well.' },
    ] },
    { id: 'line', kind: 'identify', objective: 0, prompt: 'Which line waits for the free times in the best way?', options: [
      { text: '`expect(await screen.findByText(\'09:30\')).toBeVisible()`', correct: true, because: 'It goes on as soon as the time is there, and says what is missing when it is not.' },
      { text: '`await new Promise((resolve) => setTimeout(resolve, 1000))`', correct: false, because: 'It always takes a second, and on a slow day that is not enough.' },
      { text: '`expect(screen.getByText(\'09:30\')).toBeVisible()`', correct: false, because: '`getByText` looks once, now. The times have not arrived.' },
      { text: '`expect(screen.queryByText(\'09:30\')).not.toBeInTheDocument()`', correct: false, because: 'This checks that the time is missing, and does not wait.' },
    ] },
    { id: 'ever', kind: 'boolean', objective: 0, prompt: 'Without other settings, `findByText` waits until the text appears, however long that takes.', answer: false, because: 'It gives up after about one second. You can give it a longer `timeout`, but first ask why the page is slow in a test.' },
    { id: 'spot', kind: 'spot-bug', objective: 1, prompt: 'The page works, but after Try again the times never come. Which line of the test is to blame?', sample: 'question-spot.tsx', line: 12, because: 'This handler stays until the end of the test, so the second request fails too. Add `{ once: true }` as the third argument of `http.get`.' },
    { id: 'loading', kind: 'single', objective: 1, prompt: 'How do you make sure that a test sees “Loading times…”?', options: [
      { text: 'Let the server wait for a promise that the test resolves later', correct: true, because: 'Until the test gives the answer, the page has to be loading.' },
      { text: 'Let the server answer after 50 ms, and look quickly', correct: false, because: 'On a busy computer the answer may be there before you look.' },
      { text: 'Wait for the message with `findByText`, after the times', correct: false, because: 'By then the message is gone.' },
      { text: 'Set the loading state from the test', correct: false, because: 'The test would know the inside of the component, and prove nothing about loading.' },
    ] },
    { id: 'old', kind: 'boolean', objective: 1, prompt: 'In MSW 3, `onUnhandledRequest: \'error\'` stops a request to an unknown address.', answer: false, because: 'The setting is called `onUnhandledFrame` now. The old name is ignored, and the request goes out to the network.' },
    { id: 'noise', kind: 'scenario', objective: 2, prompt: 'A test of an error boundary passes, but prints a long red error each time. What do you do?', options: [
      { text: 'Give `render` an `onCaughtError` function, and check that it was called', correct: true, because: 'The report goes to your function, and the test proves that the error is reported.' },
      { text: 'Leave it. Red text belongs to tests', correct: false, because: 'People get used to it, and miss an error that matters.' },
      { text: 'Turn off `console.error` for all tests', correct: false, because: 'Then warnings from React in other tests disappear too.' },
      { text: 'Remove the error from the component', correct: false, because: 'The error is what this test is about.' },
    ] },
    { id: 'clock', kind: 'scenario', objective: 2, prompt: 'A test uses `vi.useFakeTimers()`. Now `await user.click(button)` never ends. Why?', options: [
      { text: 'user-event waits for a timer, and the fake clock stands still', correct: true, because: 'Use `vi.useFakeTimers({ shouldAdvanceTime: true })`, and the clock goes on by itself.' },
      { text: 'Fake timers turn off events', correct: false, because: 'Events still work. Only timers wait for the test.' },
      { text: '`await` does not work with fake timers', correct: false, because: 'A promise that needs no timer resolves as usual.' },
      { text: 'The click must be inside `act`', correct: false, because: 'user-event already uses `act`. It would still wait for its timer.' },
    ] },
  ],

  references: [
    { title: 'Testing Library: Async Methods', url: 'https://testing-library.com/docs/dom-testing-library/api-async' },
    { title: 'Mock Service Worker: Documentation', url: 'https://mswjs.io/docs' },
    { title: 'React: act', url: 'https://react.dev/reference/react/act' },
    { title: 'React: use', url: 'https://react.dev/reference/react/use' },
    { title: 'Vitest: Fake Timers', url: 'https://vitest.dev/guide/mocking/timers' },
  ],
}
