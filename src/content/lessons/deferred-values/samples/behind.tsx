import { useDeferredValue, useState } from 'react'
import { EntryList } from './entry-list'
import { SearchBox } from './search-box'
import { words } from './words'

function Entries({ query }: { query: string }) {
  const deferredQuery = useDeferredValue(query)
  const behind = query !== deferredQuery
  return (
    <section aria-label="Entries">
      <p role="status">{behind ? 'Looking up…' : ''}</p>
      <div aria-busy={behind} style={{ opacity: behind ? 0.6 : 1 }}>
        <EntryList list={words} query={deferredQuery} />
      </div>
    </section>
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
