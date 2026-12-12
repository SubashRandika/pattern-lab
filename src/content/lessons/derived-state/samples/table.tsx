import { useState } from 'react'

const perPage = 2

export function Names({ names }: { names: string[] }) {
  const [text, setText] = useState('')
  const [wanted, setWanted] = useState(1)

  const found = names.filter((name) => name.toLowerCase().includes(text.toLowerCase())).toSorted()
  const pages = Math.max(1, Math.ceil(found.length / perPage))
  const page = Math.min(wanted, pages)
  const shown = found.slice((page - 1) * perPage, page * perPage)

  return (
    <>
      <input aria-label="Search names" value={text} onChange={(event) => setText(event.target.value)} />
      <ul>{shown.map((name) => <li key={name}>{name}</li>)}</ul>
      <p>Page {page} of {pages}</p>
      <button onClick={() => setWanted(page - 1)} disabled={page === 1}>Previous page</button>
      <button onClick={() => setWanted(page + 1)} disabled={page === pages}>Next page</button>
    </>
  )
}
