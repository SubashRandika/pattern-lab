import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'row.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const skipped = { status: 'skipped' } as const

export const scene: Scene = {
  nodes: [
    { id: 'app', kind: 'component', label: 'App', shape: 'frame', at: [1.5, 0], about: 'The page. It decides what goes into each slot, and does not need to know where the slots are.' },
    { id: 'start', kind: 'element', label: 'start', shape: 'circle', at: [0, 1.25], about: 'The slot for the beginning of the row. Here it holds a Cover. On another page it could be a photo.' },
    { id: 'details', kind: 'element', label: 'details', shape: 'bar', at: [1.5, 1.25], about: 'A slot that waits. Row gives it a button, and puts it on the page only while it is open.' },
    { id: 'end', kind: 'element', label: 'end', shape: 'triangle', at: [3.1, 1.25], about: 'The slot for the end of the row. Here it holds a Stock.' },
    { id: 'row', kind: 'component', label: 'Row', shape: 'square', at: [1.5, 2.6], about: 'Owns the places: what comes first, what comes last and what opens. It does not know what is in them.' },
    { id: 'open', kind: 'state', label: 'open', shape: 'ring', at: [3.1, 2.6], about: 'Whether the details are open. Only Row needs to know, so it is state of Row.' },
  ],
  edges: [
    { id: 'app-start', from: 'app', to: 'start', kind: 'returns' },
    { id: 'app-details', from: 'app', to: 'details', kind: 'returns' },
    { id: 'app-end', from: 'app', to: 'end', kind: 'returns' },
    { id: 'start-row', from: 'start', to: 'row', kind: 'props' },
    { id: 'details-row', from: 'details', to: 'row', kind: 'props' },
    { id: 'end-row', from: 'end', to: 'row', kind: 'props' },
    { id: 'open-row', from: 'open', to: 'row', kind: 'returns' },
  ],
  steps: [
    {
      id: 'write', title: 'App fills the slots', caption: '`App` writes three parts, with `end` first and `start` last. The order means nothing, because each part has a name. So far these are only descriptions: no part has run.',
      set: { app: rendering, end: { status: 'active', value: '<Stock />' }, details: { status: 'active', value: '<Loans />' }, start: { status: 'active', value: '<Cover />' } },
      flow: ['app-end', 'app-details', 'app-start'], code: code(25, 36), runs: ['App'],
    },
    {
      id: 'place', title: 'Row decides where they go', caption: '`start` goes to the beginning and `end` to the end. `details` is filled, so `Row` draws a button for it, and keeps the part back.',
      set: { row: { status: 'rendering', value: 'closed' }, open: { status: 'active', value: 'false' }, start: { status: 'active' }, end: { status: 'active' }, details: { status: 'active', value: 'waits' } },
      flow: ['start-row', 'end-row', 'details-row', 'open-row'], code: code(6, 19), runs: ['Row'],
    },
    {
      id: 'fill', title: 'The placed parts run', caption: 'React runs `Cover` and `Stock`, because `Row` has put them on the page. `Loans` has no place yet, so it does not run.',
      set: { start: rendering, end: rendering }, code: code(21, 23), runs: ['Cover', 'Stock'],
    },
    {
      id: 'open', title: 'The user clicks Details', caption: '`open` changes, and `Row` runs again. Now it places `details`, and `Loans` runs **for the first time**. `App` did not run, so `start` and `end` are the same as before, and React skips them.',
      set: { app: skipped, start: skipped, end: skipped, open: { status: 'active', value: 'true' }, row: { status: 'rendering', value: 'open' }, details: { status: 'rendering', value: '<Loans />' } },
      flow: ['open-row', 'details-row'], code: code(14, 16), runs: ['Row', 'Loans'],
    },
    {
      id: 'close', title: 'And closes them again', caption: '`Row` takes `details` off the page. The part is still there as a description, ready for the next click. Anything that `Loans` had remembered in state is gone.',
      set: { app: skipped, start: skipped, end: skipped, open: { status: 'active', value: 'false' }, row: { status: 'rendering', value: 'closed' }, details: { value: 'waits' } },
      flow: ['open-row'], code: code(16, 16), runs: ['Row'],
    },
  ],
}
