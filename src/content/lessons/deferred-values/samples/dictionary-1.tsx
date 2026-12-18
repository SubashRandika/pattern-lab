import { useState } from 'react'
import { EntryList } from './entry-list'
import { SearchBox } from './search-box'
import { words } from './words'

function Entries({ query }: { query: string }) {
  return <EntryList list={words} query={query} />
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
