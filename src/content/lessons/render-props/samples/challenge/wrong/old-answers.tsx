import { useEffect, useState, type ReactNode } from 'react'

type DataListProps<T> = { load: () => Promise<T[]>; children: (items: T[]) => ReactNode }
type State<T> = { status: 'loading' } | { status: 'failed' } | { status: 'ready'; items: T[] }

export function DataList<T>({ load, children }: DataListProps<T>) {
  const [state, setState] = useState<State<T>>({ status: 'loading' })

  useEffect(() => {
    load().then(
      (items) => { setState({ status: 'ready', items }) },
      () => { setState({ status: 'failed' }) },
    )
  }, [load])

  if (state.status === 'loading') return <p>Loading…</p>
  if (state.status === 'failed') return <p role="alert">Could not load this list.</p>
  if (state.items.length === 0) return <p>Nothing here yet.</p>
  return <div>{children(state.items)}</div>
}
