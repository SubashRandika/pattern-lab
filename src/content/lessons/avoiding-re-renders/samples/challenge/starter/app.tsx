import { Workspace, type Order } from './workspace'

const customers = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Edsger Dijkstra', 'Barbara Liskov']
const baskets = [['Tea', 'Cups'], ['Coffee'], ['Kettle', 'Tea'], ['Mugs', 'Coffee'], ['Teapot']]

const orders: Order[] = Array.from({ length: 500 }, (_, i) => ({
  id: 1001 + i,
  customer: customers[i % customers.length] ?? 'Guest',
  total: 12 + (i % 9) * 4,
  items: baskets[i % baskets.length] ?? [],
}))

export function App() {
  return <Workspace orders={orders} />
}
