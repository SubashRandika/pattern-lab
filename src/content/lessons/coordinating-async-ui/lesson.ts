import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'coordinating-async-ui',
  cast: { frame: ['MatchPage'], square: ['Part'], ring: ['match'], circle: ['Score'], triangle: ['Commentary'], bar: ['Statistics'] },

  recap: {
    idea: 'Plan the screen once: what appears together, what comes later, and what fails alone. Start every load at once, and change the screen in a transition.',
    sample: 'recap.tsx',
    use: ['Data that arrives at different times', 'Match, product and dashboard pages', 'Pages that change in place'],
    avoid: ['Waits of your own against flicker', 'A boundary for every component, without a plan'],
    remember: [
      'React shows newly loaded parts about 0.3 s apart.',
      'Start a lazy component’s code together with its data.',
      'A transition waits for the parts already on screen. A key makes a part new.',
      'An error boundary for each part that loads on its own.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a football club’s match page: the score and the line-ups, live commentary, and statistics with a chart whose code is large, so it loads on demand. Above them is a list of other matches. Each part comes from another service, at its own speed: the score after 0.3 s, the line-ups after 0.5 s, the statistics after 0.7 s and the commentary after 0.9 s.' },
    { type: 'evolution', steps: [
      { label: '1. One part for the page', note: 'Everything waits for the slowest: **the page is blank until 0.9 s**, when the commentary arrives. And when the commentary fails, **“The match could not be loaded.” replaces the whole page**, the score included.', sample: 'match-1.tsx', marks: [11, 16] },
      { label: '2. A part for each', note: 'Each part appears when it is ready. But **the score appears without its line-ups**, the page changes again and again, and **opening another match brings back four loading messages** at once.', sample: 'match-2.tsx', marks: [15, 18] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Many speeds, one screen.** Every part has its own service and its own speed, and the speeds change from day to day.',
      '**Code as well as data.** The chart’s code is a load of its own, and one can end up waiting for the other.',
      '**Failures and changes.** A part can fail, and a visitor can open another match while the last one is still loading.',
    ] },
    { type: 'prose', text: 'How do you decide, once for the whole screen, what appears when, what fails alone, and what happens when the match changes?' },
  ],

  concept: [
    { type: 'prose', text: 'Coordinating async UI means planning the whole screen instead of each part on its own. For each part, decide when it appears, what happens when it fails, and what happens when the screen changes.' },
    { type: 'list', items: [
      '**Score and line-ups** appear together, first. If they fail, the page says so. On another match, the old ones stay until the new ones are ready.',
      '**Commentary** appears on its own, later, and says so in its place if it fails. On another match, it says that it is loading, and never shows the old commentary.',
      '**Statistics** appear on their own, later, and fail on their own. On another match, they say that they are loading.',
      '**The list of matches** is there at once. While another match loads, it is marked as busy.',
    ] },
    { type: 'prose', text: 'Then build the plan from three tools you know: a part that pairs a Suspense boundary with an error boundary, loads that all start together, and a transition for changes.' },
    { type: 'heading', text: 'A part loads and fails on its own' },
    { type: 'prose', text: 'A Suspense boundary decides what waits together. An error boundary decides what fails together. Put them in the same place, and a part that loads on its own also fails on its own. `Part` does both, with one name for both messages.' },
    { type: 'code', sample: 'part.tsx', marks: [14, 20] },
    { type: 'heading', text: 'Start everything at once' },
    { type: 'prose', text: 'A component starts nothing until it renders, and it renders only when what is above it has arrived. A load started inside a part that waits makes a chain. So start every load where the screen opens: `loadMatch` starts them all, and the first render and every click call it. The code too: a lazy component asks for its code only when it first renders, after its data. Start the code with the data.' },
    { type: 'code', sample: 'loads.ts', marks: [4, 14] },
    { type: 'heading', text: 'What React adds to the timing' },
    { type: 'list', items: [
      '**About 0.3 s between reveals.** React shows newly loaded parts at most about every 0.3 s, so parts that arrive close together appear together. Waits of your own only make the page slower.',
      '**A transition keeps what is on screen.** React keeps the old page until the new content is ready, and that includes every boundary already on screen.',
      '**New boundaries show their fallback.** A boundary that did not exist before, such as one with a new key, says that it is loading in the new page. So the new score does not wait for its commentary.',
      '**A key on the page’s part** makes the whole page new at each change, and brings back “Loading the match…”.',
    ] },
    { type: 'code', sample: 'match-page.tsx', marks: [20, 25] },
    { type: 'callout', title: 'Pattern or API?', text: 'Coordinating async UI is a **rendering technique**. It is built from React’s `Suspense`, `use`, `lazy` and transitions, and an error boundary. Nothing here is a new API.' },
    { type: 'heading', text: 'When to use it' },
    { type: 'list', items: [
      '**Use it** for screens made of parts from different sources, at different speeds, that change in place.',
      '**Skip it** for a screen with one source of data: one boundary is the plan.',
      '**Routers and data libraries** place some boundaries for you. The plan is the same: decide what appears together, and what fails alone.',
    ] },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['A page that appears in an order you chose', 'A plan to make, and to keep up to date as parts change'],
      ['No chains: everything loads at once', 'Loads started at the top, away from the parts that read them'],
      ['Failures that stay in their place, and changes that keep the old page', 'A `Part` with a key for each part that loads on its own'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Suspense** places the boundaries that decide what waits together.',
      '**Error Boundaries** keeps a failure in its place.',
      '**Transitions** keeps the old screen while the next one loads.',
      '**Code Splitting** loads code on demand with `lazy`.',
      '**Recovering from Failure** tries again when a part has failed.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'A part', sample: 'part.tsx',
      notes: [
        { lines: [16, 16], text: 'The error boundary, outside: whatever fails inside, while loading or after, shows this message.' },
        { lines: [17, 17], text: 'The Suspense boundary, inside: what waits together.' },
      ],
    },
    {
      stage: 'improved', title: 'Every load at once', sample: 'loads.ts',
      notes: [
        { lines: [4, 8], text: 'The chart’s code is kept in one promise, and `lazy` reads that same promise.' },
        { lines: [11, 14], text: '`loadMatch` starts the four loads and the code, and returns the promises without waiting.' },
      ],
    },
    {
      stage: 'recommended', title: 'The match page', sample: 'match-page.tsx',
      notes: [
        { lines: [15, 15], text: 'Another match starts its loads in the click, in a transition, so the old match stays on screen.' },
        { lines: [13, 13], text: '`isPending` marks the list as busy while the next match loads.' },
        { lines: [20, 22], text: 'The score and the line-ups wait in the page’s part, and appear together.' },
        { lines: [23, 24], text: 'The commentary and the statistics each have a part of their own, with a key from the match: new boundaries for each match.' },
      ],
    },
    {
      stage: 'typescript', title: 'Typed parts', sample: 'parts.tsx',
      notes: [
        { lines: [5, 8], text: 'Each part receives a promise of its own type, and `use` gives the value with that type.' },
        { lines: [19, 21], text: '`Statistics` reads its data, and the lazy `Chart` its code. Both have already started loading.' },
      ],
    },
    {
      stage: 'real-world', title: 'A match centre with tabs', sample: 'centre.tsx',
      notes: [
        { lines: [17, 17], text: 'Another match, in a transition, as before.' },
        { lines: [24, 29], text: 'The commentary and the statistics are tabs. The hidden one keeps its state in an `Activity`, and is ready when the visitor opens it.' },
      ],
    },
  ],

  playground: {
    files: ['match-page.tsx', 'loads.ts', 'part.tsx', 'parts.tsx', 'match-data.ts', 'chart.tsx'], entry: 'match-page.tsx', component: 'MatchPage',
    tryThis: [
      'Watch the page load. In which order do the parts appear, and how far apart?',
      'In `match-data.ts`, set `commentaryFails` to `true`. What stays on the page?',
      'In `match-page.tsx`, remove the key of the commentary’s `Part`, and open the other match. When does its score appear?',
    ],
  },

  applications: [
    { title: 'Dashboards', why: 'Each widget comes from another service. Widgets read together, such as revenue and costs, share a part. The others load and fail alone.' },
    { title: 'Product pages', why: 'The price and the stock appear together, the reviews later, and recommendations from another service may fail without taking the product with them.' },
    { title: 'Routes in Next.js', why: 'In the App Router, a `loading.js` file puts a Suspense boundary around a route segment, and an `error.js` file an error boundary: a part for each segment, placed by folder.' },
    { title: 'Tabs and panels', why: 'A tab that is hidden in an `Activity` keeps what it loaded, and is prepared while the visitor reads another one.', sample: 'centre.tsx' },
  ],

  mistakes: [
    { title: 'Waiting on purpose', kind: 'overengineering', wrong: 'mistake-wait-wrong.tsx', right: 'mistake-wait-right.tsx', why: 'Each part waits at least 0.8 s, so that no loading message flashes by. The score, ready at 0.5 s, now appears at 0.8 s. React already shows newly loaded parts about 0.3 s apart. Plan what appears together instead.' },
    { title: 'Code after data', kind: 'performance', wrong: 'mistake-chart-wrong.tsx', right: 'mistake-chart-right.tsx', why: 'The chart’s code is asked for only when the chart first renders, after its data has arrived. The statistics appear at 1.3 s instead of 0.7 s. Keep the code’s promise, and start it where the data starts.' },
    { title: 'One error boundary for two parts', kind: 'maintainability', wrong: 'mistake-errors-wrong.tsx', right: 'mistake-errors-right.tsx', why: 'The commentary and the statistics load apart, but fail together: when the commentary fails, the statistics disappear too. Give each part that loads on its own an error boundary of its own.' },
  ],

  assessment: [
    { id: 'key', kind: 'predict', objective: 1, prompt: 'The visitor opens City v Athletic. What do they see while it loads?', sample: 'question-key.tsx', options: [
      { text: '“Loading the match…”', correct: true, because: 'The key makes a new part for each match. A new boundary shows its fallback, so the transition cannot keep the old page.' },
      { text: 'The old match, until the new one is ready', correct: false, because: 'That is what a transition does for a part already on screen. The key makes this one new.' },
      { text: 'The old score with the new line-ups', correct: false, because: 'The score and the line-ups wait in the same part, and appear together.' },
      { text: 'An empty page', correct: false, because: 'The new part shows its fallback, “Loading the match…”.' },
    ] },
    { id: 'waits', kind: 'boolean', objective: 1, prompt: 'In a transition, React waits for every part of the new page before showing it.', answer: false, because: 'It waits for the content outside new boundaries, and for every boundary already on screen. A boundary that did not exist before shows its loading message in the new page.' },
    { id: 'apart', kind: 'single', objective: 0, prompt: 'A part appeared at 0.35 s. Two other parts, each in its own boundary, arrive at 0.36 s and 0.42 s. When do they appear?', options: [
      { text: 'Together, at about 0.65 s', correct: true, because: 'React shows newly loaded parts at most about every 0.3 s, so the two that arrived close together appear together.' },
      { text: 'At 0.36 s and 0.42 s, as they arrive', correct: false, because: 'React waits about 0.3 s after the last reveal, so the page does not change too often.' },
      { text: 'Together, when every part of the page has arrived', correct: false, because: 'They are in their own boundaries. React does not wait for the others.' },
      { text: 'At 0.66 s and 0.72 s, each 0.3 s after it arrived', correct: false, because: 'The 0.3 s count from the last reveal, not from each part’s arrival.' },
    ] },
    { id: 'chain', kind: 'spot-bug', objective: 2, prompt: 'The commentary takes 0.9 s, the score 0.3 s, and the commentary appears only after 1.2 s. Which line makes it wait for the score?', sample: 'question-chain.tsx', line: 18, because: 'Line 18 renders the commentary inside `Score`, after `use` has waited for the score. `Commentary` asks for its data only then. Start both loads at once, above, and hand the promises down.' },
    { id: 'product', kind: 'scenario', objective: 2, prompt: 'A product page: the price and the stock must appear together, the reviews can come later, and recommendations come from a service that fails now and then. Where do the boundaries go?', options: [
      { text: 'One part for the price and the stock, one for the reviews and one for the recommendations, each with an error boundary, and every load started at once', correct: true, because: 'Each part loads and fails on its own, and nothing waits for anything it does not need.' },
      { text: 'One part for the whole page', correct: false, because: 'Everything would wait for the slowest, and a failed recommendation would take the price with it.' },
      { text: 'A part for the price and another for the stock', correct: false, because: 'Then they could appear apart. Parts that belong together share a boundary.' },
      { text: 'A Suspense boundary for each part, and one error boundary around the page', correct: false, because: 'A failed recommendation would replace the whole page.' },
    ] },
    { id: 'sooner', kind: 'identify', objective: 2, prompt: 'Which change makes the statistics appear sooner?', options: [
      { text: 'Start loading the chart’s code where the statistics start to load', correct: true, because: 'Code and data then load together, instead of one after the other.' },
      { text: 'Put the statistics in the page’s part', correct: false, because: 'Then the score would wait for the statistics too.' },
      { text: 'Make every part wait at least 0.8 s', correct: false, because: 'That holds everything back.' },
      { text: 'Give the page’s part a key from the match', correct: false, because: 'That brings back “Loading the match…” at every change, and does not load anything sooner.' },
    ] },
    { id: 'why-key', kind: 'single', objective: 1, prompt: 'Why does the commentary’s part have a key from the match?', options: [
      { text: 'So that another match makes it a new boundary, which says that it is loading instead of holding back the new score', correct: true, because: 'A transition waits for boundaries already on screen. A new one shows its fallback.' },
      { text: 'So that React can tell the comments apart', correct: false, because: 'Each comment has its own key in the list. This key is on the part.' },
      { text: 'So that the commentary loads sooner', correct: false, because: 'It loads when `loadMatch` starts it, key or not.' },
      { text: 'So that the error boundary catches its failures', correct: false, because: 'The error boundary catches them with or without a key.' },
    ] },
  ],

  challenge: {
    title: 'A match page that loads in order', kind: 'fix', objective: 1,
    brief: 'The match page flickers part by part: the score appears before the line-ups. The commentary starts to load only when the score has arrived, and the chart asks for its code only after its data. When the commentary fails, the whole page says “Something went wrong.”, and opening another match blanks it. Plan how it loads.',
    instructions: [
      'Show the score and the line-ups together, with “Loading the match…” until both are there.',
      'Start every load of a match at once, where the match is opened, and the chart’s code with them.',
      'Give the commentary and the statistics a part each: a Suspense boundary that says “Loading the commentary…” or “Loading the statistics…”, and an error boundary that says in `role="alert"` which part could not be loaded.',
      'Open another match in a transition: keep the old one on screen, and set `aria-busy` on the list of matches while it loads. Show the new score as soon as it is ready, with new parts for the commentary and the statistics.',
      'Keep `createMatchPage(server)`, the list of matches named “Matches”, and the texts of the score, the line-ups and the commentary. The checks give it a server of their own.',
    ],
    hints: [
      'Write `loadMatch(id)`, which calls every fetch at once and returns the promises. Call it in the `useState` initializer and in the click.',
      'Keep the promise of the chart’s code in a variable. Start it in `loadMatch`, and give `lazy` a function that returns that same promise.',
      'An error boundary around a Suspense boundary can be one component, used for each part.',
      'A transition waits for every boundary already on screen. A key from the match makes the commentary’s part a new boundary, which shows its loading message.',
    ],
    starter: ['challenge/starter/match-page.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/match-page.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Every load starts in one place, with the chart’s code, and the parts read the promises they are handed.' },
      { type: 'code', sample: 'challenge/solution/match-page.tsx', marks: [37, 45] },
      { type: 'prose', text: 'The score and the line-ups share the page’s part. The commentary and the statistics have parts of their own, keyed by the match, and another match comes in a transition.' },
      { type: 'code', sample: 'challenge/solution/match-page.tsx', marks: [69, 81] },
    ],
  },

  references: [
    { title: 'React: Suspense', url: 'https://react.dev/reference/react/Suspense' },
    { title: 'React: useTransition', url: 'https://react.dev/reference/react/useTransition' },
    { title: 'React: lazy', url: 'https://react.dev/reference/react/lazy' },
    { title: 'React: use', url: 'https://react.dev/reference/react/use' },
    { title: 'Next.js: Loading UI and streaming', url: 'https://nextjs.org/docs/app/api-reference/file-conventions/loading' },
  ],
}
