import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'tickets.tsx', lines: [from, to] as [number, number] })
const active = { status: 'active' } as const

export const scene: Scene = {
  nodes: [
    { id: 'tickets', kind: 'component', label: 'Tickets', shape: 'square', at: [0, 0], about: 'The component. Each time React runs it, it gets the count of that moment and describes the page with it.' },
    { id: 'count', kind: 'state', label: 'count', shape: 'ring', at: [2.5, 0], about: 'The state. React keeps it between the runs of Tickets, and hands it over at each run.' },
    { id: 'button', kind: 'element', label: '<button>', shape: 'triangle', at: [0, 1.4], about: 'One of the two buttons. Its handler was made during the last run, and knows the count of that run.' },
    { id: 'set', kind: 'function', label: 'setCount', shape: 'circle', at: [1.3, 1.4], about: 'Does not change the count. It leaves a note for React, and asks React to run Tickets again.' },
    { id: 'queue', kind: 'state', label: 'Waiting', at: [2.5, 1.4], about: 'The notes that React works through at the next run, in order. Yours to imagine: there is no such variable in the code.' },
  ],
  edges: [
    { id: 'hand-over', from: 'count', to: 'tickets', kind: 'returns' },
    { id: 'shows', from: 'tickets', to: 'button', kind: 'renders' },
    { id: 'click', from: 'button', to: 'set', kind: 'event' },
    { id: 'note', from: 'set', to: 'queue', kind: 'calls' },
    { id: 'work', from: 'queue', to: 'count', kind: 'returns' },
  ],
  steps: [
    {
      id: 'first', title: 'The first run', caption: 'React runs `Tickets`, and `useState(1)` gives it a `count` of 1. The two handlers are made now, and for them `count` is 1.',
      set: { tickets: { status: 'rendering', value: 'count is 1' }, count: { status: 'active', value: '1' }, queue: { value: 'empty' } }, flow: ['hand-over', 'shows'], code: code(3, 4), runs: ['Tickets'],
    },
    {
      id: 'by-value', title: 'A click on “by value”', caption: 'The handler calls `setCount(count + 1)` twice. In this run `count` is 1, so **both calls say “make it 2”**. The page has not changed yet.',
      set: { button: active, set: { status: 'active', value: 'called twice' }, queue: { status: 'active', value: 'be 2, be 2' } }, flow: ['click', 'note'], code: code(6, 9),
    },
    {
      id: 'two', title: 'React runs Tickets again', caption: 'The handler is finished, so React works through the notes: 2, and then 2 again. `Tickets` runs once, not twice, and shows 2.',
      set: { tickets: { status: 'rendering', value: 'count is 2' }, count: { status: 'active', value: '2' }, queue: { value: 'empty' }, set: { value: '' } }, flow: ['work', 'hand-over'], code: code(4, 4), runs: ['Tickets'],
    },
    {
      id: 'by-function', title: 'A click on “by function”', caption: 'This handler gives `setCount` a function. The notes now say **“add 1 to whatever it is by then”**, twice.',
      set: { button: active, set: { status: 'active', value: 'called twice' }, queue: { status: 'active', value: 'add 1, add 1' } }, flow: ['click', 'note'], code: code(11, 14),
    },
    {
      id: 'four', title: 'Each note builds on the last', caption: 'React starts with 2, adds 1, and adds 1 to that. `Tickets` runs once and shows 4.',
      set: { tickets: { status: 'rendering', value: 'count is 4' }, count: { status: 'active', value: '4' }, queue: { value: 'empty' }, set: { value: '' } }, flow: ['work', 'hand-over'], code: code(4, 4), runs: ['Tickets'],
    },
  ],
}
