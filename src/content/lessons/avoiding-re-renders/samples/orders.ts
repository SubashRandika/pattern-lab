export type Order = { id: number; customer: string; total: number; items: string[] }

const customers = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Edsger Dijkstra', 'Barbara Liskov']
const baskets = [['Tea', 'Cups'], ['Coffee'], ['Kettle', 'Tea'], ['Mugs', 'Coffee'], ['Teapot']]

/** 500 orders, as a shop might have on a busy day. */
export const orders: Order[] = Array.from({ length: 500 }, (_, i) => ({
  id: 1001 + i,
  customer: customers[i % customers.length] ?? 'Guest',
  total: 12 + (i % 9) * 4,
  items: baskets[i % baskets.length] ?? [],
}))
