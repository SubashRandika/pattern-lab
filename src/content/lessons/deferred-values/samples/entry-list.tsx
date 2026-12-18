import { memo } from 'react'
import { entriesFor, layOutSlowly, type Word } from './words'

function Entry({ entry }: { entry: Word }) {
  layOutSlowly()
  return <li><dfn>{entry.word}</dfn>: {entry.meaning}</li>
}

export const EntryList = memo(function EntryList({ list, query }: { list: Word[]; query: string }) {
  return <ul aria-label="Words">{entriesFor(list, query).map((w) => <Entry key={w.word} entry={w} />)}</ul>
})
