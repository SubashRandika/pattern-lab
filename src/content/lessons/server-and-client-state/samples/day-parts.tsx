import { useBook, useDay } from './book-provider'
import { cancelAppointment, type Day } from './appointments'

export function DayHeader({ day }: { day: Day }) {
  const copy = useDay(day)
  if (!copy) return <h2>{day}: loading…</h2>
  return (
    <>
      <h2>{day}: {copy.appointments.length} appointments</h2>
      <p>Read at {new Date(copy.readAt).toLocaleTimeString('en-GB')}</p>
    </>
  )
}

export function DayList({ day, search }: { day: Day; search: string }) {
  const { readAgain } = useBook()
  const copy = useDay(day)
  const found = copy?.appointments.filter(({ pet }) => pet.toLowerCase().includes(search.toLowerCase())) ?? []

  async function cancel(id: number) {
    await cancelAppointment(id)
    readAgain(day)
  }

  return (
    <ul>
      {found.toSorted((a, b) => a.time.localeCompare(b.time)).map(({ id, time, pet }) => (
        <li key={id}>{time} {pet} <button type="button" onClick={() => cancel(id)}>Cancel {pet}</button></li>
      ))}
    </ul>
  )
}
