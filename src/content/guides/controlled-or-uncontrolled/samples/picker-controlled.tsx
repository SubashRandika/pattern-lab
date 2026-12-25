import { useState } from 'react'
import { pitches } from './pitches'

type Props = { value: string; onChange: (pitch: string) => void }

export function PitchPicker({ value, onChange }: Props) {
  return (
    <fieldset>
      <legend>Pitch</legend>
      {pitches.map((pitch) => (
        <label key={pitch}>
          <input type="radio" name="pitch" value={pitch}
            checked={pitch === value}
            onChange={() => onChange(pitch)} /> {pitch}
        </label>
      ))}
    </fieldset>
  )
}

export function MapPage() {
  const [pitch, setPitch] = useState('A1')
  return (
    <>
      <PitchPicker value={pitch} onChange={setPitch} />
      <p>On the map: {pitch}</p>
    </>
  )
}

export function SurprisePage() {
  const [pitch, setPitch] = useState('A1')
  const surprise = () =>
    setPitch(pitches[Math.floor(Math.random() * pitches.length)]!)
  return (
    <>
      <PitchPicker value={pitch} onChange={setPitch} />
      <button onClick={surprise}>Surprise me</button>
    </>
  )
}
