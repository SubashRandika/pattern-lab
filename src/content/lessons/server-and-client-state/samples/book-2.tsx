import { useEffect, useState } from 'react'
import { cancelAppointment, loadDay, type Appointment, type Day } from './appointments'

export function PracticeBook() {
  const [day, setDay] = useState<Day>('Monday')
  const [appointments, setAppointments] = useState<Appointment[] | null>(null)

  useEffect(() => {
    let wanted = true
    void loadDay(day).then((list) => { if (wanted) setAppointments(list) })
    return () => { wanted = false }
  }, [day])

  function choose(next: Day) {
    setDay(next)
    setAppointments(null)
  }

  async function cancel(id: number) {
    await cancelAppointment(id)
    setAppointments((list) => list && list.filter((appointment) => appointment.id !== id))
  }

  return (
    <>
      <button disabled={day === 'Monday'} onClick={() => choose('Monday')}>Monday</button>
      <button disabled={day === 'Tuesday'} onClick={() => choose('Tuesday')}>Tuesday</button>
      <h2>{day}: {appointments ? `${appointments.length} appointments` : 'loading…'}</h2>
      <ul>
        {appointments?.map(({ id, time, pet }) => (
          <li key={id}>{time} {pet} <button onClick={() => cancel(id)}>Cancel {pet}</button></li>
        ))}
      </ul>
    </>
  )
}
