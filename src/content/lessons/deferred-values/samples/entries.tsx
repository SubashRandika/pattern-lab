import { useDeferredValue } from 'react'
import { EntryList } from './entry-list'
import type { Word } from './words'

export function Entries({ query, list }: { query: string; list: Word[] }) {
  const deferredQuery = useDeferredValue(query, '') // '' the first time: nothing to lay out
  const behind = query !== deferredQuery

  return (
    <section aria-label="Entries">
      <p role="status">{behind ? 'Looking up…' : ''}</p>
      <div aria-busy={behind} style={{ opacity: behind ? 0.6 : 1 }}>
        <EntryList list={list} query={deferredQuery} />
      </div>
    </section>
  )
}
