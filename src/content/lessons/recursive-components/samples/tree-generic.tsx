import type { Key, ReactNode } from 'react'

type TreeProps<T> = {
  items: T[]
  getKey: (item: T) => Key
  getChildren: (item: T) => T[]
  renderItem: (item: T) => ReactNode
}

export function Tree<T>({ items, ...rest }: TreeProps<T>) {
  if (items.length === 0) return null
  return (
    <ul>
      {items.map((item) => (
        <li key={rest.getKey(item)}>
          {rest.renderItem(item)}
          <Tree items={rest.getChildren(item)} {...rest} />
        </li>
      ))}
    </ul>
  )
}

type Person = { id: number; name: string; role: string; team: Person[] }
const boss: Person = { id: 1, name: 'Ada', role: 'Director', team: [
  { id: 2, name: 'Grace', role: 'Design', team: [] },
  { id: 3, name: 'Alan', role: 'Code', team: [{ id: 4, name: 'Emma', role: 'Tests', team: [] }] },
] }

export function App() {
  return <Tree items={[boss]} getKey={(p) => p.id} getChildren={(p) => p.team} renderItem={(p) => <><b>{p.name}</b>, {p.role}</>} />
}
