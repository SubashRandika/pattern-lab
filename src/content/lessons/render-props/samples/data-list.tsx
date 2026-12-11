import { useEffect, useState, type ReactNode } from 'react'
import { loadOrders, loadPeople } from './api'

type DataListProps<T> = { load: () => Promise<T[]>; children: (items: T[]) => ReactNode }
type State<T> = { status: 'loading' } | { status: 'failed' } | { status: 'ready'; items: T[] }

export function DataList<T>({ load, children }: DataListProps<T>) {
  const [state, setState] = useState<State<T>>({ status: 'loading' })

  useEffect(() => {
    let ignore = false
    load().then(
      (items) => { if (!ignore) setState({ status: 'ready', items }) },
      () => { if (!ignore) setState({ status: 'failed' }) },
    )
    return () => { ignore = true }
  }, [load])

  if (state.status === 'loading') return <p>Loading…</p>
  if (state.status === 'failed') return <p role="alert">Could not load this list.</p>
  if (state.items.length === 0) return <p>Nothing here yet.</p>
  return children(state.items)
}

export function People() {
  return (
    <DataList load={loadPeople}>
      {(people) => <ul>{people.map((person) => <li key={person.id}>{person.name}</li>)}</ul>}
    </DataList>
  )
}

export function Orders() {
  return (
    <DataList load={loadOrders}>
      {(orders) => <p>Total: {orders.reduce((sum, order) => sum + order.total, 0)}</p>}
    </DataList>
  )
}
