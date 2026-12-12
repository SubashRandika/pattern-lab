type Order = Readonly<{ id: string; customer: string; placed: number }>

export function OrderList({ orders }: { orders: readonly Order[] }) {
  // orders.sort(…) is now an error: Property 'sort' does not exist on type 'readonly Order[]'
  const newestFirst = orders.toSorted((a, b) => b.placed - a.placed)

  return (
    <ul>
      {newestFirst.map((order, index) => (
        <li key={order.id}>{index + 1}. {order.customer}</li>
      ))}
    </ul>
  )
}
