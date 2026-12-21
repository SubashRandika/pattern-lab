import { useEffect, useState } from 'react'
import { loadDay, type Appointment } from './appointments'

export function DayPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [search, setSearch] = useState('')
  const read = () => loadDay('Monday').then(setAppointments)
  useEffect(() => { void read() }, [])

  const found = appointments.filter(({ pet }) => pet.toLowerCase().includes(search))
  return (
    <>
      <label>Find a pet <input value={search} onChange={(event) => setSearch(event.target.value)} /></label>
      <p>{found.map(({ pet }) => pet).join(', ')}</p>
      <button onClick={read}>Read again</button>
    </>
  )
}
