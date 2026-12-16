import { useState } from 'react'
import { project, type Entry } from './files'
import { Item } from './tree-basic'

/** Keeps an entry when its name matches, or when something inside it does. */
export function search(entries: Entry[], text: string): Entry[] {
  return entries.flatMap((entry) => {
    if (entry.name.includes(text)) return [entry]
    const children = search(entry.children ?? [], text)
    return children.length > 0 ? [{ ...entry, children }] : []
  })
}

export function App() {
  const [text, setText] = useState('')
  const found = search(project, text)
  return (
    <>
      <label>Find a file <input value={text} onChange={(e) => setText(e.target.value)} /></label>
      {found.length === 0 ? <p>No file has “{text}” in its name.</p> : <ul>{found.map((entry) => <Item key={entry.name} entry={entry} />)}</ul>}
    </>
  )
}
