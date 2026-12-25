// src/pickup-field.tsx
export type Place = 'counter' | 'courier'

type Props = { onChoose: (place: Place) => void }

export function PickupField({ onChoose }: Props) {
  return (
    <fieldset>
      <legend>Where do you want it?</legend>
      <button onClick={() => onChoose('counter')}>At the counter</button>
      <button onClick={() => onChoose('courier')}>By courier</button>
    </fieldset>
  )
}
