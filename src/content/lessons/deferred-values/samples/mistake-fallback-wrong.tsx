import { Suspense, use, useState } from 'react'
import { SearchBox } from './search-box'
import { lookUp } from './server-words'

function Found({ query }: { query: string }) {
  const found = use(lookUp(query))
  return <ul aria-label="Words">{found.map((w) => <li key={w.word}>{w.word}: {w.meaning}</li>)}</ul>
}

function Entries({ query }: { query: string }) {
  return (
    <Suspense fallback={<p role="status">Loading words…</p>}>
      <Found query={query} />
    </Suspense>
  )
}

export function DictionaryPage() {
  const [query, setQuery] = useState('')
  return (
    <>
      <SearchBox value={query} onValueChange={setQuery} />
      <Entries query={query} />
    </>
  )
}
