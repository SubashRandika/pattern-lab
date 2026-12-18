import { useState } from 'react'
import { Entries } from './entries'
import { SearchBox } from './search-box'
import { words, type Word } from './words'

export function DictionaryPage({ initial = '', words: list = words }: { initial?: string; words?: Word[] }) {
  const [query, setQuery] = useState(initial)
  return (
    <>
      <SearchBox value={query} onValueChange={setQuery} />
      <Entries query={query} list={list} />
    </>
  )
}
