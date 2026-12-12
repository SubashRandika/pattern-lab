export function Orders({ loading, orders }: { loading: boolean; orders: string[] }) {
  if (orders.length === 0) return <p>You have no orders</p>
  if (loading) return <p>Loading…</p>
  return <ul>{orders.map((order) => <li key={order}>{order}</li>)}</ul>
}
