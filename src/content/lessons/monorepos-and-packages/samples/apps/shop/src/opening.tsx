import { weekday } from 'tiny-dates'

export function Opening({ today }: { today: Date }) {
  const closed = weekday(today) === 'Monday'
  return <p>{closed ? 'Closed today' : 'Open until six'}</p>
}
