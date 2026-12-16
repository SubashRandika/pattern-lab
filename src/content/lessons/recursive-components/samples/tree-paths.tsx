import { useState } from 'react'
import { project, type Entry } from './files'

type ItemProps = { entry: Entry; path: string; openPaths: Set<string>; onToggle: (path: string) => void }

function Item({ entry, path, openPaths, onToggle }: ItemProps) {
  if (!entry.children) return <li>{entry.name}</li>
  const open = openPaths.has(path)
  return (
    <li>
      <button aria-expanded={open} onClick={() => onToggle(path)}>{entry.name}</button>
      {open && (
        <ul>
          {entry.children.map((child) => (
            <Item key={child.name} entry={child} path={`${path}/${child.name}`} openPaths={openPaths} onToggle={onToggle} />
          ))}
        </ul>
      )}
    </li>
  )
}

export function App() {
  const [openPaths, setOpenPaths] = useState(new Set<string>())
  const toggle = (path: string) => {
    const next = new Set(openPaths)
    if (!next.delete(path)) next.add(path)
    setOpenPaths(next)
  }
  return (
    <>
      <button onClick={() => setOpenPaths(new Set())}>Close all</button>
      <ul>{project.map((entry) => <Item key={entry.name} entry={entry} path={entry.name} openPaths={openPaths} onToggle={toggle} />)}</ul>
    </>
  )
}
