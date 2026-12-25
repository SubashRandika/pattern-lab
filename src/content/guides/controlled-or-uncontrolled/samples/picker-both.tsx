import { useState } from 'react'
import { pitches } from './pitches'

type Props = {
  value?: string | undefined
  defaultValue?: string
  onChange?: (pitch: string) => void
}

export function PitchPicker({ value, defaultValue = '', onChange }: Props) {
  const [own, setOwn] = useState(defaultValue)
  const chosen = value === undefined ? own : value

  function choose(pitch: string) {
    if (value === undefined) setOwn(pitch)
    onChange?.(pitch)
  }

  return (
    <fieldset>
      <legend>Pitch</legend>
      {pitches.map((pitch) => (
        <label key={pitch}>
          <input type="radio" name="pitch" value={pitch}
            checked={pitch === chosen}
            onChange={() => choose(pitch)} /> {pitch}
        </label>
      ))}
    </fieldset>
  )
}
