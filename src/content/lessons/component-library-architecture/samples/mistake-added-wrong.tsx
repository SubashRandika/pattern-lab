// src/pickup-field.tsx, released as 2.1.0
export type Place = 'counter' | 'courier' | 'locker'

type Props = { onChoose: (place: Place) => void }

export function PickupField({ onChoose }: Props) {
  return (
    <fieldset>
      <legend>Where do you want it?</legend>
      <button onClick={() => onChoose('counter')}>At the counter</button>
      <button onClick={() => onChoose('courier')}>By courier</button>
      <button onClick={() => onChoose('locker')}>In a locker</button>
    </fieldset>
  )
}
