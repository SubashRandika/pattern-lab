import { useState } from 'react'
import type { Appointment } from './appointments'

export function DayList({ appointments }: { appointments: Appointment[] }) {
  const [sorted] = useState(() => appointments.toSorted((a, b) => a.time.localeCompare(b.time)))
  return <ul>{sorted.map(({ id, time, pet }) => <li key={id}>{time} {pet}</li>)}</ul>
}
