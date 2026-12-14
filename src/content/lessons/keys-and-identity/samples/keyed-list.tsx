import type { ReactNode } from 'react'

type Props<T extends { id: string }> = { items: T[]; render: (item: T) => ReactNode }

/** Every item must have an id. TypeScript refuses a list without one. */
export function KeyedList<T extends { id: string }>({ items, render }: Props<T>) {
  return <ul>{items.map((item) => <li key={item.id}>{render(item)}</li>)}</ul>
}
