import { useState } from 'react'

type SizePickerProps = { sizes: string[]; defaultValue?: string; onChange?: (size: string) => void }

export function SizePicker({ sizes, defaultValue = '', onChange }: SizePickerProps) {
  const [own, setOwn] = useState(defaultValue)
  const choose = (size: string) => { setOwn(size); onChange?.(size) }
  return (
    <div role="group" aria-label="Size">
      {sizes.map((size) => <button key={size} aria-pressed={size === own} onClick={() => choose(size)}>{size}</button>)}
    </div>
  )
}
