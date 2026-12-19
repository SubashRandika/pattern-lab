import { Suspense, use } from 'react'
import { getBook, getReviews, getStock } from './books'

function BookDetails({ id }: { id: string }) {
  const book = use(getBook(id))
  return <><h1>{book.title}</h1><p>{book.author}, {book.price}</p></>
}

function Stock({ id }: { id: string }) {
  return <p>{use(getStock(id))} in stock</p>
}

function Reviews({ id }: { id: string }) {
  return <ul aria-label="Reviews">{use(getReviews(id)).map((r) => <li key={r.id}>{r.by}: {r.text}</li>)}</ul>
}

export function BookPage({ id }: { id: string }) {
  return (
    <Suspense fallback={<p role="status">Loading the book…</p>}>
      <BookDetails id={id} />
      <Stock id={id} />
      <Suspense fallback={<p role="status">Loading reviews…</p>}>
        <Reviews id={id} />
      </Suspense>
    </Suspense>
  )
}
