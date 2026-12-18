import { memo, useDeferredValue, useState } from 'react'
import { SearchBox } from './search-box'
import { entriesFor, layOutSlowly, words, type Word } from './words'

function Entry({ entry }: { entry: Word }) {
  layOutSlowly()
  return <li>{entry.word}: {entry.meaning}</li>
}

const EntryList = memo(function EntryList({ search }: { search: { query: string } }) {
  return <ul aria-label="Words">{entriesFor(words, search.query).map((w) => <Entry key={w.word} entry={w} />)}</ul>
})

function Entries({ query }: { query: string }) {
  const deferredQuery = useDeferredValue(query)
  return <EntryList search={{ query: deferredQuery }} />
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
