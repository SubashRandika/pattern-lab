import { memo, useDeferredValue, useState, type ComponentType } from 'react'

export type Word = { word: string; meaning: string }
export type EntryProps = { entry: Word }

/** From the design system: it tells the page what was typed. */
function SearchBox({ value, onValueChange }: { value: string; onValueChange: (value: string) => void }) {
  return <label>Search <input value={value} onChange={(e) => onValueChange(e.target.value)} /></label>
}

export function createDictionary(words: Word[], Entry: ComponentType<EntryProps>) {
  const EntryList = memo(function EntryList({ query }: { query: string }) {
    const found = query ? words.filter((w) => w.word.startsWith(query)) : []
    return <ul aria-label="Words">{found.map((w) => <Entry key={w.word} entry={w} />)}</ul>
  })

  // Yours: the page passes the query, and you cannot change how it sets it.
  function Entries({ query }: { query: string }) {
    const deferredQuery = useDeferredValue(query, '')
    const behind = query !== deferredQuery
    return (
      <div>
        <p role="status">{behind ? 'Looking up…' : ''}</p>
        <div aria-busy={behind}>
          {!behind && <EntryList query={deferredQuery} />}
        </div>
      </div>
    )
  }

  return function DictionaryPage({ initial = '' }: { initial?: string }) {
    const [query, setQuery] = useState(initial)
    return (
      <>
        <SearchBox value={query} onValueChange={setQuery} />
        <Entries query={query} />
      </>
    )
  }
}
