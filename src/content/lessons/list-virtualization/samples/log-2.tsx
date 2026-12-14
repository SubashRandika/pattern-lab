import { useState } from 'react'
import type { Line } from './lines'

const perPage = 100

export function LogView({ lines }: { lines: Line[] }) {
  const [page, setPage] = useState(0)
  const pages = Math.ceil(lines.length / perPage)
  return (
    <>
      <ul>
        {lines.slice(page * perPage, (page + 1) * perPage).map((line) => <li key={line.id}>{line.text}</li>)}
      </ul>
      <button disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</button>
      <span>Page {page + 1} of {pages}</span>
      <button disabled={page === pages - 1} onClick={() => setPage(page + 1)}>Next</button>
    </>
  )
}
