import { useEffect, useState } from 'react'
import { loadPeople } from './api'

type State<T> = { status: 'loading' } | { status: 'failed' } | { status: 'ready'; items: T[] }

export function useList<T>(load: () => Promise<T[]>): State<T> {
  const [state, setState] = useState<State<T>>({ status: 'loading' })

  useEffect(() => {
    let ignore = false
    load().then(
      (items) => { if (!ignore) setState({ status: 'ready', items }) },
      () => { if (!ignore) setState({ status: 'failed' }) },
    )
    return () => { ignore = true }
  }, [load])

  return state
}

export function People() {
  const people = useList(loadPeople)
  if (people.status === 'loading') return <p>Loading…</p>
  if (people.status === 'failed') return <p role="alert">Could not load this list.</p>
  return <ul>{people.items.map((person) => <li key={person.id}>{person.name}</li>)}</ul>
}
