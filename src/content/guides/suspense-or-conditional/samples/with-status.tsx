import { useEffect, useState } from 'react'
import { type Book, fetchBook } from './books'

type State = { status: 'loading' } | { status: 'failed' } | { status: 'ready'; book: Book }

export function BookDetails({ id }: { id: string }) {
  const [state, setState] = useState<State>({ status: 'loading' })

  useEffect(() => {
    let current = true
    fetchBook(id).then(
      (book) => current && setState({ status: 'ready', book }),
      () => current && setState({ status: 'failed' }),
    )
    return () => { current = false }
  }, [id])

  if (state.status === 'loading') return <p role="status">Loading the book…</p>
  if (state.status === 'failed') return <p role="alert">The book could not be loaded. Try again later.</p>
  return <><h1>{state.book.title}</h1><p>{state.book.author}, {state.book.price}</p></>
}
