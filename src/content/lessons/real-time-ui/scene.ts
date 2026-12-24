import type { Scene } from '@/engines/viz/scene-schema'

const hook = (from: number, to: number) => ({ sample: 'use-orders.ts', lines: [from, to] as [number, number] })
const merge = (from: number, to: number) => ({ sample: 'merge-orders.ts', lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'KitchenPage', shape: 'frame', at: [0, 0], about: 'The screen of the cook. It shows the orders, and how fresh they are.' },
    { id: 'orders', kind: 'state', label: 'orders', shape: 'ring', at: [1.6, 0], about: 'What the page knows. Each order is in it once.' },
    { id: 'hook', kind: 'function', label: 'useOrders', shape: 'square', at: [0, 1.3], about: 'Listens to the kitchen, asks for a copy, and keeps the status.' },
    { id: 'merge', kind: 'function', label: 'mergeOrders', shape: 'triangle', at: [1.6, 1.3], about: 'Lets an order in only if it is new, or has a higher version.' },
    { id: 'kitchen', kind: 'function', label: 'kitchen', shape: 'circle', at: [0, 2.6], about: 'The server with its live connection. It knows every order, but does not repeat what nobody heard.' },
    { id: 'load', kind: 'function', label: 'loadOrders', shape: 'bar', at: [1.6, 2.6], about: 'Asks for a copy of all orders. The copy needs time to arrive.' },
  ],
  edges: [
    { id: 'page-hook', from: 'page', to: 'hook', kind: 'calls' },
    { id: 'kitchen-hook', from: 'kitchen', to: 'hook', kind: 'event' },
    { id: 'hook-merge', from: 'hook', to: 'merge', kind: 'calls' },
    { id: 'kitchen-load', from: 'kitchen', to: 'load', kind: 'event' },
    { id: 'load-merge', from: 'load', to: 'merge', kind: 'event' },
    { id: 'merge-orders', from: 'merge', to: 'orders', kind: 'calls' },
  ],
  steps: [
    {
      id: 'listen', title: 'First, listen', caption: '`KitchenPage` appears, and `useOrders` starts to listen. Nothing is known yet.',
      set: { page: { status: 'rendering', value: 'Connecting…' }, hook: { status: 'active' }, orders: { value: 'none' } },
      flow: ['page-hook'], code: hook(27, 34), runs: ['KitchenPage'],
    },
    {
      id: 'ask', title: 'Then ask', caption: 'The connection opens. Only now does `useOrders` ask for a copy: orders 1 and 2. The copy is on its way.',
      set: { hook: { status: 'active' }, kitchen: { status: 'active', value: '2 orders' }, load: { status: 'active', value: 'copy of 2' } },
      flow: ['kitchen-hook', 'kitchen-load'], code: hook(17, 20),
    },
    {
      id: 'early', title: 'A guest is faster', caption: 'Order 3 is not in the copy, but `useOrders` is listening already. The message overtakes the copy.',
      set: { kitchen: { status: 'active', value: '3 orders' }, hook: { status: 'active' }, merge: { status: 'active' }, orders: { status: 'active', value: '1 order' }, page: { status: 'rendering' } },
      flow: ['kitchen-hook', 'hook-merge', 'merge-orders'], code: hook(29, 29), runs: ['KitchenPage'],
    },
    {
      id: 'copy', title: 'The copy arrives', caption: '`mergeOrders` adds 1 and 2, and leaves 3 where it is. Now the page has everything, and says Live.',
      set: { load: { status: 'active', value: '' }, merge: { status: 'active' }, orders: { status: 'active', value: '3 orders' }, page: { status: 'rendering', value: 'Live' } },
      flow: ['load-merge', 'merge-orders'], code: hook(20, 21), runs: ['KitchenPage'],
    },
    {
      id: 'twice', title: 'The same again', caption: 'Order 3 comes a second time, with the same version. `mergeOrders` lets nothing in. React runs the page once to see that, and changes nothing on it.',
      set: { kitchen: { status: 'active' }, hook: { status: 'active' }, merge: { status: 'active' }, orders: { status: 'skipped' }, page: { status: 'rendering' } },
      flow: ['kitchen-hook', 'hook-merge'], code: merge(8, 16), runs: ['KitchenPage'],
    },
    {
      id: 'break', title: 'The Wi-Fi drops', caption: 'The page says that orders may be missing. It is right: a guest orders 4, and the message reaches nobody.',
      set: { kitchen: { status: 'active', value: '4 orders' }, hook: { status: 'active' }, page: { status: 'rendering', value: 'No connection' } },
      code: hook(30, 33), runs: ['KitchenPage'],
    },
    {
      id: 'back', title: 'Back, and ask again', caption: 'The connection opens again, and that means a new copy. It holds order 4, and the page is Live again.',
      set: { kitchen: { status: 'active' }, hook: { status: 'active' }, load: { status: 'active', value: 'copy of 4' }, merge: { status: 'active' }, orders: { status: 'active', value: '4 orders' }, page: { status: 'rendering', value: 'Live' } },
      flow: ['kitchen-hook', 'kitchen-load', 'load-merge', 'merge-orders'], code: hook(28, 28), runs: ['KitchenPage'],
    },
  ],
}
