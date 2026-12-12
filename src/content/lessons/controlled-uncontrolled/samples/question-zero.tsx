import { useState } from 'react'

type VolumeProps = { value?: number; defaultValue?: number; onChange?: (value: number) => void }

export function Volume({ value, defaultValue = 5, onChange }: VolumeProps) {
  const [own, setOwn] = useState(defaultValue)
  const shown = value || own
  const choose = (next: number) => {
    if (value === undefined) setOwn(next)
    onChange?.(next)
  }
  return <button onClick={() => choose(shown + 1)}>Volume: {shown}</button>
}
