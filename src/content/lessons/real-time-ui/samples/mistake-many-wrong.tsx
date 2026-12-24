import type { Kitchen } from './kitchen'
import { useOrders } from './use-orders'

function Waiting({ kitchen }: { kitchen: Kitchen }) {
  const { orders } = useOrders(kitchen)
  return <p>{orders.length} orders</p>
}

function Next({ kitchen }: { kitchen: Kitchen }) {
  const { orders } = useOrders(kitchen)
  return <p>Next: {orders[0]?.dish ?? 'nothing'}</p>
}

export function KitchenHeader({ kitchen }: { kitchen: Kitchen }) {
  return <><Waiting kitchen={kitchen} /><Next kitchen={kitchen} /></>
}
