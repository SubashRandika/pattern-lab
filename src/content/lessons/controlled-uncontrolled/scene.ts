import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'rating.tsx', lines: [from, to] as [number, number] })
const skipped = { status: 'skipped' } as const

export const scene: Scene = {
  nodes: [
    { id: 'app', kind: 'component', label: 'App', shape: 'frame', at: [1.5, 0], about: 'Your page. It uses Rating twice, and holds the score of the second one in its own state.' },
    { id: 'default', kind: 'element', label: 'defaultValue', shape: 'bar', at: [0, 1], about: 'Only a starting point. Rating reads it once, when it first appears.' },
    { id: 'left', kind: 'component', label: 'Rating', shape: 'square', at: [0, 2], about: 'The uncontrolled one. It gets no value from App, so it keeps its own.' },
    { id: 'own', kind: 'state', label: 'own', shape: 'ring', at: [0, 3.1], about: 'State inside the first Rating. App cannot read it or change it.' },
    { id: 'value', kind: 'element', label: 'value', shape: 'circle', at: [2.1, 1], about: 'What App wants to be shown. While it is given, Rating shows this and nothing else.' },
    { id: 'change', kind: 'function', label: 'onChange', shape: 'triangle', at: [3.4, 1], about: 'A function from App. Rating calls it to ask for a change.' },
    { id: 'right', kind: 'component', label: 'Rating', shape: 'square', at: [2.75, 2], about: 'The controlled one. It shows the value from App, and asks App when the user wants another.' },
  ],
  edges: [
    { id: 'app-default', from: 'app', to: 'default', kind: 'props' },
    { id: 'default-left', from: 'default', to: 'left', kind: 'props' },
    { id: 'left-own', from: 'left', to: 'own', kind: 'calls' },
    { id: 'app-value', from: 'app', to: 'value', kind: 'props' },
    { id: 'value-right', from: 'value', to: 'right', kind: 'props' },
    { id: 'right-change', from: 'right', to: 'change', kind: 'event' },
    { id: 'change-app', from: 'change', to: 'app', kind: 'event' },
  ],
  steps: [
    {
      id: 'first', title: 'Two ways to start', caption: '`App` gives the first `Rating` a `defaultValue`, and the second one a `value`. The first one copies the 2 into `own`, and from now on looks after it.',
      set: {
        app: { status: 'rendering', value: 'score: 0' }, left: { status: 'rendering', value: 'shows 2' }, right: { status: 'rendering', value: 'shows none' },
        default: { status: 'active', value: '2' }, own: { status: 'active', value: '2' }, value: { status: 'active', value: '0' },
      },
      flow: ['app-default', 'default-left', 'app-value', 'value-right'], code: code(19, 28), runs: ['App', 'Rating', 'Rating'],
    },
    {
      id: 'left-click', title: 'A click on the first one', caption: 'The user picks 3. There is no `value`, so `Rating` stores the 3 in `own` and runs again. `App` does not run, and does not know.',
      set: { app: skipped, right: skipped, left: { status: 'rendering', value: 'shows 3' }, own: { status: 'active', value: '3' } }, flow: ['left-own'], code: code(6, 11), runs: ['Rating'],
    },
    {
      id: 'right-click', title: 'A click on the second one', caption: 'The user picks 3 here too. This `Rating` has a `value`, so it changes nothing itself. It calls `onChange` with 3, and waits.',
      set: { right: { status: 'active' }, change: { status: 'active', value: 'called with 3' } }, flow: ['right-change', 'change-app'], code: code(8, 11),
    },
    {
      id: 'answer', title: 'App decides', caption: '`App` accepts the 3 and runs again, and so do both ratings. The new `value` comes down, and only now does the second one show 3.',
      set: { app: { status: 'rendering', value: 'score: 3' }, value: { status: 'active', value: '3' }, right: { status: 'rendering', value: 'shows 3' }, left: { status: 'rendering' } },
      flow: ['app-value', 'value-right'], code: code(24, 24), runs: ['App', 'Rating', 'Rating'],
    },
    {
      id: 'clear', title: 'App clears the score', caption: 'The user clicks Clear, and `App` sets its score to 0. The second `Rating` follows. The first one keeps its 3, because `App` **has no way to reach `own`**.',
      set: { app: { status: 'rendering', value: 'score: 0' }, value: { status: 'active', value: '0' }, change: { value: '' }, right: { status: 'rendering', value: 'shows none' }, left: { status: 'rendering' } },
      flow: ['app-value', 'value-right'], code: code(25, 25), runs: ['App', 'Rating', 'Rating'],
    },
  ],
}
