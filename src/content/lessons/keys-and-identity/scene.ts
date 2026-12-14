import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'guests.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const skipped = { status: 'skipped' } as const

export const scene: Scene = {
  nodes: [
    { id: 'list', kind: 'component', label: 'GuestList', shape: 'square', at: [1.5, 0], about: 'Owns the list of guests, and draws a Row for each, with the guest’s id as its key.' },
    { id: 'guests', kind: 'state', label: 'guests', shape: 'ring', at: [3.1, 0], about: 'The list itself: Ada, Bea and Cai, each with an id that never changes.' },
    { id: 'ada', kind: 'component', label: 'Row', shape: 'circle', at: [0, 1.4], about: 'The row with the key g1, for Ada. Its note is state inside it.' },
    { id: 'bea', kind: 'component', label: 'Row', shape: 'circle', at: [1.5, 1.4], about: 'The row with the key g2, for Bea.' },
    { id: 'cai', kind: 'component', label: 'Row', shape: 'circle', at: [3, 1.4], about: 'The row with the key g3, for Cai.' },
    { id: 'key', kind: 'element', label: 'key', shape: 'triangle', at: [1.5, 2.7], about: 'Not a prop. React reads it to decide which row of the last render this one is.' },
  ],
  edges: [
    { id: 'read', from: 'guests', to: 'list', kind: 'returns' },
    { id: 'to-ada', from: 'list', to: 'ada', kind: 'renders' },
    { id: 'to-bea', from: 'list', to: 'bea', kind: 'renders' },
    { id: 'to-cai', from: 'list', to: 'cai', kind: 'renders' },
    { id: 'match', from: 'key', to: 'bea', kind: 'props' },
  ],
  steps: [
    {
      id: 'first', title: 'Three rows, three keys', caption: '`GuestList` draws a `Row` for each guest, and gives each the guest’s id as its `key`. Every row starts with an empty note.',
      set: { list: rendering, guests: { status: 'active', value: 'Ada, Bea, Cai' }, ada: { status: 'rendering', value: 'Ada: (empty)' }, bea: { status: 'rendering', value: 'Bea: (empty)' }, cai: { status: 'rendering', value: 'Cai: (empty)' } },
      flow: ['read', 'to-ada', 'to-bea', 'to-cai'], code: code(12, 12), runs: ['GuestList', 'Row', 'Row', 'Row'],
    },
    {
      id: 'type', title: 'A note for Bea', caption: 'The note is state inside Bea’s row, so only that `Row` runs. React remembers the note together with the row’s key: g2.',
      set: { list: skipped, ada: skipped, cai: skipped, bea: { status: 'rendering', value: 'Bea: vegan' } },
      code: code(17, 21), runs: ['Row'],
    },
    {
      id: 'remove', title: 'Ada is removed', caption: 'The list now has g2 and g3. React compares the keys with the last render: g1 is gone, so its row and its state are removed. g2 is still there, so Bea keeps her note, although she is now first.',
      set: { list: rendering, guests: { status: 'active', value: 'Bea, Cai' }, ada: { status: 'skipped', value: 'removed' }, bea: { status: 'rendering', value: 'Bea: vegan' }, cai: { status: 'rendering', value: 'Cai: (empty)' }, key: { status: 'active', value: 'g2 is still g2' } },
      flow: ['read', 'to-bea', 'to-cai', 'match'], code: code(6, 6), runs: ['GuestList', 'Row', 'Row'],
    },
    {
      id: 'reverse', title: 'The order is reversed', caption: 'Cai comes first now. React finds each key in its new place and moves the rows. Nothing is made anew: Bea’s note moves with her.',
      set: { list: rendering, guests: { status: 'active', value: 'Cai, Bea' }, bea: { status: 'rendering', value: 'Bea: vegan' }, cai: { status: 'rendering', value: 'Cai: (empty)' }, key: { status: 'active', value: 'g2 moved' } },
      flow: ['read', 'to-cai', 'to-bea', 'match'], code: code(7, 7), runs: ['GuestList', 'Row', 'Row'],
    },
  ],
}
