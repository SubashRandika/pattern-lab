import type { Lesson } from '@/content/schema'
import { scene } from './scene'

export const lesson: Lesson = {
  id: 'transitions',
  cast: { square: ['startTransition'], circle: ['Grid'], triangle: ['isPending'], ring: ['filter'], bar: ['PhotoTile'], frame: ['PhotoLibrary'] },

  recap: {
    idea: 'An update in `startTransition` is not urgent. React shows the urgent ones first, renders the transition in small pieces between them, and drops it when a newer one comes. `isPending` says that the screen is behind.',
    sample: 'recap.tsx',
    use: ['A slow part that follows a field, a slider or a tab', 'Showing old content, dimmed, until the new content is ready'],
    avoid: ['The value of the field the person types in: it must stay urgent', 'Expecting it to make a slow component faster'],
    remember: [
      'Two values: the field’s is urgent, the slow part’s is in the transition.',
      'Wrap the slow part in `memo`, so that urgent renders skip it.',
      'React can stop between components, not inside one.',
      'Dim the old content while `isPending`; do not hide it.',
    ],
  },

  discover: [
    { type: 'prose', text: 'You are building a photo library. A field filters the photos, and the grid shows those that match. Drawing a photo is slow: here, 8 ms each, and the library has 32.' },
    { type: 'evolution', steps: [
      { label: '1. One value for both', note: 'The field and the grid share `filter`. Each key renders the whole grid before the letter appears: **up to a quarter of a second for each key**, and the letters arrive in bursts.', sample: 'library-1.tsx', marks: [6, 9] },
      { label: '2. A smaller grid', note: 'Showing six photos at most makes each key quick. But the person sees **six of the photos** that match, and has to type more to find the others.', sample: 'library-2.tsx', marks: [10, 12] },
    ] },
    { type: 'heading', text: 'Why it gets harder' },
    { type: 'list', items: [
      '**Every key pays for the grid.** The more photos, the longer each letter waits.',
      '**Most of that work is wasted.** The grid for “b” is drawn, and replaced a moment later by the grid for “be”.',
      '**Showing less is no answer.** The person came for the photos.',
    ] },
    { type: 'prose', text: 'The field should answer at once, and the grid should follow when it can. How?' },
  ],

  concept: [
    { type: 'prose', text: 'React sorts updates. **Urgent** ones, such as typing and clicking, must show at once. An update inside `startTransition` is **not urgent**: React renders it after the urgent ones, in small pieces, and lets the browser handle keys between them. When a newer update comes, React drops the unfinished render and starts again. Until a transition is ready, the screen keeps what it showed.' },
    { type: 'code', sample: 'basic.tsx', marks: [6, 13] },
    { type: 'list', items: [
      'The field shows `text`, which is set urgently, so each letter appears at once.',
      'The grid shows `filter`, which is set in the transition. In this lesson’s tests, a key took under 40 ms with the transition, and over 150 ms without.',
      'Type “b” and then “e” quickly: the grid for “b” is never shown, because React dropped it for “be”.',
      'The grid is wrapped in `memo`. The urgent render of `PhotoLibrary` passes it the same props, so it is skipped.',
    ] },
    { type: 'heading', text: 'Showing that the screen is behind' },
    { type: 'prose', text: '`useTransition` also returns `isPending`, which is true until the transition is on screen. Keep the old grid, dim it, mark it `aria-busy`, and say in a status line that it is being updated.' },
    { type: 'code', sample: 'pending.tsx', marks: [18, 21] },
    { type: 'heading', text: 'What a transition cannot do' },
    { type: 'list', items: [
      '**Make a component faster.** The grid takes as long as before; the field just does not wait for it.',
      '**Stop inside one component.** React can stop between two components, not in the middle of one. A component that does all the work in one long loop blocks the next key.',
      '**Hold a field’s own value.** A field that shows a value set in a transition does not show the letter until the transition is done.',
    ] },
    { type: 'heading', text: 'The same transitions, elsewhere' },
    { type: 'table', head: ['Lesson', 'What the transition does there'], rows: [
      ['Code Splitting', 'Keeps the screen while code loads, instead of a loading message'],
      ['Suspense', 'Keeps the last walk while the next one loads, unless a key makes a new boundary'],
      ['Actions', 'Runs an async function, with `isPending` until it ends'],
    ] },
    { type: 'callout', title: 'Pattern or API?', text: '`useTransition` and `startTransition` are **React APIs**, from React 18; since React 19 they accept async functions. Deciding which update is urgent and which can wait is a **rendering technique**.' },
    { type: 'heading', text: 'What you gain and what you give up' },
    { type: 'table', head: ['You gain', 'You give up'], rows: [
      ['A field that answers at once', 'Two values where there was one'],
      ['No work wasted on screens nobody will see', 'A slow part wrapped in `memo`'],
      ['Old content on screen until the new is ready', 'A moment where the screen is behind, to show'],
    ] },
    { type: 'heading', text: 'Related topics' },
    { type: 'list', items: [
      '**Deferred Values** does the same for a value that you receive and do not set yourself.',
      '**Memoization** explains `memo`, which lets the urgent render skip the slow part.',
      '**Web Workers** moves work that no transition can split off the main thread.',
    ] },
  ],

  scene,

  implementation: [
    {
      stage: 'basic', title: 'Two values, one urgent', sample: 'basic.tsx',
      notes: [
        { lines: [6, 7], text: '`text` for the field, `filter` for the grid.' },
        { lines: [10, 13], text: 'Each key sets both: `text` at once, `filter` in a transition, which a newer key can drop.' },
      ],
    },
    {
      stage: 'improved', title: 'Say that the grid is behind', sample: 'pending.tsx',
      notes: [
        { lines: [8, 8], text: '`isPending` is true from the key until the grid for the last filter is on screen.' },
        { lines: [18, 21], text: 'The old grid stays, dimmed and marked busy, and a status line says why.' },
      ],
    },
    {
      stage: 'recommended', title: 'The photo library', sample: 'library.tsx',
      notes: [
        { lines: [10, 13], text: 'The urgent and the waiting update, side by side, with a comment for the next reader.' },
        { lines: [19, 21], text: '`Grid` comes from `grid.tsx`, wrapped in `memo`, so the urgent renders skip it.' },
      ],
    },
    {
      stage: 'typescript', title: 'A typed, memoised grid', sample: 'grid.tsx',
      notes: [
        { lines: [4, 7], text: 'Each photo is a component of its own, so React can stop between two of them.' },
        { lines: [9, 9], text: '`memo` keeps the props’ type. A page that passes a wrong `filter` does not compile.' },
      ],
    },
    {
      stage: 'real-world', title: 'Tabs with a slow panel', sample: 'tabs.tsx',
      notes: [
        { lines: [20, 23], text: 'The tab that was clicked is urgent; the panel follows in a transition, and a click on another tab drops it.' },
        { lines: [30, 30], text: 'The clicked tab shows “…” while its panel is on its way. The old panel stays.' },
      ],
    },
  ],

  playground: {
    files: ['library.tsx', 'grid.tsx', 'photos.ts'], entry: 'library.tsx', component: 'PhotoLibrary',
    tryThis: [
      'Type “lighthouse” quickly. Then replace the body of `change` with `setText(value); setFilter(value)`, and type again.',
      'Move `setText(value)` into the transition, next to `setFilter`. What happens to the field?',
      'In `grid.tsx`, remove `memo(` and its closing `)`. Does the field still answer at once?',
      'In `photos.ts`, change `ms = 8` to `ms = 30`. What changes, and what does not?',
    ],
  },

  applications: [
    { title: 'Filters over long lists', why: 'Products, photos, mail: the field answers at once, and the list follows.' },
    { title: 'Tabs and panels', why: 'A slow panel opens in a transition, so the tabs stay clickable and a second click wins.', sample: 'tabs.tsx' },
    { title: 'Sliders and charts', why: 'The slider’s value is urgent, so it moves smoothly. The chart that it controls redraws in a transition.' },
    { title: 'Moving between pages', why: 'Routers, such as the Next.js App Router, change pages in a transition, so the old page stays until the new one is ready.' },
  ],

  mistakes: [
    { title: 'The field’s own value in a transition', kind: 'implementation', wrong: 'mistake-input-wrong.tsx', right: 'mistake-input-right.tsx', why: 'The field shows `filter`, and `filter` is set in a transition, so the letter does not appear until the grid is done. Typing feels broken. Keep the field’s value urgent, and put only the slow part’s value in the transition.' },
    { title: 'Hiding the old grid', kind: 'implementation', wrong: 'mistake-hide-wrong.tsx', right: 'mistake-hide-right.tsx', why: 'While `isPending`, the grid is replaced by a message, so the photos disappear at every key and the page jumps. A transition keeps the old content on purpose: dim it, and say that it is being updated.' },
    { title: 'One long component', kind: 'assumption', wrong: 'mistake-long-wrong.tsx', right: 'mistake-long-right.tsx', why: 'The grid draws every photo in one loop, inside one component. React can stop between components, not inside one, so the next key waits for the whole grid, transition or not. Give each photo a component of its own.' },
  ],

  assessment: [
    { id: 'drop', kind: 'predict', objective: 1, prompt: 'Type “b”, then “e” before the grid for “b” is done. Which grids does the page show?', sample: 'question-drop.tsx', options: [
      { text: 'Only the grid for “be”', correct: true, because: 'React dropped the unfinished render for “b” when the newer key came, and showed the grid once, for “be”.' },
      { text: 'The grid for “b”, then the grid for “be”', correct: false, because: 'That is what happens without a transition, where each key renders the grid in full.' },
      { text: 'Only the grid for “b”', correct: false, because: 'The last transition wins. The grid shows the last filter.' },
      { text: 'Neither, until the page is reloaded', correct: false, because: 'The transition for “be” finishes, and is shown.' },
    ] },
    { id: 'input', kind: 'spot-bug', objective: 0, prompt: 'Letters typed into the field appear late, all at once. Which line causes it?', sample: 'question-input.tsx', line: 10, because: 'Line 10 sets the field’s own value in a transition, so the field waits for the grid. Keep a second value for the field, set urgently.' },
    { id: 'faster', kind: 'boolean', objective: 2, prompt: 'Rendering the grid in a transition makes the grid render faster.', answer: false, because: 'The grid takes as long as before. The field answers at once because it no longer waits for the grid.' },
    { id: 'pending', kind: 'single', objective: 1, prompt: 'What does `isPending` tell you?', options: [
      { text: 'That a transition has started, and its result is not on screen yet', correct: true, because: 'It becomes true with the update, and false when the screen shows the result.' },
      { text: 'That the server is busy', correct: false, because: '`isPending` knows nothing about servers unless the transition waits for one.' },
      { text: 'That the field has focus', correct: false, because: 'It is about the transition, not about the field.' },
      { text: 'That the grid failed', correct: false, because: 'Errors are not shown through `isPending`.' },
    ] },
    { id: 'tabs', kind: 'scenario', objective: 1, prompt: 'Clicking the Albums tab freezes the page for half a second, and a click on Friends meanwhile waits too. What fits?', options: [
      { text: 'Open the panel in a transition, and show which tab is on its way', correct: true, because: 'The click on Friends is urgent, so it drops the unfinished Albums panel and opens Friends.' },
      { text: 'Disable the tabs until the panel is drawn', correct: false, because: 'The page is still frozen, and now a second click does nothing.' },
      { text: 'Show a loading message instead of the old panel', correct: false, because: 'The page freezes all the same, and jumps as well.' },
      { text: 'Draw the panel in an effect after the click', correct: false, because: 'The effect runs right after the render, and freezes the page just as long.' },
    ] },
    { id: 'memo', kind: 'boolean', objective: 2, prompt: 'Without `memo` on the grid, the urgent render for each key draws the grid too.', answer: true, because: 'The urgent render runs `PhotoLibrary`, which renders its children. `memo` lets the grid skip a render when its props are the same.' },
    { id: 'which', kind: 'single', objective: 0, prompt: 'Which update should not be in a transition?', options: [
      { text: 'The value of the field the person types in', correct: true, because: 'A field must show the letter at once. Its value has to be urgent.' },
      { text: 'The filter of a slow grid', correct: false, because: 'That is what transitions are for.' },
      { text: 'The panel of a slow tab', correct: false, because: 'A transition keeps the tabs clickable while it renders.' },
      { text: 'The range of a slow chart', correct: false, because: 'The slider stays urgent, and the chart follows in a transition.' },
    ] },
  ],

  challenge: {
    title: 'A library that keeps up with typing', kind: 'fix', objective: 0,
    brief: 'The photo library shares one value between the field and the grid, so each letter waits for the whole grid, and every grid is drawn, even those replaced a moment later. Make the field urgent and the grid a transition, and show while the grid is behind.',
    instructions: [
      'Each letter appears in the field at once, and the key does not wait for the grid.',
      'A newer letter drops the grid for the last one, which is never shown.',
      'While the grid is behind, keep it on screen inside an element with `aria-busy="true"`, and say in `role="status"` that the photos are being updated.',
      'When the grid is done, it shows the photos for the last filter.',
      'Keep `createPhotoLibrary(photos, PhotoTile)`, the field and the list as they are. The checks give it photos that are slow to draw.',
    ],
    hints: [
      'Two values: `text` for the field, set urgently, and `filter` for the grid, set in `startTransition`.',
      '`useTransition` gives `isPending` and `startTransition`.',
      'Wrap `Grid` in `memo`. Otherwise the urgent render draws it too, and the key waits again.',
      'Use `isPending` for `aria-busy` on the element around the grid, and for the text of a status line. Do not hide the grid.',
    ],
    starter: ['challenge/starter/photo-library.tsx', 'challenge/starter/app.tsx'],
    solution: ['challenge/solution/photo-library.tsx'],
    spec: 'challenge/spec.tsx',
    explanation: [
      { type: 'prose', text: 'Each key sets the field’s value at once, and the grid’s filter in a transition. `memo` keeps the urgent render away from the grid.' },
      { type: 'code', sample: 'challenge/solution/photo-library.tsx', marks: [16, 19] },
      { type: 'prose', text: 'While the transition is on its way, the old grid stays, marked busy, and a status line says why.' },
      { type: 'code', sample: 'challenge/solution/photo-library.tsx', marks: [24, 27] },
    ],
  },

  references: [
    { title: 'React: useTransition', url: 'https://react.dev/reference/react/useTransition' },
    { title: 'React: startTransition', url: 'https://react.dev/reference/react/startTransition' },
    { title: 'React: memo', url: 'https://react.dev/reference/react/memo' },
    { title: 'React 18: New concurrent features', url: 'https://react.dev/blog/2022/03/29/react-v18' },
  ],
}
