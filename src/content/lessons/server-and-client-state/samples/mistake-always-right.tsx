import { useDay } from './book-provider'

export function DayCount() {
  const copy = useDay('Monday') // read when it is wanted and too old
  return <p>{copy?.appointments.length ?? 0} appointments</p>
}
