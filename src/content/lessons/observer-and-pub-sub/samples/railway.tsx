import { useState } from 'react'
import { Bell } from './bell'
import { LogBook } from './log-book'
import { Sensor } from './sensor'

export function Railway() {
  const [open, setOpen] = useState(true)

  return (
    <>
      <h1>Model railway</h1>
      <Sensor train="IC 7" />
      <Bell />
      <button onClick={() => setOpen(!open)}>
        {open ? 'Put the log book away' : 'Take the log book out'}
      </button>
      {open && <LogBook />}
    </>
  )
}
