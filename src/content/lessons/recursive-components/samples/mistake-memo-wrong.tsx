import { memo } from 'react'
import type { Entry } from './files'

export const Item = memo(function Item({ entry }: { entry: Entry }) {
  return (
    <li>
      {entry.name}
      {entry.children && <ul>{entry.children.map((child) => <Item key={child.name} entry={child} />)}</ul>}
    </li>
  )
})
