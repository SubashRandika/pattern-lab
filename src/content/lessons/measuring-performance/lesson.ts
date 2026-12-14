import type { Lesson } from '@/content/schema'

export const lesson: Lesson = {
  id: 'measuring-performance',
  cast: { square: ['Search'], circle: ['Results'], ring: ['Profiler'], bar: ['Basket'] },

  recap: {
    idea: 'Measure before you change anything, and again after. Find the slow part with the React tools, then measure a production build on a slow machine.',
    sample: 'recap.tsx',
    use: ['The page feels slow, and you do not know why yet', 'You want to prove that a change made it faster'],
    avoid: ['Nobody has noticed anything slow. Measure when there is a reason', 'You would only measure the development build. Its numbers mislead'],
    remember: [
      'React DevTools records which components rendered, how long each took, and why.',
      'Development builds are slower. Measure a production build, or one with profiling turned on.',
      'Measure several times, and slow the computer down to the speed of a cheap phone.',
      'Time the render with `Profiler`, not the call to the setter. The render happens later.',
    ],
  },

  discover: [
    { type: 'prose', text: 'A shop has a `Search` with 20,000 products. Typing feels slow: each letter appears a moment late. The team agrees that something must be done, and starts guessing.' },
    { type: 'evolution', steps: [
      { label: '1. The slow page', note: '`Results` filters the products while rendering, as it should. Nobody knows yet which part is slow: the field, the list or the `Basket` beside it.', sample: 'search-1.tsx', marks: [15, 18] },
      { label: '2. A guess', note: 'Someone wraps every component in `memo`. The page is exactly as slow as before. `Results` gets a new `text` at every letter, so `memo` can never skip it. The guess cost a review, and changed nothing.', sample: 'search-2.tsx', marks: [15, 15] },
      { label: '3. A measurement', note: 'With a `Profiler` around each part, the console says it: `Results` takes many times longer than `Basket`. And `Results` **sorts all 20,000 products** at every letter, although the products never change.', sample: 'search-3.tsx', marks: [11, 12] },
    ] },
    { type: 'heading', text: 'Why guessing fails' },
    { type: 'list', items: [
      '**The slow part is rarely where you look.** Here it was not the rendering of the list, but a sort hidden in one line.',
      '**A wrong repair costs too.** Every `memo` is code that someone reads, and that compares props at every render.',
      '**Without a number, you cannot tell success.** “It feels faster” on a fast laptop says little about a phone.',
    ] },
  ],

  concept: [
    { type: 'prose', text: 'Performance work is a loop: **measure**, find the slowest part, change one thing, and **measure again**. Each tool answers a different question.' },
    { type: 'table', head: ['Tool', 'What it tells you', 'Where'], rows: [
      ['The Profiler in React DevTools', 'Which components rendered after a click, how long each took, and why it rendered', 'A browser extension'],
      ['The Performance panel, with React’s tracks', 'React’s work next to the browser’s own, such as layout and paint. React 19.2 added the tracks “Scheduler ⚛” and “Components ⚛”', 'Chrome DevTools, with a development or profiling build'],
      ['`<Profiler>`', 'The same numbers, in your code: for tests, logs or reports', 'React'],
      ['Interaction to Next Paint', 'How long people wait between a click or a key and what they see next', 'The browser, as a Core Web Vital'],
    ] },
    { type: 'heading', text: 'Measure the right build' },
    { type: 'list', items: [
      '**Not the development build.** It checks your code as it runs, and Strict Mode renders twice. Everything is slower than for your users.',
      '**A production build, or one with profiling.** `<Profiler>` reports nothing in a normal production build. React has a special build with profiling turned on, and `next build --profile` uses it in Next.js.',
      '**On a slow machine.** The Performance panel can slow the processor down four or six times. Your users’ phones are slower than your computer.',
      '**More than once.** One measurement can be disturbed by anything. Take several, and look at the middle one.',
    ] },
    { type: 'heading', text: 'What `<Profiler>` reports' },
    { type: 'prose', text: 'After each commit of the part inside it, `Profiler` calls `onRender` with its `id`, the `phase` (“mount” the first time, “update” afterwards) and `actualDuration`, the milliseconds spent rendering it. `baseDuration` estimates how long the whole part would take without any skipping.' },
    { type: 'code', sample: 'search-3.tsx', marks: [4, 4] },
    { type: 'callout', title: 'After the measurement', text: 'Here the products never change, so they can be sorted once, and each letter takes a fraction of the time it took. **Derived State** shows when `useMemo` is right for that. Measure again to be sure.' },
    { type: 'callout', title: 'Pattern or API?', text: '`<Profiler>` is a **React API**. Measuring before and after every change is a **performance practice**, and the one that every other performance lesson depends on.' },
  ],

  implementation: [
    {
      stage: 'basic', title: 'Time a calculation', sample: 'timed.ts',
      notes: [
        { lines: [3, 5], text: '`performance.now()` is the browser’s clock, precise to fractions of a millisecond. Take it before and after the work.' },
        { lines: [2, 2], text: 'This times a function that runs **now**, such as a sort. A render happens later, so it needs `Profiler`.' },
      ],
    },
    {
      stage: 'improved', title: 'Measure, change, measure again', sample: 'search.tsx',
      notes: [
        { lines: [12, 12], text: 'The `Profiler` stays around `Results` while you work on it, so every letter shows its time in the console.' },
        { lines: [18, 18], text: 'The change that the measurement asked for: sort once for the same products, not at every letter.' },
      ],
    },
    {
      stage: 'recommended', title: 'Measure what people feel', sample: 'slow-interactions.ts',
      notes: [
        { lines: [3, 7], text: 'The browser times each click and key press, from the event to the next paint. That includes React, your code and the browser’s own work.' },
        { lines: [8, 8], text: '`type: "event"` asks for these timings. `buffered` includes those that happened before the observer started.' },
        { lines: [9, 9], text: 'Return a way to stop, for example from an effect’s cleanup.' },
      ],
    },
    {
      stage: 'typescript', title: 'Collect measurements, and summarize them', sample: 'render-times.tsx',
      notes: [
        { lines: [3, 3], text: 'A type for one measurement. `phase` has three possible values, so TypeScript knows them all.' },
        { lines: [7, 9], text: '`ProfilerOnRenderCallback` types the arguments. Collecting into a list does not render anything, so it cannot slow the page down further.' },
        { lines: [14, 18], text: 'The median of several runs. One run that was disturbed does not move it much.' },
      ],
    },
    {
      stage: 'real-world', title: 'Hear from real visitors', sample: 'report.tsx',
      notes: [
        { lines: [4, 4], text: 'Decided once per visit, not at every render. Measuring every visitor would slow every visitor down a little.' },
        { lines: [7, 7], text: 'Only slow renders are sent, with `sendBeacon`, which does not delay the page.' },
        { lines: [12, 12], text: 'Visits that are not measured get the children as they are. This only works in a build with profiling turned on.' },
      ],
    },
  ],

  playground: {
    files: ['search.tsx', 'products.ts'], entry: 'search.tsx', component: 'Search',
    tryThis: [
      'Type a few letters, and read the times in the console.',
      'Replace `useMemo(() => byPrice(products), [products])` with `byPrice(products)`, and type again. How much slower is it?',
      'Change 20000 to 2000. Is the sort still worth caching?',
      'Wrap the `label` in a second `Profiler`. Which part takes the time?',
    ],
  },

  mistakes: [
    { title: 'Timing the setter', kind: 'assumption', wrong: 'mistake-setter-wrong.tsx', right: 'mistake-setter-right.tsx', why: 'The log says typing took 0.0 ms, while each letter feels slow. `setText` only asks for a render, which happens after the handler. `Profiler` measures the render itself.' },
    { title: 'Setting state in onRender', kind: 'implementation', wrong: 'mistake-loop-wrong.tsx', right: 'mistake-loop-right.tsx', why: 'Each commit calls `onRender`, which sets state, which renders and commits again. React stops it with “Maximum update depth exceeded”. Collect the numbers in a ref, and show them when someone asks.' },
    { title: 'A Profiler around everything', kind: 'overengineering', wrong: 'mistake-everywhere-wrong.tsx', right: 'mistake-everywhere-right.tsx', why: 'Four small parts that never were slow now log at every render. The one number that matters is lost in the noise. React DevTools shows every component already. Put a `Profiler` around the part you are working on, and remove it when you are done.' },
    { title: 'An average that hides the wait', kind: 'performance', wrong: 'mistake-average-wrong.ts', right: 'mistake-average-right.ts', why: 'Nineteen quick answers and one of 900 ms average 64 ms, which sounds fine. The person who waited almost a second does not think so. Report the usual time, the slowest, and how many were too slow.' },
  ],

  assessment: [
    { id: 'build', kind: 'single', objective: 0, prompt: 'Which build do you measure before deciding that a part is slow?', options: [
      { text: 'A production build, or one with profiling turned on', correct: true, because: 'Those run as fast as your users’ build. A development build adds checks, and renders twice in Strict Mode.' },
      { text: 'The development build, because it shows more', correct: false, because: 'It shows more, and is slower. Use it to find where time goes, not how much.' },
      { text: 'Any build. The differences are small', correct: false, because: 'A development build can be several times slower.' },
      { text: 'The test build', correct: false, because: 'Tests run without a real browser, so their times say little about a page.' },
    ] },
    { id: 'dev-numbers', kind: 'boolean', objective: 0, prompt: 'The times in the React DevTools Profiler, recorded on a development build on your laptop, are what your users get.', answer: false, because: 'Development builds are slower, and your laptop is faster than many phones. The times show where the work is. For how long it takes, measure a production build on a slowed-down processor.' },
    { id: 'setter', kind: 'predict', objective: 2, prompt: 'Rendering the table takes about 300 ms. What does the log show after a click?', sample: 'question-measure.tsx', options: [
      { text: 'A number close to 0', correct: true, because: '`setYear` only asks for a render. React renders after the handler, when the clock is no longer running.' },
      { text: 'About 300', correct: false, because: 'The table renders after the log, not inside `setYear`.' },
      { text: 'About 600, because of Strict Mode', correct: false, because: 'No render happens between the two calls to the clock.' },
      { text: 'Nothing, because the log comes after setYear', correct: false, because: 'The handler goes on after `setYear`, so the log runs.' },
    ] },
    { id: 'tracks', kind: 'identify', objective: 1, prompt: 'Which tool shows React’s rendering next to the browser’s own layout and paint, on one timeline?', options: [
      { text: 'The Performance panel, with React’s tracks', correct: true, because: 'Since React 19.2, a development or profiling build adds “Scheduler ⚛” and “Components ⚛” to it.' },
      { text: '`<Profiler>`', correct: false, because: 'It reports durations of React’s work only.' },
      { text: 'The console', correct: false, because: 'It shows what you log, without a timeline.' },
      { text: 'The Network panel', correct: false, because: 'It shows downloads, not rendering.' },
    ] },
    { id: 'memo', kind: 'scenario', objective: 1, prompt: 'Typing in a search field feels slow. A colleague wants to wrap every component in `memo`. What do you do first?', options: [
      { text: 'Record some typing with the React DevTools Profiler, and see which component takes the time', correct: true, because: 'Then you change the part that is slow, and you can measure the result.' },
      { text: 'Add `memo` everywhere, and see whether it feels faster', correct: false, because: 'That is a guess. And a component whose props change at every letter cannot be skipped anyway.' },
      { text: 'Rewrite the search with a faster library', correct: false, because: 'Without a measurement, you do not know whether the search is the slow part.' },
      { text: 'Test it on a faster computer', correct: false, because: 'Your users will not get a faster computer.' },
    ] },
    { id: 'loop', kind: 'spot-bug', objective: 2, prompt: 'This component fails with “Maximum update depth exceeded”. Which line causes it?', sample: 'question-counter.tsx', line: 7, because: '`onRender` sets state after every commit, and that state causes another commit. Count in a ref instead.' },
    { id: 'production', kind: 'boolean', objective: 2, prompt: '`<Profiler>` calls `onRender` in a normal production build.', answer: false, because: 'Profiling adds work, so it is turned off in production. A special build turns it on, for example with `next build --profile`.' },
    { id: 'report', kind: 'scenario', objective: 0, prompt: 'You collect how long visitors wait after each click. Which summary do you show the team?', options: [
      { text: 'The usual wait, the slowest, and how many were over a limit', correct: true, because: 'A few long waits are what people remember. These three numbers show them.' },
      { text: 'The average', correct: false, because: 'Many quick clicks hide a few slow ones.' },
      { text: 'The quickest', correct: false, because: 'It says how good things can be, not how bad they are.' },
      { text: 'The total of all waits', correct: false, because: 'It grows with the number of visitors, and says nothing about one of them.' },
    ] },
  ],

  references: [
    { title: 'React: Profiler', url: 'https://react.dev/reference/react/Profiler' },
    { title: 'React: Performance tracks', url: 'https://react.dev/reference/dev-tools/react-performance-tracks' },
    { title: 'Chrome DevTools: Analyze runtime performance', url: 'https://developer.chrome.com/docs/devtools/performance' },
    { title: 'web.dev: Interaction to Next Paint (INP)', url: 'https://web.dev/articles/inp' },
  ],
}
