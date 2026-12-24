import type { Kitchen, Order } from './kitchen'
import { useOrders } from './use-orders'

function Waiting({ orders }: { orders: Order[] }) {
  return <p>{orders.length} orders</p>
}

function Next({ orders }: { orders: Order[] }) {
  return <p>Next: {orders[0]?.dish ?? 'nothing'}</p>
}

export function KitchenHeader({ kitchen }: { kitchen: Kitchen }) {
  const { orders } = useOrders(kitchen)
  return <><Waiting orders={orders} /><Next orders={orders} /></>
}
