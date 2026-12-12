import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'basket.tsx', lines: [from, to] as [number, number] })
const active = { status: 'active' } as const

export const scene: Scene = {
  nodes: [
    { id: 'items', kind: 'state', label: 'items', shape: 'ring', at: [0, 0], about: 'State: what is in the basket. A person changes it.' },
    { id: 'text', kind: 'state', label: 'text', at: [2.6, 0], about: 'State: what somebody typed into the search field.' },
    { id: 'basket', kind: 'component', label: 'Basket', shape: 'square', at: [1.3, 1.1], about: 'Keeps two values in state, and works out the others each time it runs.' },
    { id: 'total', kind: 'element', label: 'total', shape: 'circle', at: [0, 2.3], about: 'An ordinary constant. It is worked out from items in each run, and stored nowhere.' },
    { id: 'found', kind: 'element', label: 'found', shape: 'triangle', at: [2.6, 2.3], about: 'An ordinary constant too. It follows from items and from text.' },
  ],
  edges: [
    { id: 'read-items', from: 'items', to: 'basket', kind: 'returns' },
    { id: 'read-text', from: 'text', to: 'basket', kind: 'returns' },
    { id: 'make-total', from: 'basket', to: 'total', kind: 'calls' },
    { id: 'make-found', from: 'basket', to: 'found', kind: 'calls' },
    { id: 'change-items', from: 'basket', to: 'items', kind: 'event' },
    { id: 'change-text', from: 'basket', to: 'text', kind: 'event' },
  ],
  steps: [
    {
      id: 'first', title: 'Two values are stored', caption: '`Basket` runs. It gets `items` and the search text from React, and works out `total` and `found` from them. Those two are **not** in state.',
      set: { items: { status: 'active', value: '3 items' }, text: { status: 'active', value: '(empty)' }, basket: { status: 'rendering' }, total: { status: 'active', value: '19' }, found: { status: 'active', value: '3 items' } },
      flow: ['read-items', 'read-text', 'make-total', 'make-found'], code: code(6, 10), runs: ['Basket'],
    },
    {
      id: 'search', title: 'The user searches for “te”', caption: 'One state changes, and `Basket` runs once. `found` is worked out anew and has one item. `total` is too, and is still 19, because it does not depend on the search.',
      set: { text: { status: 'active', value: 'te' }, basket: { status: 'rendering' }, total: { status: 'active', value: '19' }, found: { status: 'active', value: '1 item' } },
      flow: ['read-text', 'make-total', 'make-found'], code: code(9, 10), runs: ['Basket'],
    },
    {
      id: 'click', title: 'The user removes the tea', caption: 'The handler changes `items`, and nothing else. It does not have to know that there is a total, or a search.',
      set: { basket: active, items: { status: 'active', value: '2 items' } }, flow: ['change-items'], code: code(15, 17),
    },
    {
      id: 'follow', title: 'Everything follows', caption: '`Basket` runs once more. `total` is 15 and `found` is empty, both right in the **same** run. There was never a moment in which they disagreed.',
      set: { basket: { status: 'rendering' }, items: active, total: { status: 'active', value: '15' }, found: { status: 'active', value: '0 items' } },
      flow: ['read-items', 'make-total', 'make-found'], code: code(6, 18), runs: ['Basket'],
    },
  ],
}
