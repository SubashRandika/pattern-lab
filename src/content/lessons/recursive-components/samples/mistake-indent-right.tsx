import type { Entry } from './files'

export function Item({ entry }: { entry: Entry }) {
  return (
    <li>
      {entry.name}
      {entry.children && <ul style={{ paddingLeft: 20 }}>{entry.children.map((child) => <Item key={child.name} entry={child} />)}</ul>}
    </li>
  )
}

export const Tree = ({ entry }: { entry: Entry }) => <ul><Item entry={entry} /></ul>
