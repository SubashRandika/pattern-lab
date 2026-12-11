import { useState, type ReactNode } from 'react'

type VirtualListProps<T> = { items: T[]; rowHeight: number; height: number; children: (item: T) => ReactNode }

export function VirtualList<T>({ items, rowHeight, height, children }: VirtualListProps<T>) {
  const [scrollTop, setScrollTop] = useState(0)
  const first = Math.floor(scrollTop / rowHeight)
  const visible = items.slice(first, first + Math.ceil(height / rowHeight) + 1)

  return (
    <div tabIndex={0} style={{ height, overflowY: 'auto' }} onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}>
      <ul style={{ height: items.length * rowHeight, position: 'relative' }}>
        {visible.map((item, i) => (
          <li key={first + i} style={{ position: 'absolute', top: (first + i) * rowHeight }}>
            {children(item)}
          </li>
        ))}
      </ul>
    </div>
  )
}

const numbers = Array.from({ length: 10_000 }, (_, i) => i + 1)

export function Numbers() {
  return <VirtualList items={numbers} rowHeight={30} height={300}>{(n) => <strong>Row {n}</strong>}</VirtualList>
}
