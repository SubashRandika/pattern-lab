import { useEffect, useState } from 'react'
import { loadDay, type Appointment } from './appointments'

export function DayPage() {
  const [page, setPage] = useState({ appointments: [] as Appointment[], search: '' })
  const read = () => loadDay('Monday').then((appointments) => setPage({ appointments, search: '' }))
  useEffect(() => { void read() }, [])

  const found = page.appointments.filter(({ pet }) => pet.toLowerCase().includes(page.search))
  return (
    <>
      <label>Find a pet <input value={page.search} onChange={(event) => setPage({ ...page, search: event.target.value })} /></label>
      <p>{found.map(({ pet }) => pet).join(', ')}</p>
      <button onClick={read}>Read again</button>
    </>
  )
}
