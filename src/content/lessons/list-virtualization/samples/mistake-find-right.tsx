import { useState } from 'react'
import type { Line } from './lines'
import { VirtualList } from './virtual-list'

export function LogView({ lines }: { lines: Line[] }) {
  const [query, setQuery] = useState('')
  const found = query ? lines.filter((line) => line.text.includes(query)) : lines
  return (
    <>
      <label>Find in the log <input value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      <p role="status">{found.length} lines</p>
      <VirtualList items={found} label="Log lines" height={400} rowHeight={24} getKey={(line) => line.id} renderRow={(line) => line.text} />
    </>
  )
}
