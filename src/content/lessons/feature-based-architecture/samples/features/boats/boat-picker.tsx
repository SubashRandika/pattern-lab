// features/boats/boat-picker.tsx
'use client'
import { boatKinds, type BoatKind } from './price'

type Props = { value: BoatKind; onChange: (kind: BoatKind) => void }

export function BoatPicker({ value, onChange }: Props) {
  return (
    <label>
      Boat
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as BoatKind)}
      >
        {boatKinds.map((kind) => <option key={kind}>{kind}</option>)}
      </select>
    </label>
  )
}
