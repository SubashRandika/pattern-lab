import type { Scene } from '@/engines/viz/scene-schema'

const code = (from: number, to: number) => ({ sample: 'shop.tsx', lines: [from, to] as [number, number] })
const rendering = { status: 'rendering' } as const
const skipped = { status: 'skipped' } as const

export const scene: Scene = {
  nodes: [
    { id: 'shop', kind: 'component', label: 'Shop', shape: 'frame', at: [2, 0], about: 'Makes the providers and every reader, once. It has no state, so after the first render nothing makes it run.' },
    { id: 'dark', kind: 'component', label: 'DarkProvider', at: [0.4, 1.3], about: 'Owns `dark` and provides it through `DarkContext`. A new object at each change is fine: it changes only when `dark` does.' },
    { id: 'provider', kind: 'component', label: 'BasketProvider', shape: 'square', at: [2.9, 1.3], about: 'Owns the basket. It provides two values: the basket through `BasketContext`, and `add` through `AddContext`.' },
    { id: 'basket', kind: 'state', label: 'basket', shape: 'ring', at: [4.3, 1.3], about: 'State of `BasketProvider`: the names of the products added so far.' },
    { id: 'button', kind: 'component', label: 'DarkModeButton', at: [0, 2.7], about: 'Reads `DarkContext`, so it runs whenever dark mode changes.' },
    { id: 'badge', kind: 'component', label: 'BasketBadge', shape: 'triangle', at: [1.5, 2.7], about: 'Reads `BasketContext`, the only value that changes when something is added.' },
    { id: 'tea', kind: 'component', label: 'ProductCard', shape: 'circle', at: [2.9, 2.7], about: 'Tea. It reads `AddContext`, whose value is the same function for good.' },
    { id: 'coffee', kind: 'component', label: 'ProductCard', shape: 'circle', at: [4.3, 2.7], about: 'Coffee. It reads `AddContext` too.' },
  ],
  edges: [
    { id: 'makes-dark', from: 'shop', to: 'dark', kind: 'renders' },
    { id: 'makes-provider', from: 'shop', to: 'provider', kind: 'renders' },
    { id: 'state', from: 'basket', to: 'provider', kind: 'returns' },
    { id: 'to-button', from: 'dark', to: 'button', kind: 'context' },
    { id: 'to-badge', from: 'provider', to: 'badge', kind: 'context' },
    { id: 'to-tea', from: 'provider', to: 'tea', kind: 'context' },
    { id: 'to-coffee', from: 'provider', to: 'coffee', kind: 'context' },
    { id: 'add', from: 'tea', to: 'provider', kind: 'event' },
  ],
  steps: [
    {
      id: 'first', title: 'The first render', caption: '`Shop` makes both providers and every reader, and hands the readers to the providers as `children`. Each reader runs once, and reads the context it needs.',
      set: { shop: rendering, dark: rendering, provider: rendering, button: rendering, badge: { status: 'rendering', value: '0' }, tea: rendering, coffee: rendering, basket: { value: 'empty' } },
      flow: ['makes-dark', 'makes-provider', 'to-button', 'to-badge', 'to-tea', 'to-coffee'], code: code(46, 59),
      runs: ['Shop', 'DarkProvider', 'BasketProvider', 'Header', 'DarkModeButton', 'BasketBadge', 'ProductCard', 'ProductCard'],
    },
    {
      id: 'add', title: 'Add Tea', caption: 'The card calls `add`, and `BasketProvider` runs. `BasketContext` has a new basket, so `BasketBadge` runs. `AddContext` still has the same function, so the cards are skipped, and so is everything else.',
      set: { tea: { status: 'active' }, provider: rendering, basket: { status: 'active', value: 'Tea' }, badge: { status: 'rendering', value: '1' }, coffee: skipped, button: skipped },
      flow: ['add', 'state', 'to-badge'], code: code(18, 26), runs: ['BasketProvider', 'BasketBadge'],
    },
    {
      id: 'dark', title: 'Dark mode', caption: '`DarkProvider` runs, and gives `DarkContext` a new value. Only `DarkModeButton` reads it. `BasketProvider` and everything inside are the same `children` as before, so React skips them.',
      set: { dark: rendering, button: { status: 'rendering', value: 'pressed' }, provider: skipped, badge: skipped, tea: skipped, coffee: skipped },
      flow: ['to-button'], code: code(9, 16), runs: ['DarkProvider', 'DarkModeButton'],
    },
  ],
}
