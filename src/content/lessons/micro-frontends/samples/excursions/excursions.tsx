import type { DayProps } from '../contract'

export function Excursions({ guest, onBooked }: DayProps) {
  return (
    <button onClick={() => onBooked('Harbour tour at 10:00')}>
      Harbour tour for {guest}
    </button>
  )
}
