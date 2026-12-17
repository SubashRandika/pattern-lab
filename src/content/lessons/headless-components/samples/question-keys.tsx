import type { ComponentProps } from 'react'

const keys = { ArrowUp: 1, ArrowDown: -1 } as Record<string, number>

type NumberFieldProps = ComponentProps<'input'> & { guests: number; onGuestsChange: (guests: number) => void }

export function NumberField({ guests, onGuestsChange, ...rest }: NumberFieldProps) {
  return (
    <input
      role="spinbutton" aria-valuenow={guests} value={guests} readOnly
      onKeyDown={(event) => onGuestsChange(guests + (keys[event.key] ?? 0))}
      {...rest}
    />
  )
}

export const Guests = ({ guests, onGuestsChange }: NumberFieldProps) => (
  <NumberField aria-label="Guests" guests={guests} onGuestsChange={onGuestsChange} onKeyDown={(event) => console.log(event.key)} />
)
