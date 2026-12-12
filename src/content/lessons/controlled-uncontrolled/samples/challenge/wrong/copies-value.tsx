import { useEffect, useState } from 'react'

type SizePickerProps = { sizes: string[]; value?: string; defaultValue?: string; onChange?: (size: string) => void }

export function SizePicker({ sizes, value, defaultValue = '', onChange }: SizePickerProps) {
  const [own, setOwn] = useState(value ?? defaultValue)
  useEffect(() => { if (value !== undefined) setOwn(value) }, [value])
  const chosen = own
  const choose = (size: string) => {
    setOwn(size)
    onChange?.(size)
  }
  return (
    <div role="group" aria-label="Size">
      {sizes.map((size) => <button key={size} aria-pressed={size === chosen} onClick={() => choose(size)}>{size}</button>)}
    </div>
  )
}
