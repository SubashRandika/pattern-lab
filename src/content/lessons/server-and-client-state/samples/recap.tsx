import { useState } from 'react'
import type { Day } from './appointments'
import { useDay } from './book-provider'

function DayHeader({ day }: { day: Day }) {
  const copy = useDay(day) // server state: a shared copy, with its age
  return <h2>{day}: {copy ? copy.appointments.length : '…'} appointments</h2>
}

export function DayPage() {
  const [day, setDay] = useState<Day>('Monday') // client state: this page owns it
  return (
    <>
      <button onClick={() => setDay('Tuesday')}>Tuesday</button>
      <DayHeader day={day} />
    </>
  )
}
