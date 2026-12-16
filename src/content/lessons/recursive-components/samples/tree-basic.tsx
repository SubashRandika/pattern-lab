import { project, type Entry } from './files'

export function Item({ entry }: { entry: Entry }) {
  return (
    <li>
      {entry.name}
      {entry.children && (
        <ul>
          {entry.children.map((child) => <Item key={child.name} entry={child} />)}
        </ul>
      )}
    </li>
  )
}

export function App() {
  return <ul>{project.map((entry) => <Item key={entry.name} entry={entry} />)}</ul>
}
