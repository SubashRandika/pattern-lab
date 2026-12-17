import type { ReactNode } from 'react'
import { useCombobox } from './combobox'

export function List({ count, children }: { count: number; children: ReactNode }) {
  const { id, text, open } = useCombobox()
  if (count === 0 && text !== '') return <p style={{ color: 'gray' }}>No results found</p>
  return open ? <ul id={id} role="listbox" style={{ padding: 8 }}>{children}</ul> : null
}
