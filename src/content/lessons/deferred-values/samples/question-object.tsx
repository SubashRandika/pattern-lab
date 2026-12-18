import { useDeferredValue, useState } from 'react'
import { EntryList } from './entry-list'
import { SearchBox } from './search-box'
import { words } from './words'

function Entries({ query }: { query: string }) {
  const deferredQuery = useDeferredValue(query)
  const list = [...words]
  return <EntryList list={list} query={deferredQuery} />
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
