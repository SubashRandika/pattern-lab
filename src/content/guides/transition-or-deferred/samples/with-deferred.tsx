import { useDeferredValue, useState } from 'react'
import { SongList } from './song-list'

/** Another team’s search bar. It owns the query, and tells the page. */
function SearchBar({ query, onSearch }: { query: string; onSearch: (query: string) => void }) {
  return <label>Search <input value={query} onChange={(e) => onSearch(e.target.value)} /></label>
}

/** Yours: you receive the query. */
function Results({ query }: { query: string }) {
  const deferredQuery = useDeferredValue(query)
  return <div aria-busy={query !== deferredQuery}><SongList filter={deferredQuery} label="Results" /></div>
}

export function SearchPage() {
  const [query, setQuery] = useState('')
  return (
    <>
      <SearchBar query={query} onSearch={setQuery} />
      <Results query={query} />
    </>
  )
}
