import { useState, type Key, type ReactNode } from 'react'
import { topRow, visibleRows } from './visible'

type VirtualListProps<T> = {
  items: readonly T[]
  label: string
  height: number
  rowHeight: number
  getKey: (item: T) => Key
  renderRow: (item: T) => ReactNode
}

export function VirtualList<T>({ items, label, height, rowHeight, getKey, renderRow }: VirtualListProps<T>) {
  const [top, setTop] = useState(0)
  const { first, last } = visibleRows(top, height, rowHeight, items.length, 3)
  return (
    <div
      role="region" aria-label={label} tabIndex={0} style={{ height, overflowY: 'auto' }}
      onScroll={(event) => setTop(topRow(event.currentTarget.scrollTop, rowHeight))}
    >
      <ul style={{ position: 'relative', height: items.length * rowHeight, margin: 0, padding: 0 }}>
        {items.slice(first, last).map((item, i) => (
          <li
            key={getKey(item)} aria-posinset={first + i + 1} aria-setsize={items.length}
            style={{ position: 'absolute', top: (first + i) * rowHeight, height: rowHeight, insetInline: 0 }}
          >
            {renderRow(item)}
          </li>
        ))}
      </ul>
    </div>
  )
}
