import { memo } from 'react'
import type { Entry } from './files'

function OneItem({ entry }: { entry: Entry }) {
  return (
    <li>
      {entry.name}
      {entry.children && <ul>{entry.children.map((child) => <Item key={child.name} entry={child} />)}</ul>}
    </li>
  )
}

export const Item = memo(OneItem)
