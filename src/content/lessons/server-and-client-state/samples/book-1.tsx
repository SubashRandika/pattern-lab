import { useEffect, useState } from 'react'
import { cancelAppointment, loadDay, type Appointment } from './appointments'

function DayHeader() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  useEffect(() => { void loadDay('Monday').then(setAppointments) }, [])
  return <h2>Monday: {appointments.length} appointments</h2>
}

function DayList() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  useEffect(() => { void loadDay('Monday').then(setAppointments) }, [])

  async function cancel(id: number) {
    await cancelAppointment(id)
    setAppointments(await loadDay('Monday'))
  }

  return (
    <ul>
      {appointments.map(({ id, time, pet }) => (
        <li key={id}>{time} {pet} <button onClick={() => cancel(id)}>Cancel {pet}</button></li>
      ))}
    </ul>
  )
}

export function PracticeBook() {
  return <><DayHeader /><DayList /></>
}
