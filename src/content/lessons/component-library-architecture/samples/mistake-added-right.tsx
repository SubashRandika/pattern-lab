// src/pickup-field.tsx, released as 2.1.0
export type Place = 'counter' | 'courier'

type Props = { onChoose: (place: Place) => void; onLocker?: () => void }

export function PickupField({ onChoose, onLocker }: Props) {
  return (
    <fieldset>
      <legend>Where do you want it?</legend>
      <button onClick={() => onChoose('counter')}>At the counter</button>
      <button onClick={() => onChoose('courier')}>By courier</button>
      {onLocker && <button onClick={onLocker}>In a locker</button>}
    </fieldset>
  )
}
