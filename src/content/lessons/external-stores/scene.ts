import type { Scene } from '@/engines/viz/scene-schema'

const lines = (sample: string, from: number, to: number) => ({ sample, lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'bid', kind: 'function', label: 'placeBid', shape: 'bar', at: [0, 0], about: 'Called by the live connection, by phone or by a click. It is ordinary code, and does not know React.' },
    { id: 'store', kind: 'function', label: 'auction', shape: 'square', at: [0, 1.3], about: 'The store. It gives the state, changes it, and tells those who listen.' },
    { id: 'lots', kind: 'state', label: 'lots', shape: 'ring', at: [0, 2.6], about: 'The state, outside React. The number is the price of lot 7. A change makes a new object for the lot that changed, and keeps the others.' },
    { id: 'page', kind: 'component', label: 'AuctionPage', shape: 'frame', at: [2.4, 0], about: 'Shows a row for each lot. It reads nothing from the store, so a bid never runs it.' },
    { id: 'hook', kind: 'function', label: 'useStore', shape: 'triangle', at: [1.6, 1.3], about: 'Each row uses it. After a change it chooses again, and compares with its last choice.' },
    { id: 'row', kind: 'component', label: 'LotRow', shape: 'circle', at: [3.2, 1.3], about: 'The row of lot 7. It chose lot 7, and nothing else.' },
    { id: 'others', kind: 'component', label: 'the other rows', at: [3.2, 2.6], about: 'They are asked too, find the same lot as before, and do not run.' },
  ],
  edges: [
    { id: 'call', from: 'bid', to: 'store', kind: 'calls' },
    { id: 'change', from: 'store', to: 'lots', kind: 'returns' },
    { id: 'tell', from: 'store', to: 'hook', kind: 'event' },
    { id: 'part', from: 'hook', to: 'row', kind: 'returns' },
    { id: 'same', from: 'hook', to: 'others', kind: 'returns' },
    { id: 'show', from: 'page', to: 'row', kind: 'renders' },
  ],
  steps: [
    {
      id: 'bid', title: 'A bid arrives', caption: 'Somebody in the room bids 110 for lot 7. The live connection calls `placeBid`. React has nothing to do with it yet.',
      set: { bid: { status: 'active', value: 'lot 7, 110' }, store: { status: 'active' }, lots: { value: '100' }, row: { value: '100' }, others: { value: '11 rows' } },
      flow: ['call'], code: lines('auction.ts', 14, 20),
    },
    {
      id: 'new', title: 'New objects', caption: 'The store makes a new state, with new `lots` and a new lot 7. The other lots are the same objects as before.',
      set: { store: { status: 'active' }, lots: { status: 'active', value: '110' } },
      flow: ['change'], code: lines('auction.ts', 18, 18),
    },
    {
      id: 'tell', title: 'Everyone is told', caption: 'The store calls its listeners. For each row, `useStore` chooses again. Nothing has run yet: this is only a comparison.',
      set: { store: { status: 'active' }, hook: { status: 'active', value: 'compares' } },
      flow: ['tell'], code: lines('create-store.ts', 18, 23),
    },
    {
      id: 'one', title: 'One row runs', caption: 'Lot 7 is a new object, so its `LotRow` runs and shows 110. The other rows have the same lot as before, and React leaves them alone.',
      set: { hook: { value: 'changed' }, row: { status: 'rendering', value: '110' }, others: { status: 'skipped' }, page: { status: 'skipped' } },
      flow: ['part'], code: lines('lot-row.tsx', 5, 5),
    },
    {
      id: 'early', title: 'A bid that comes too early', caption: 'A page has just rendered, and has not subscribed yet. A bid arrives. When React has subscribed, it looks at the value again, and the row runs with 120.',
      set: { bid: { status: 'active', value: 'lot 7, 120' }, lots: { value: '120' }, hook: { status: 'active', value: 'looks again' }, row: { status: 'rendering', value: '120' } },
      flow: ['part'], code: lines('use-store.ts', 6, 10),
    },
    {
      id: 'low', title: 'Nothing has changed', caption: 'Somebody bids 90. That is too low, so the change returns the state it got. The store sees the same object, and tells nobody.',
      set: { bid: { status: 'active', value: 'lot 7, 90' }, store: { status: 'active', value: 'same state' }, hook: { value: 'not asked' }, row: { status: 'skipped' }, others: { status: 'skipped' } },
      flow: ['call'], code: lines('create-store.ts', 19, 20),
    },
  ],
}
