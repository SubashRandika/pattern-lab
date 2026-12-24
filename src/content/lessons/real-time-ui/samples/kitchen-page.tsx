import { kitchen } from './kitchen'
import { useOrders } from './use-orders'

const says = {
  connecting: 'Connecting…',
  live: 'Live',
  offline: 'No connection. New orders may be missing.',
}

export function KitchenPage() {
  const { orders, status, again } = useOrders(kitchen)
  const open = orders.filter((order) => !order.served)

  return (
    <>
      <h1>Orders to cook</h1>
      <p role="status">{says[status]}</p>
      {status === 'offline' && (
        <button onClick={() => again()}>Connect again</button>
      )}
      <ul>
        {open.map(({ id, dish, table }) => (
          <li key={id}>
            {dish}, table {table}{' '}
            <button disabled={status !== 'live'}
              aria-label={`Served: ${dish}, table ${table}`}
              onClick={() => kitchen.serve(id)}>
              Served
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}
