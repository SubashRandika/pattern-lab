import { useState } from 'react'

type SizePickerProps = { sizes: string[]; value?: string; defaultValue?: string; onChange?: (size: string) => void }

export function SizePicker({ sizes, value, defaultValue = '', onChange }: SizePickerProps) {
  const [own, setOwn] = useState(defaultValue)
  const controlled = value !== undefined
  const chosen = controlled ? value : own
  const choose = (size: string) => {
    if (!controlled) setOwn(size)
    else return
    onChange?.(size)
  }
  return (
    <div role="group" aria-label="Size">
      {sizes.map((size) => <button key={size} aria-pressed={size === chosen} onClick={() => choose(size)}>{size}</button>)}
    </div>
  )
}
