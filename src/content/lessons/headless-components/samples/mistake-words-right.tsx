import type { ComponentProps, ReactNode } from 'react'
import { useCombobox } from './combobox'

/** `empty` is what the page shows when there is nothing to choose. */
export function List({ count, empty, ...rest }: ComponentProps<'ul'> & { count: number; empty?: ReactNode }) {
  const { id, text, open } = useCombobox()
  if (count === 0 && text !== '') return empty
  return open ? <ul {...rest} id={id} role="listbox" /> : null
}
