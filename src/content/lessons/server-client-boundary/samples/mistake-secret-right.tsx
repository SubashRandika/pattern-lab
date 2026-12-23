import { getNextBuses } from './buses'

export async function BusTimes() {
  const buses = await getNextBuses()
  return (
    <ul aria-label="Next buses">
      {buses.map((time) => (
        <li key={time}>{time}</li>
      ))}
    </ul>
  )
}
