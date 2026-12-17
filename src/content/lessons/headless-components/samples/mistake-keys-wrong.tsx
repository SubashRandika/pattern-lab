import type { ComponentProps } from 'react'
import { useCombobox } from './combobox'

export function Input(props: ComponentProps<'input'>) {
  const { id, text, open, type, move } = useCombobox()
  return (
    <input
      role="combobox" aria-expanded={open} aria-controls={id} value={text} onChange={(event) => type(event.target.value)}
      onKeyDown={(event) => { if (event.key === 'ArrowDown') move(1) }}
      {...props}
    />
  )
}
