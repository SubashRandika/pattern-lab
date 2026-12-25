import { pitches } from './pitches'

export function PitchPicker({ defaultValue }: { defaultValue?: string }) {
  return (
    <fieldset>
      <legend>Pitch</legend>
      {pitches.map((pitch) => (
        <label key={pitch}>
          <input type="radio" name="pitch" value={pitch}
            defaultChecked={pitch === defaultValue} /> {pitch}
        </label>
      ))}
    </fieldset>
  )
}
