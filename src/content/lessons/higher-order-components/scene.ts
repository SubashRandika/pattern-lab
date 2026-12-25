import type { Scene } from '@/engines/viz/scene-schema'

const at = (sample: string, from: number, to: number) => ({ sample, lines: [from, to] as [number, number] })

export const scene: Scene = {
  nodes: [
    { id: 'page', kind: 'component', label: 'ShopPage', shape: 'frame', at: [0, 0], about: 'The page. It gives the card an id, and nothing else.' },
    { id: 'customer', kind: 'component', label: 'withCustomer', shape: 'bar', at: [1.4, 0], about: 'The outermost wrapper. It reads the context, and adds member.' },
    { id: 'price', kind: 'component', label: 'withPrice', shape: 'square', at: [2.8, 0], about: 'It adds the price for a day.' },
    { id: 'stock', kind: 'component', label: 'withStock', shape: 'triangle', at: [2.8, 1.5], about: 'It spreads the whole record of the storeroom, which has a price too.' },
    { id: 'card', kind: 'component', label: 'Card', shape: 'circle', at: [1.4, 1.5], about: 'It shows what it gets. It cannot know who gave it.' },
    { id: 'value', kind: 'state', label: 'price', shape: 'ring', at: [0, 1.5], about: 'The prop that arrives at the card.' },
  ],
  edges: [
    { id: 'page-customer', from: 'page', to: 'customer', kind: 'props' },
    { id: 'customer-price', from: 'customer', to: 'price', kind: 'props' },
    { id: 'price-stock', from: 'price', to: 'stock', kind: 'props' },
    { id: 'stock-card', from: 'stock', to: 'card', kind: 'props' },
  ],
  steps: [
    {
      id: 'wrap', title: 'Three wrappers, once', caption: 'The file loads. Each function takes a component and returns a new one around it. Nothing is on the page yet.',
      set: { customer: { status: 'active' }, price: { status: 'active' }, stock: { status: 'active' }, value: { value: 'none' } },
      code: at('costume-card.tsx', 11, 15),
    },
    {
      id: 'customer', title: 'The page gives an id', caption: '`withCustomer` adds `member`, and hands on everything else.',
      set: { page: { status: 'rendering', value: 'id' }, customer: { status: 'rendering', value: '+ member' } },
      flow: ['page-customer', 'customer-price'], code: at('wrappers.tsx', 6, 8), runs: ['ShopPage', 'WithCustomer'],
    },
    {
      id: 'price', title: 'The right price', caption: '`withPrice` adds what a day costs: €12.',
      set: { price: { status: 'rendering', value: '+ price' }, value: { status: 'active', value: '€12' } },
      flow: ['price-stock'], code: at('wrappers.tsx', 12, 14), runs: ['WithPrice'],
    },
    {
      id: 'stock', title: 'The same name again', caption: '`withStock` spreads its record, which has a `price` too. It comes last, so **it replaces the €12**, without an error.',
      set: { stock: { status: 'rendering', value: '+ left, price' }, value: { status: 'active', value: '€180' } },
      flow: ['stock-card'], code: at('wrappers.tsx', 19, 20), runs: ['WithStock'],
    },
    {
      id: 'card', title: 'The card shows it', caption: '`Card` asks €180 a day. It has a prop called `price`, and no line that says where it came from.',
      set: { card: { status: 'rendering', value: '€180 a day' } },
      code: at('costume-card.tsx', 6, 9), runs: ['Card'],
    },
    {
      id: 'hire', title: 'Somebody hires it', caption: 'Only `withStock` listens to the storeroom. It runs again, and so does the part inside it.',
      set: { stock: { status: 'rendering' }, card: { status: 'rendering' }, customer: { status: 'skipped' }, price: { status: 'skipped' } },
      flow: ['stock-card'], code: at('wrappers.tsx', 19, 20), runs: ['WithStock', 'Card'],
    },
    {
      id: 'hook', title: 'The same with hooks', caption: 'Each value has a line of its own, and a name that you choose. `stock.price` and `price` cannot meet.',
      set: { card: { status: 'active', value: '€12 a day' }, value: { status: 'active', value: '€12' } },
      code: at('costume-card-hook.tsx', 9, 11),
    },
  ],
}
