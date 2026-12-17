import type { ComponentProps } from 'react'
import { useCombobox } from './combobox'

export function Input({ onKeyDown, ...rest }: ComponentProps<'input'>) {
  const { id, text, open, type, move } = useCombobox()
  return (
    <input
      {...rest}
      role="combobox" aria-expanded={open} aria-controls={id} value={text} onChange={(event) => type(event.target.value)}
      onKeyDown={(event) => { onKeyDown?.(event); if (event.key === 'ArrowDown') move(1) }}
    />
  )
}
