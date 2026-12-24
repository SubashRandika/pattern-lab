import type { Order } from './kitchen'

type Props = { orders: Order[]; onServe: (id: number) => void }

export function OrderList({ orders, onServe }: Props) {
  const newestFirst = [...orders].reverse()

  return newestFirst.map(({ id, dish }) => (
    <button key={id} onClick={() => onServe(id)}>{dish} is served</button>
  ))
}
