import { useState } from 'react'
import { PitchPicker } from './picker-controlled'

export function PitchField({ defaultValue = '' }: { defaultValue?: string }) {
  const [pitch, setPitch] = useState(defaultValue)
  return <PitchPicker value={pitch} onChange={setPitch} />
}

export const BookingFields = () => (
  <>
    <PitchField defaultValue="A1" />
    <label>
      Nights <input name="nights" type="number" defaultValue={2} />
    </label>
  </>
)
