import type { Scene } from '@/engines/viz/scene-schema'

const effects = (from: number, to: number) => ({ sample: 'workout-2.tsx', lines: [from, to] as [number, number] })
const handler = (from: number, to: number) => ({ sample: 'workout.tsx', lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'PlanPage', shape: 'frame', at: [1, 0], about: 'The page around the workout. It saves each finished workout in its own state, so it runs when one is saved.' },
    { id: 'workout', kind: 'component', label: 'Workout', shape: 'square', at: [1, 1], about: 'Shows the exercise and the set. It keeps index, done and, in the version with effects, finished.' },
    { id: 'handler', kind: 'function', label: 'finishSet', shape: 'circle', at: [0, 2], about: 'Runs because somebody clicked Done. It is the one place that knows why the state changes.' },
    { id: 'effect', kind: 'function', label: 'useEffect', shape: 'triangle', at: [2, 2], about: 'Runs after React has changed the page. In the version with effects, three of them take the click further, one after another.' },
    { id: 'done', kind: 'state', label: 'done', shape: 'ring', at: [0.5, 3], about: 'How many sets of this exercise are done.' },
    { id: 'index', kind: 'state', label: 'index', at: [1.5, 3], about: 'Which exercise it is. When it is past the last one, the workout is over.' },
  ],
  edges: [
    { id: 'renders', from: 'page', to: 'workout', kind: 'renders' },
    { id: 'click', from: 'handler', to: 'done', kind: 'event' },
    { id: 'click-index', from: 'handler', to: 'index', kind: 'event' },
    { id: 'handler-page', from: 'handler', to: 'page', kind: 'calls' },
    { id: 'effect-done', from: 'effect', to: 'done', kind: 'event' },
    { id: 'effect-index', from: 'effect', to: 'index', kind: 'event' },
    { id: 'effect-page', from: 'effect', to: 'page', kind: 'calls' },
  ],
  steps: [
    {
      id: 'click', title: 'The last set, with effects', caption: 'Somebody finishes the last set of Plank. `finishSet` adds one to `done`, so `Workout` runs and shows “Set 3 of 2”.',
      set: { page: { value: '0 saved' }, workout: { status: 'rendering', value: 'Plank, set 3 of 2' }, handler: { status: 'active' }, done: { status: 'active', value: '2' }, index: { value: '3' } },
      flow: ['click'], code: effects(27, 29), runs: ['Workout'],
    },
    {
      id: 'next', title: 'The first effect moves on', caption: 'The page has changed, so the effects run. The first one sees every set done, and sets `index` and `done`. `Workout` runs again.',
      set: { workout: { status: 'rendering', value: 'Well done!' }, effect: { status: 'active', value: 'moves on' }, done: { status: 'active', value: '0' }, index: { status: 'active', value: '4' } },
      flow: ['effect-done', 'effect-index'], code: effects(12, 17), runs: ['Workout'],
    },
    {
      id: 'end', title: 'The second effect notes the end', caption: '`index` is past the last exercise, so the second effect sets `finished`. `Workout` runs a third time, and the page does not change.',
      set: { workout: { status: 'rendering' }, effect: { status: 'active', value: 'notes the end' } },
      code: effects(19, 21), runs: ['Workout'],
    },
    {
      id: 'tell', title: 'The third effect tells the page', caption: 'Now `finished` is true, and the third effect calls `onFinish`. `PlanPage` saves the workout, and both run once more.',
      set: { page: { status: 'rendering', value: '1 saved' }, workout: { status: 'rendering' }, effect: { status: 'active', value: 'tells the page' } },
      flow: ['effect-page', 'renders'], code: effects(23, 25), runs: ['PlanPage', 'Workout'],
    },
    {
      id: 'handler', title: 'The same click, with a handler', caption: '`finishSet` does the whole step: `done`, `index` and `onFinish`. React runs both components once, and the page is right at once.',
      set: { page: { status: 'rendering', value: '1 saved' }, workout: { status: 'rendering', value: 'Well done!' }, handler: { status: 'active' }, effect: { value: '' }, done: { status: 'active', value: '0' }, index: { status: 'active', value: '4' } },
      flow: ['click', 'click-index', 'handler-page', 'renders'], code: handler(11, 20), runs: ['PlanPage', 'Workout'],
    },
  ],
}
