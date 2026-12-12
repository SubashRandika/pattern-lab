import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'counter.tsx', lines: [from, to] as [number, number] })
const active = { status: 'active' } as const
const skipped = { status: 'skipped' } as const

export const scene: Scene = {
  nodes: [
    { id: 'counter', kind: 'component', label: 'Counter', shape: 'square', at: [1.3, 0], about: 'The component. It has a ref and a state, and shows only the state.' },
    { id: 'button', kind: 'element', label: '<button>', shape: 'bar', at: [1.3, 1.3], about: 'One of two buttons: Count changes the ref, and Show copies it into state.' },
    { id: 'clicks', kind: 'state', label: 'clicks', shape: 'ring', at: [0, 2.4], about: 'A ref. React keeps this object between the runs, and never looks inside it.' },
    { id: 'shown', kind: 'state', label: 'shown', shape: 'circle', at: [2.6, 2.4], about: 'State. When it changes, React runs Counter again.' },
  ],
  edges: [
    { id: 'renders', from: 'counter', to: 'button', kind: 'renders' },
    { id: 'count', from: 'button', to: 'clicks', kind: 'event' },
    { id: 'show', from: 'button', to: 'shown', kind: 'event' },
    { id: 'hand-over', from: 'shown', to: 'counter', kind: 'returns' },
  ],
  steps: [
    {
      id: 'first', title: 'Both start at 0', caption: 'In the first run, React makes a ref and a state for `Counter`, and keeps both. The page shows the state.',
      set: { counter: { status: 'rendering', value: 'shows 0' }, clicks: { status: 'active', value: 'current: 0' }, shown: { status: 'active', value: '0' } }, flow: ['renders', 'hand-over'], code: code(4, 5), runs: ['Counter'],
    },
    {
      id: 'count', title: 'A click on Count', caption: 'The handler writes 1 into `clicks.current`. That is all. React is not told, so **nothing runs**, and the page still shows 0.',
      set: { counter: skipped, button: active, clicks: { status: 'active', value: 'current: 1' } }, flow: ['count'], code: code(7, 7),
    },
    {
      id: 'count-again', title: 'And another one', caption: 'The second click finds the 1 and makes it 2. A ref changes **at once**. Any handler that looks now sees the 2, without waiting for a new run.',
      set: { counter: skipped, button: active, clicks: { status: 'active', value: 'current: 2' } }, flow: ['count'], code: code(7, 7),
    },
    {
      id: 'show', title: 'A click on Show', caption: 'This handler reads the ref and puts the 2 into state with `setShown`. Now React is told that something has changed.',
      set: { button: active, clicks: active, shown: { status: 'active', value: 'will be 2' } }, flow: ['show'], code: code(8, 8),
    },
    {
      id: 'render', title: 'React runs Counter', caption: 'Only now does the page show 2. React hands over the same `clicks` object as before. It has survived the new run.',
      set: { counter: { status: 'rendering', value: 'shows 2' }, shown: { status: 'active', value: '2' }, clicks: { value: 'current: 2' } }, flow: ['hand-over'], code: code(4, 14), runs: ['Counter'],
    },
  ],
}
