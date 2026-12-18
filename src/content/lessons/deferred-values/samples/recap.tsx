import { memo, useDeferredValue, useState } from 'react'
import { SearchBox } from './search-box'
import { entriesFor, layOutSlowly, words } from './words'

const EntryList = memo(function EntryList({ query }: { query: string }) {
  return <ul aria-label="Words">{entriesFor(words, query).map((w) => {
    layOutSlowly()
    return <li key={w.word}>{w.word}: {w.meaning}</li>
  })}</ul>
})

function Entries({ query }: { query: string }) {
  const deferredQuery = useDeferredValue(query, '') // one step behind
  const behind = query !== deferredQuery
  return <div aria-busy={behind}><EntryList query={deferredQuery} /></div>
}

export function DictionaryPage() {
  const [query, setQuery] = useState('')
  return <><SearchBox value={query} onValueChange={setQuery} /><Entries query={query} /></>
}
